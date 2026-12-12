// Renders the ASCII Portrait window in 01 // ABOUT.
// Supports either a user-supplied image (avatarUrl) converted via luminance ramp
// or the multi-color 76x46 Nord Night space-coder ASCII artwork.

export const PORTRAIT_LINES = [
  String.raw`                                                    +                       `,
  String.raw`             +        +          -------------             .+***+.     .    `,
  String.raw`         .           -+-      .--=============--.+        +*+.+###*   .     `,
  String.raw`                      +    .:==+===============+==::.    +*+.+#####*        `,
  String.raw`     .        .          ::==++**#############**++===:.  +*+.:+*###*        `,
  String.raw`               ..--'   .===+*#####################*+===. '+*+.:*###+        `,
  String.raw`            ..--' ..  :===+*#######################*+===: .+*++###+'        `,
  String.raw`          .--'  .--' ;= +*#####*..-----------..*#####*+ =;  '+***+'         `,
  String.raw`        .+    .--'  ;= +#####+.:===============:.+#####+ =;       .     +   `,
  String.raw`       -*-         ;= +####+.:===================:.+####+ =;                `,
  String.raw`        +     .   ;= +###*..+####+-----------*####+..*###+ =;   .      +    `,
  String.raw`    +            ;= +###+.:###/                 *###:.+###+ =;        -+-   `,
  String.raw`                ;= +###+.:##/  .##/               *##:.+###+ =;        +    `,
  String.raw`        +       := +##*.:#/   ###/          +      *#*.:*##+ =:          .  `,
  String.raw`    .          := +*#*..#/   ##/                    +#*..*#*+ =:            `,
  String.raw`      +        := +##:.:|    #/    ---------         |:. :##+ =:     .      `,
  String.raw`     -+-       := +#* [+|   |     |         |        |+]: *#+ =:  .         `,
  String.raw`      +        := +*.:|#|   |     |  o   o  |        |#|:.*+ =:             `,
  String.raw`               := +* :|#|   |     |    ^    |       .|#|: *+ =:         +   `,
  String.raw`         .      := +* '|+   |.    |         |      .+|+' *+ =:              `,
  String.raw`    +            := +*. '    \*   |  =====  |     .*/' .*+ =:      .        `,
  String.raw`                  ::=-'       '\*..         ..*+/'     '-=::        +       `,
  String.raw`       .==.         ':=-        '*+=========+*'        -=:'         .==.    `,
  String.raw`     .+====+.         ..          '========='                     .+====+.  `,
  String.raw`   .+==+::+==+..     (  (         .=========.                  ..+==+::+==+.`,
  String.raw`  +==+:....:+==+.     )  )      .+**#######**+.               .+==+:....:+==`,
  String.raw`      ..::..    +    (  (     .+*##[=]###[=]*##*+.            +==+..::..    `,
  String.raw`          +           )  )   .+*##+[=]+#+[=]+*##*+=====.                    `,
  String.raw`             .      .-------.*##*+ .-------. +*[=]*#+:+##+.   +             `,
  String.raw`    ..             (| ** ** |)##:  |  !AI  |  :#*+*##+:+##|        .        `,
  String.raw`   .++.  ..        (|*******|)##:  '-------'  :##+*###+:+##|  .---------.   `,
  String.raw` .++::++==..       (|  ***  |)*#+...++***++...*##*+###+:+##| .+=========+.  `,
  String.raw`      ..::++.       |   *   | '+*#*++[===]++*####*+##+:+#+'  '--------+===. `,
  String.raw`   .-------------.  '-------'  .+*########*++*#*+ /\     /\  .--------+===| `,
  String.raw`   \.+.+.+.+.+.+.\        .+***+..+*####*+..+*+* /  \|||/  \ |========+===' `,
  String.raw`  . \+.+.+.+.+.+.+\     .+*#####*+..+++..+*###*+|           '-+-\-. .-+===. `,
  String.raw` .+. \.+.+</>+.+.+.\   +*########*+:::+*#######(  \_/ \_/    '-\-\-+  |===| `,
  String.raw`  ..  \+.+.+.+.+.+.+\  *########*+*###*+#######*(   '^'   .'   '-\*+  '===+.`,
  String.raw`  \|/  '============='=*#######*+*#####*+######*(  .-----'    ..  '+*+ '===|`,
  String.raw` ..+..  '=====================' '*######*+######*'-+---------+-----+*+'\|/='`,
  String.raw`  ..:-----......        ..====..  '*****' '*****'   '++++++++++++++'  ..+.. `,
  String.raw`   ...   ..-+*+========+*##**##*+..        ...    .+*######*+..        ...  `,
  String.raw`    ..--==++*+::..::===+::....::+==+..        ..+*###*+::+*###*+..      ..  `,
  String.raw`     .\|/. ..   ..::..     .\|/.  ..        .+==+::..      ..::+==+.. .\|/. `,
  String.raw`    ..+++..               ..+++..     ..----..   ..----..            ..+++..`,
  String.raw`                                                                            `,
];

