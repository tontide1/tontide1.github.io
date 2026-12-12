// Renders the [ PORTRAIT.ASC ] window in 01 // ABOUT.
// Default mode blits the lossless ./assets/portrait.webp artwork onto <canvas>
// for FROST++, and applies a cached per-pixel phosphor LUT for MATRIX.
// Supports user-supplied avatarUrl overrides via <pre> luminance-ramp conversion.

const FALLBACK_ASCII = [
  '             .:::::::::::::::.             ',
  '          .::=================::.          ',
  '        .:====+++*********+++====:.        ',
  '       :===++*###############*++===:       ',
  '      :==++*###################*++==:      ',
  '     :==+*#####*++=======++*#####*+==:     ',
  '    :=+*###*=--::  _____  ::--=*###*+=:    ',
  '    :=+*###*--:   | o o |   :--*###*+=:    ',
  '    :=+*###*--:   |  ^  |   :--*###*+=:    ',
  '    :=+*####=-:   | === |   :-=####*+=:    ',
  '     :==+*#####*++=======++*#####*+==:     ',
  '       :===++*###############*++===:       ',
  '        .:====+++*********+++====:.        ',
  '          .::=================::.          ',
];

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a, b, t) => a + (b - a) * t;

function buildMatrixCanvas(sourceImg) {
  const w = sourceImg.naturalWidth;
  const h = sourceImg.naturalHeight;
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const octx = off.getContext('2d');
  octx.drawImage(sourceImg, 0, 0, w, h);
  const imgData = octx.getImageData(0, 0, w, h);
  const d = imgData.data;

  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const mx = r > g ? (r > b ? r : b) : (g > b ? g : b);
    if (mx <= 26) {
      d[i] = 15;
      d[i + 1] = 15;
      d[i + 2] = 20;
      continue;
    }
    const mn = r < g ? (r < b ? r : b) : (g < b ? g : b);
    const s = clamp01((mx - 26) / 229);
    const sg = Math.pow(s, 1.02);
    const lum = clamp01((0.2126 * r + 0.7152 * g + 0.0722 * b - 16) / 239);
    const warmth = clamp01((r - b) / 120);
    const whiteness = clamp01((mn - 135) / 110);

    const rc = 15 + 38 * Math.pow(lum, 1.15);
    const gc = 15 + 225 * sg;
    const bc = 20 + 58 * Math.pow(lum, 1.05);

    const rw = rc + warmth * 122 * sg;
    const gw = Math.min(255, gc + warmth * 28 * sg);
    const bw = lerp(bc, 20, 0.45 * warmth);

    d[i] = Math.round(lerp(rw, 220, whiteness * 0.84));
    d[i + 1] = Math.round(lerp(gw, 255, whiteness * 0.9));
    d[i + 2] = Math.round(lerp(bw, 228, whiteness * 0.84));
  }

  octx.putImageData(imgData, 0, 0);
  return off;
}

function imageToAscii(img, cols = 64, rows = 38) {
  const cv = document.createElement('canvas');
  cv.width = cols;
  cv.height = rows;
  const ctx = cv.getContext('2d');
  ctx.drawImage(img, 0, 0, cols, rows);
  const { data } = ctx.getImageData(0, 0, cols, rows);
  const ramp = ' .:-=+*#%@';
  const lines = [];
  for (let y = 0; y < rows; y++) {
    let line = '';
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      const lum = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
      const idx = Math.min(ramp.length - 1, Math.max(0, Math.floor(lum * (ramp.length - 1))));
      line += ramp[idx];
    }
    lines.push(line);
  }
  return lines;
}

export function mountAsciiPortrait(avatarUrl) {
  const canvas = document.getElementById('about-portrait-canvas');
  const pre = document.getElementById('about-portrait-pre');
  const toggleBtn = document.getElementById('portrait-style-btn');
  const box = document.getElementById('portrait-box') || (canvas || pre)?.closest('.tui-box');
  if (!canvas && !pre) return;

  const STYLE_LABELS = {
    frost: '[STYLE: FROST++]',
    matrix: '[STYLE: MATRIX]',
  };
  let style = 'frost';
  let loadedImg = null;
  let matrixBuffer = null;

  const paintCanvas = () => {
    if (!canvas || !loadedImg) return;
    const ctx = canvas.getContext('2d');
    if (canvas.width !== loadedImg.naturalWidth || canvas.height !== loadedImg.naturalHeight) {
      canvas.width = loadedImg.naturalWidth;
      canvas.height = loadedImg.naturalHeight;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (style === 'matrix') {
      if (!matrixBuffer) matrixBuffer = buildMatrixCanvas(loadedImg);
      ctx.drawImage(matrixBuffer, 0, 0);
    } else {
      ctx.drawImage(loadedImg, 0, 0);
    }
  };

  if (avatarUrl) {
    if (canvas) canvas.hidden = true;
    if (pre) {
      pre.hidden = false;
      pre.textContent = FALLBACK_ASCII.join('\n');
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        pre.textContent = imageToAscii(img).join('\n');
      };
      img.src = avatarUrl;
    }
  } else if (canvas) {
    const portraitImg = new Image();
    portraitImg.onload = () => {
      loadedImg = portraitImg;
      canvas.hidden = false;
      if (pre) pre.hidden = true;
      paintCanvas();
    };
    portraitImg.onerror = () => {
      canvas.hidden = true;
      if (pre) {
        pre.hidden = false;
        pre.textContent = FALLBACK_ASCII.join('\n');
      }
    };
    portraitImg.src = './assets/portrait.webp';
  }

  if (toggleBtn) {
    box?.setAttribute('data-portrait-style', style);
    toggleBtn.textContent = STYLE_LABELS[style];

    toggleBtn.addEventListener('click', () => {
      style = style === 'frost' ? 'matrix' : 'frost';
      box?.setAttribute('data-portrait-style', style);
      pre?.classList.toggle('matrix', style === 'matrix');
      toggleBtn.textContent = STYLE_LABELS[style];
      paintCanvas();
    });
  }
}
