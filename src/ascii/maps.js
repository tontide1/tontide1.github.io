// Structure-tensor & luminance map derivation from source image.
const MAP_WIDTH = 640;

export function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`could not load image: ${url}`));
    img.src = url;
  });
}

function blur(src, w, h, sigma) {
  const r = Math.ceil(sigma * 3);
  const k = new Float32Array(2 * r + 1);
  let sum = 0;
  for (let i = -r; i <= r; i++) {
    k[i + r] = Math.exp(-(i * i) / (2 * sigma * sigma));
    sum += k[i + r];
  }
  for (let i = 0; i < k.length; i++) k[i] /= sum;
  // Pad once per row, then transpose so both passes read contiguous samples.
  const row = new Float32Array(Math.max(w, h) + 2 * r);
  function pass(input, width, height) {
    const out = new Float32Array(width * height);
    for (let y = 0; y < height; y++) {
      const start = y * width;
      row.fill(input[start], 0, r);
      row.set(input.subarray(start, start + width), r);
      row.fill(input[start + width - 1], r + width);
      for (let x = 0; x < width; x++) {
        let s = 0;
        for (let i = 0; i < k.length; i++) s += row[x + i] * k[i];
        out[x * height + y] = s;
      }
    }
    return out;
  }
  return pass(pass(src, w, h), h, w);
}

function normalise(a) {
  // Find each percentile's luminance bucket, sorting only the values in it.
  const counts = new Uint32Array(256);
  for (let i = 0; i < a.length; i++) counts[Math.floor(a[i] * 255)]++;

  function percentile(p) {
    let rank = Math.floor(a.length * p);
    let bin = 0;
    while (rank >= counts[bin]) {
      rank -= counts[bin];
      bin++;
    }
    const values = new Float32Array(counts[bin]);
    let j = 0;
    for (let i = 0; i < a.length; i++) {
      if (Math.floor(a[i] * 255) === bin) values[j++] = a[i];
    }
    return values.sort()[rank];
  }

  const lo = percentile(0.01);
  const range = Math.max(percentile(0.99) - lo, 1e-6);
  for (let i = 0; i < a.length; i++) a[i] = Math.min(1, Math.max(0, (a[i] - lo) / range));
  return a;
}

export async function prepareMaps(img) {
  const w = MAP_WIDTH;
  const h = Math.max(2, Math.round((MAP_WIDTH * img.height) / img.width));
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const g = cv.getContext('2d');
  g.drawImage(img, 0, 0, w, h);
  const px = g.getImageData(0, 0, w, h).data;
  let worker;
  try {
    worker = new Worker(new URL('./map-worker.js', import.meta.url), { type: 'module' });
    return await new Promise((resolve, reject) => {
      worker.onmessage = (event) => resolve(event.data);
      worker.onerror = reject;
      worker.postMessage({ px, w, h }, [px.buffer]);
    });
  } catch {
    // Module workers can be unavailable or blocked by the host's CSP.
    return deriveMaps(g.getImageData(0, 0, w, h).data, w, h);
  } finally {
    worker?.terminate();
  }
}

export function deriveMaps(px, w, h) {
  const linear = Float64Array.from({ length: 256 }, (_, i) => (i / 255) ** 2.2);
  const L = new Float32Array(w * h);
  const tint = [0, 0, 0];

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      L[(h - 1 - y) * w + x] = (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255;
      for (let k = 0; k < 3; k++) tint[k] += linear[px[i + k]];
    }
  }

  const tmax = Math.max(...tint, 1e-6);
  const ridge = normalise(blur(L, w, h, 14));
  const clump = normalise(blur(L, w, h, 3.5));
  const fine = blur(L, w, h, 1.0);
  const gxx = new Float32Array(w * h);
  const gyy = new Float32Array(w * h);
  const gxy = new Float32Array(w * h);

  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const gx = (fine[i + 1] - fine[i - 1]) * 0.5;
      const gy = (fine[i + w] - fine[i - w]) * 0.5;
      gxx[i] = gx * gx;
      gyy[i] = gy * gy;
      gxy[i] = gx * gy;
    }
  }

  const Jxx = blur(gxx, w, h, 4);
  const Jyy = blur(gyy, w, h, 4);
  const Jxy = blur(gxy, w, h, 4);
  const data = new Uint8Array(w * h * 4);
  let sx = 0;
  let sy = 0;

  for (let i = 0; i < w * h; i++) {
    const tr = Jxx[i] + Jyy[i] + 1e-9;
    const vx = -(Jxx[i] - Jyy[i]) / tr;
    const vy = -(2 * Jxy[i]) / tr;
    sx += vx;
    sy += vy;
    data[i * 4] = ridge[i] * 255;
    data[i * 4 + 1] = clump[i] * 255;
    data[i * 4 + 2] = (0.5 + 0.5 * vx) * 255;
    data[i * 4 + 3] = (0.5 + 0.5 * vy) * 255;
  }

  let dominant = 0.5 * Math.atan2(sy, sx);
  if (Math.abs(Math.cos(dominant)) < 0.2) dominant = Math.PI / 2;

  return {
    data, w, h,
    dominant,
    coherence: Math.hypot(sx, sy) / (w * h),
    tint: tint.map((v) => v / tmax),
  };
}