export const PORTRAIT_COLORS = [
  '                                                    W                       ',
  '             W        Y          FFFFFFFFFFFFF             YYYYYYF     F    ',
  '         W           YYY      FFFFFFFFFFFFFFFFFFFF        dddddYYYY   F     ',
  '                      Y    FFFFFFFFFFFFFFFFFFFFFFFFFF    dddddYYYYYY        ',
  '     W        W          FFFFFFFFWWWWWWWWWWWWWFFFFFFFFF  ddddddYYYYY        ',
  '               FFFFF   FFFFFFFWWWWWWWWWWWWWWWWWWWFFFFFFF dddddYYYYYY        ',
  '            FFFFF FF  FFFFFFFFWWWWWWWWWWWWWWWWWWWFFFFFFFF ddddYYYYYY        ',
  '          FFFF  FFFF FF FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF Fd  YYYYYYY         ',
  '        YY    FFFF  FF FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF FF       W     W   ',
  '       YYY         FF FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF FF                ',
  '        Y     W   FF FFBBBBBBFFFFFFFFFFFFFFFFFFFFBBBBBBBFF FF   W      Y    ',
  '    W            FF FFFBBBBWWWF                 FBBBBBBBFFF FF        YYY   ',
  '                FF FFFFBBBWWW  WWWW               BBBBBBFFFF FF        Y    ',
  '        W       FF FFFFBBWW   WWWW          Y      BBBBBFFFF FF          W  ',
  '    W          FF FFFFFBBW   WWW                    BBBBFFFFF FF            ',
  '      Y        FF FFFFFBB    WW    FFFFFFFFF         BBB FFFF FF     W      ',
  '     YYY       FF FFF WBB   B     F         F        YYWF FFF FF  W         ',
  '      Y        FF FFFFYBB   B     F  W   W  F        YYYFFFF FF             ',
  '               FF FF FYBB   B     F    W    F       BYYYF FF FF         W   ',
  '         W      FF FF WBB   BB    F         F      BBYYW FF FF              ',
  '    W            FF FFF B    BB   F  FFFFF  F     BBBB BFF FF      W        ',
  '                  FFFFF       BBWBF         FBWBBB     BFFFF        W       ',
  '       BBBB         FFFB        BWBWWWWWWWWWBWB        BFFB         BBBB    ',
  '     BBBBBBBB         WW          FWWWWWWWWWF                     BBBBBBBB  ',
  '   BBBBBddBBBBBB     W  W         FFFFFFFFFFF                  BdBBBBddBBBBB',
  '  BBBBddddddBBBBB     W  W      BBFFFFFFFFFFFBB               BBBBBddddddBBB',
  '      dddddd    B    W  W     BBBBBYYYBBBYYYBBBBBB            BBBBdddddd    ',
  '          W           W  W   BBBBBBYYYBBBYYYBBBBBBBBBBBB                    ',
  '             W      WWWWWWWWWBBBBB FFFFFFFFF BYYYBBBBBBBBBB   W             ',
  '    dd             FW RR RR WYBBB  F  WWW  F  BBBBBBBBBWBBB        W        ',
  '   dddd  dd        FWRRRRRRRWYBBB  FFFFFFFFF  BBBBBBBBBWBBBW  FFFFFFFFFFF   ',
  ' ddddddddddd       FW  RRR  WYBBBBBBBBBBBBBBBBBBBBBBBBBWBBBW FFFFFFFFFFFFF  ',
  '      ddddddd       W   R   W BBBBBBBWWWWWBBBBBBBBBBBBBWBBB  FFFFFFFFYYYYYF ',
  '   WWWWWWWWWWWWWWW  WWWWWWWWW  BBBBBBBBBBBBBBBBBW WW     WW  FFFFFFFFYYYYYY ',
  '   WdddddddddddddW        FFBBBFFFFBBBBBBFFFFBFB W  YYYWW  W FFFFFFFFYYYYYF ',
  '  d WdddddddddddddW     FFBBBBBBBFFFFFFFFFBBBBWWW           YYYYYYY YYYYYYF ',
  ' ddd WddddWWWddddddW   FBBBBBBBBBBFBBBFBBBBBBBWW  WWW WWW    YYYYYYY  YYYYY ',
  '  dd  WdddddddddddddW  BBBBBBBBBBFBBBBBFBBBBBBWWW   WWW   YY   YYYYY  FYYYYF',
  '  GGG  WWWWWWWWWWWWWWWFBBBBBBBBBFBBBBBBBFBBBBBWWW  WWWWWWW    YY  YYYY FYYYY',
  ' FFFFF  FFFFFFFFFFFFFFFFFFFFFFF BBBBBBBBBBBBBBWWWWWWWWWWWWWWWWYYYYYYYGGGYFYF',
  '  dddddddddddddd        FFFFFFFF  BBBBBBB BBBBBBF   WWWWWWWWWWWWWWWF  FFFFF ',
  '   FFF   FFYYYYYYYYYYYYYWWWWWWWYYYY        FBB    BBBBBBBBBBBBB        FFF  ',
  '    FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF        BBBBBBBBBBBBBBBBBBBB      FF  ',
  '     FGGGF FF   FFFFFF     FGGGF  FF        BBBBBBBBB      BBBBBBBBFF FGGGF ',
  '    FFFFFFF               FFFFFFF     FFFFFFFF   FFFFFFFF            FFFFFFF',
  '                                                                            ',
];

