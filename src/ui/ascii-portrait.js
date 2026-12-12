// Renders the [ PORTRAIT.ASC ] window in 01 // ABOUT.
// Blits lossless ./assets/portrait.webp onto <canvas> for Nord Night,
// and applies a cached per-pixel Frost Storm color grade when active.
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

function buildFrostStormCanvas(sourceImg) {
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
    const nr = clamp01((d[i] - 12) / 243);
    const ng = clamp01((d[i + 1] - 15) / 240);
    const nb = clamp01((d[i + 2] - 24) / 231);
    const mx = nr > ng ? (nr > nb ? nr : nb) : (ng > nb ? ng : nb);
    if (mx <= 0.004) {
      d[i] = 9;
      d[i + 1] = 11;
      d[i + 2] = 18;
      continue;
    }
    const lum = 0.2126 * nr + 0.7152 * ng + 0.0722 * nb;

    let sr = lum + (nr - lum) * 0.8;
    let sg = lum + (ng - lum) * 0.82;
    let sb = lum + (nb - lum) * 0.8;

    // Tame electric Tokyo blue (#7aa2f7 -> #7f9fd6)
    const blueExcess = clamp01(nb - Math.max(nr, ng * 0.92));
    sb -= blueExcess * 0.2;
    sr += blueExcess * 0.04;
    sg += blueExcess * 0.02;

    // Ice-frost (#88c0d0 -> #7eb8cc) & glacial-teal (#8fbcbb -> #73bab0)
    const coolCyan = clamp01(Math.min(ng, nb) - nr);
    sr -= coolCyan * 0.18;
    sg += coolCyan * 0.02;
    sb += coolCyan * 0.1;

    // Cool mint-sage grass (#a3be8c -> #9cc094)
    const greenDom = clamp01(ng - Math.max(nr, nb));
    sr -= greenDom * 0.18;
    sg += greenDom * 0.1;
    sb += greenDom * 0.08;

    // Frosted rose-coral & champagne gold (#ebcb8b -> #dec892, #e06c75 -> #cf7884)
    const redDom = clamp01(nr - Math.max(ng, nb));
    sr += redDom * 0.06;
    sg += redDom * 0.06;
    sb += redDom * 0.08;

    d[i] = Math.round(clamp01((9 + sr * 244) / 255) * 255);
    d[i + 1] = Math.round(clamp01((11 + sg * 244) / 255) * 255);
    d[i + 2] = Math.round(clamp01((18 + sb * 242) / 255) * 255);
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

export function mountAsciiPortrait(avatarUrl, themeController) {
  const canvas = document.getElementById('about-portrait-canvas');
  const pre = document.getElementById('about-portrait-pre');
  if (!canvas && !pre) return;

  let currentTheme = themeController?.getTheme?.() || 'nord-night';
  let loadedImg = null;
  let frostStormBuffer = null;

  const paintCanvas = () => {
    if (!canvas || !loadedImg) return;
    const ctx = canvas.getContext('2d');
    if (canvas.width !== loadedImg.naturalWidth || canvas.height !== loadedImg.naturalHeight) {
      canvas.width = loadedImg.naturalWidth;
      canvas.height = loadedImg.naturalHeight;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (currentTheme === 'frost-storm') {
      if (!frostStormBuffer) frostStormBuffer = buildFrostStormCanvas(loadedImg);
      ctx.drawImage(frostStormBuffer, 0, 0);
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

  themeController?.subscribe?.((nextTheme) => {
    currentTheme = nextTheme;
    paintCanvas();
  });
}
