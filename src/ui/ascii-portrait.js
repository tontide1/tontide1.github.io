// Renders the ASCII Portrait window in 01 // ABOUT.
// Supports either a user-supplied image (avatarUrl) converted via Sobel + luminance ramp
// or a crisp procedural Nord Night cyber-bust ASCII artwork.

const DEFAULT_PORTRAIT = [
  '             .:::::::::::::::.             ',
  '          .::=================::.          ',
  '        .:====+++*********+++====:.        ',
  '       :===++*###############*++===:       ',
  '      :==++*###################*++==:      ',
  '     :==+*#####*++=======++*#####*+==:     ',
  '     ==+*####*+=-----------=+*####*+==     ',
  '    :=+*####+=---:::::::::---=+####*+=:    ',
  '    :=+*###*=--::  _____  ::--=*###*+=:    ',
  '    :=+*###*--:   | o o |   :--*###*+=:    ',
  '    :=+*###*--:   |  ^  |   :--*###*+=:    ',
  '    :=+*####=-:   | === |   :-=####*+=:    ',
  '     ==+*####+=--::_____::--=+####*+==     ',
  '     :==+*#####*++=======++*#####*+==:     ',
  '      :==++*###################*++==:      ',
  '       :===++*###############*++===:       ',
  '        .:====+++*********+++====:.        ',
  '          .::=================::.          ',
  '        .::===++***********++===::.        ',
  '      .:===++*###############*++===:.      ',
  '     :===+*#####################*+===:     ',
  '    :==+*#########################*=+=:    ',
  '   :==*#############################*==:   ',
  '   =====================================   ',
];

function imageToAscii(img, cols = 44, rows = 24) {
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
  const pre = document.getElementById('about-portrait-pre');
  const toggleBtn = document.getElementById('portrait-style-btn');
  if (!pre) return;

  pre.textContent = DEFAULT_PORTRAIT.join('\n');

  if (avatarUrl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      pre.textContent = imageToAscii(img).join('\n');
    };
    img.src = avatarUrl;
  }

  if (toggleBtn) {
    let style = 'frost';
    toggleBtn.addEventListener('click', () => {
      style = style === 'frost' ? 'matrix' : 'frost';
      pre.classList.toggle('matrix', style === 'matrix');
      toggleBtn.textContent = `[STYLE: ${style.toUpperCase()}]`;
    });
  }
}