const COLOR_CLASS = {
  W: 'p-w',
  B: 'p-b',
  d: 'p-d',
  Y: 'p-y',
  R: 'p-r',
  G: 'p-g',
};

function renderColoredPortrait(pre, lines, colors) {
  const frag = document.createDocumentFragment();
  for (let r = 0; r < lines.length; r++) {
    const line = lines[r];
    const rowColors = colors[r] || '';
    let runText = '';
    let runCls = '';

    const flush = () => {
      if (!runText) return;
      if (runCls) {
        const span = document.createElement('span');
        span.className = runCls;
        span.textContent = runText;
        frag.appendChild(span);
      } else {
        frag.appendChild(document.createTextNode(runText));
      }
      runText = '';
    };

    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
      const tok = ch === ' ' ? ' ' : rowColors[c] || 'F';
      const cls = COLOR_CLASS[tok] || '';
      if (cls !== runCls) {
        flush();
        runCls = cls;
      }
      runText += ch;
    }
    flush();
    if (r < lines.length - 1) {
      frag.appendChild(document.createTextNode('\n'));
    }
  }
  pre.replaceChildren(frag);
}

function imageToAscii(img, cols = 76, rows = 46) {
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

  const box = document.getElementById('portrait-box') || pre.closest('.tui-box');
  renderColoredPortrait(pre, PORTRAIT_LINES, PORTRAIT_COLORS);

  if (avatarUrl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      pre.textContent = imageToAscii(img).join('\n');
    };
    img.src = avatarUrl;
  }

  if (toggleBtn) {
    const STYLE_LABELS = {
      frost: '[STYLE: FROST++]',
      matrix: '[STYLE: MATRIX]',
    };
    let style = 'frost';
    box?.setAttribute('data-portrait-style', style);
    toggleBtn.textContent = STYLE_LABELS[style];

    toggleBtn.addEventListener('click', () => {
      style = style === 'frost' ? 'matrix' : 'frost';
      pre.classList.toggle('matrix', style === 'matrix');
      box?.setAttribute('data-portrait-style', style);
      toggleBtn.textContent = STYLE_LABELS[style];
    });
  }
}
