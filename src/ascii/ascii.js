// ASCII layer: 5x7 oriented stroke glyphs + Nord Night Moonlit Meadow color grade.
import * as THREE from 'three';
import { G, RAMP, CELL_W, CELL_H } from './font5x7.js';

const BINS = 8;
const WEIGHTS = [[1.6, 3], [3.6, 6], [3.6, 10], [3.6, 14]];

function strokeGlyph(theta, halfLen, halfThick) {
  const rows = [];
  const dx = Math.cos(theta);
  const dy = Math.sin(theta);
  const cx = 1.5;
  const cy = 3.5;
  for (let y = 0; y < CELL_H; y++) {
    let row = '';
    for (let x = 0; x < CELL_W; x++) {
      let hit = 0;
      for (let sy = 0; sy < 4; sy++) {
        for (let sx = 0; sx < 4; sx++) {
          if (x === CELL_W - 1 || y === 0) continue;
          const px = x + (sx + 0.5) / 4 - cx;
          const py = y + (sy + 0.5) / 4 - cy;
          const along = px * dx + py * dy;
          const across = Math.abs(-px * dy + py * dx);
          if (across <= halfThick && Math.abs(along) <= halfLen) hit++;
        }
      }
      row += hit >= 5 ? '#' : '.';
    }
    rows.push(row);
  }
  return rows;
}

const litCount = (rows) => rows.join('').split('#').length - 1;

function fitStroke(theta, halfLen, target) {
  let best = null;
  let bestCost = Infinity;
  for (let hl = 0.8; hl <= 4.6; hl += 0.1) {
    for (let ht = 0.2; ht <= hl * 0.5; ht += 0.05) {
      const g = strokeGlyph(theta, hl, ht);
      const cost = Math.abs(litCount(g) - target) * 10 + Math.abs(hl - halfLen) + ht * 0.1;
      if (cost < bestCost) {
        best = g;
        bestCost = cost;
      }
    }
  }
  return best;
}

let cachedAtlasData = null;

function getAtlasData() {
  if (cachedAtlasData) return cachedAtlasData;
  const glyphs = [];
  const flip = (g) => g.slice().reverse();
  for (const ch of RAMP) glyphs.push(flip(G[ch]));
  for (let w = 0; w < WEIGHTS.length; w++) {
    for (let b = 0; b < BINS; b++) {
      glyphs.push(fitStroke((b / BINS) * Math.PI, ...WEIGHTS[w]));
    }
  }
  const covers = glyphs.map((g) => litCount(g) / (CELL_W * CELL_H));
  const W = CELL_W * glyphs.length;
  const data = new Uint8Array(W * CELL_H * 4);
  glyphs.forEach((g, gi) => {
    for (let y = 0; y < CELL_H; y++) {
      for (let x = 0; x < CELL_W; x++) {
        if (g[y][x] !== '#') continue;
        const o = (y * W + gi * CELL_W + x) * 4;
        data[o] = data[o + 1] = data[o + 2] = data[o + 3] = 255;
      }
    }
  });
  cachedAtlasData = { data, width: W, count: glyphs.length, strokes: RAMP.length, covers };
  return cachedAtlasData;
}

function buildAtlasTexture() {
  const { data, width, count, strokes, covers } = getAtlasData();
  const tex = new THREE.DataTexture(data, width, CELL_H, THREE.RGBAFormat);
  tex.minFilter = tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return { tex, count, strokes, covers };
}

const QUAD_VS = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

export class AsciiStrokes {
  constructor(renderer, W, H, { sat = 0.97, glyphBoost = 2.0, highlightBoost = 1.3, lift = 1.0, palette = 1.0, theme = 0.0 } = {}) {
    this.renderer = renderer;
    const cols = Math.ceil(W / CELL_W);
    const rows = Math.ceil(H / CELL_H);
    this.cellRT = new THREE.WebGLRenderTarget(cols, rows, {
      type: THREE.HalfFloatType,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      depthBuffer: false,
    });
    const atlas = buildAtlasTexture();
    this.atlas = atlas;
    const cell = new THREE.Vector2(CELL_W, CELL_H);
    const res = new THREE.Vector2(W, H);

    this.reduceMat = new THREE.ShaderMaterial({
      uniforms: { tColor: { value: null }, tDir: { value: null }, uRes: { value: res }, uCell: { value: cell } },
      vertexShader: QUAD_VS,
      fragmentShader: /* glsl */`
        uniform sampler2D tColor, tDir; uniform vec2 uRes, uCell;
        void main() {
          vec2 cell = floor(gl_FragCoord.xy);
          vec3 sum = vec3(0.0), mx = vec3(0.0);
          vec3 dir = vec3(0.0);
          for (int y = 0; y < ${CELL_H}; y++) for (int x = 0; x < ${CELL_W}; x++) {
            vec2 uv = (cell * uCell + vec2(x, y) + 0.5) / uRes;
            vec3 c = clamp(texture2D(tColor, uv).rgb, 0.0, 16.0);
            sum += c; mx = max(mx, c);
            dir += texture2D(tDir, uv).rgb;
          }
          float coh = dir.z > 1e-4 ? length(dir.xy) / dir.z : 0.0;
          float cover = dir.z / ${(CELL_W * CELL_H).toFixed(1)};
          float theta = dir.z > 1e-4 ? mod(0.5 * atan(dir.y, dir.x), 3.14159265) : 0.0;
          float bin = mod(floor(theta / (3.14159265 / ${BINS}.0) + 0.5), ${BINS}.0);
          gl_FragColor = vec4(mix(sum / ${(CELL_W * CELL_H).toFixed(1)}, mx, 0.3), bin + 0.9 * clamp(coh * smoothstep(0.15, 0.6, cover), 0.0, 1.0));
        }`,
    });

    this.drawMat = new THREE.ShaderMaterial({
      uniforms: {
        tCells: { value: this.cellRT.texture },
        tAtlas: { value: atlas.tex },
        uCell: { value: cell },
        uGrid: { value: new THREE.Vector2(cols, rows) },
        uRes: { value: res },
        uCount: { value: atlas.count },
        uStrokes: { value: atlas.strokes },
        uCover: { value: atlas.covers },
        uSat: { value: sat },
        uGlyphBoost: { value: glyphBoost },
        uHighlightBoost: { value: highlightBoost },
        uLift: { value: lift },
        uPalette: { value: palette },
        uTheme: { value: theme },
      },
      vertexShader: QUAD_VS,
      fragmentShader: /* glsl */`
        uniform sampler2D tCells, tAtlas; uniform vec2 uCell, uGrid, uRes;
        uniform float uCount, uStrokes, uSat, uGlyphBoost, uHighlightBoost, uLift, uPalette, uTheme;
        uniform float uCover[${RAMP.length + BINS * WEIGHTS.length}];
        float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
        void main() {
          vec2 fc = gl_FragCoord.xy;
          vec2 cell = floor(fc / uCell);
          vec2 local = fract(fc / uCell);
          vec4 texel = texture2D(tCells, (cell + 0.5) / uGrid);
          vec3 c = pow(max(texel.rgb, 0.0), vec3(1.0 / 2.2));
          c = clamp(mix(vec3(luma(c)), c, 1.2) * 1.06, 0.0, 1.0);
          c = mix(vec3(luma(c)), c, uSat);
          float l = luma(c);
          float bin = floor(texel.a);
          float conf = fract(texel.a) / 0.9;
          float v = smoothstep(0.0, 0.8, l);
          float idx;
          if (conf > 0.3 && v > 0.03) {
            float weight = v < 0.12 ? 0.0 : v < 0.35 ? 1.0 : v < 0.65 ? 2.0 : 3.0;
            idx = uStrokes + weight * ${BINS}.0 + bin;
          } else {
            idx = clamp(floor(pow(max(v, 0.0), 1.3) * ${RAMP.length}.0), 0.0, ${RAMP.length - 1}.0);
          }
          float m = texture2D(tAtlas, vec2((idx + local.x) / uCount, local.y)).r;
          float f = uCover[int(idx + 0.5)];

          float target = l * uLift * (0.82 + 0.17 * smoothstep(0.15, 0.7, l));
          float mx = max(c.r, max(c.g, c.b));
          vec3 hue = c / max(mx, 1e-4);
          float boost = mix(uGlyphBoost, uHighlightBoost, smoothstep(0.2, 0.7, l));
          float gv = min(min(1.0, mx * boost), target / max(f * max(luma(hue), 1e-4), 1e-4));
          vec3 ink = hue * gv;
          float shoulder = smoothstep(0.75, 1.0, gv);
          ink = mix(ink, vec3(luma(ink)) * vec3(1.04, 1.0, 0.82), 0.35 * shoulder);
          float lg = luma(ink);
          float b = f < 0.999 ? clamp((target - f * lg) / ((1.0 - f) * max(l, 1e-4)), 0.0, 1.0 / max(mx, 1e-4)) : 0.0;
          vec3 sunCol = m > 0.5 ? ink : c * b;
          vec2 vg = (fc / uRes - 0.5) * vec2(1.15, 0.85);
          float vig = 1.0 - 0.22 * pow(clamp(dot(vg, vg) * 2.4, 0.0, 1.0), 1.6);
          sunCol *= vig;

          // Nord Night (uTheme=0) <-> Frost Storm (uTheme=1) Moonlit Meadow grade
          float th = clamp(uTheme, 0.0, 1.0);
          vec3 voidNight = mix(vec3(0.059, 0.059, 0.078), vec3(0.035, 0.043, 0.071), th);
          vec3 deepMoss  = mix(vec3(0.110, 0.165, 0.205), vec3(0.075, 0.129, 0.192), th);
          vec3 nordGreen = mix(vec3(0.639, 0.745, 0.549), vec3(0.612, 0.753, 0.580), th);
          vec3 nordCyan  = mix(vec3(0.561, 0.737, 0.733), vec3(0.451, 0.729, 0.690), th);
          vec3 nordFrost = mix(vec3(0.533, 0.753, 0.816), vec3(0.494, 0.722, 0.800), th);
          vec3 tokyoBlue = mix(vec3(0.478, 0.635, 0.969), vec3(0.498, 0.624, 0.839), th);
          vec3 nordSnow  = mix(vec3(0.847, 0.871, 0.914), vec3(0.863, 0.886, 0.925), th);

          float hueShift = clamp((c.g - c.b) * 1.4, -0.25, 0.25);
          vec3 nordBase = mix(nordCyan, nordGreen, clamp(0.55 + hueShift, 0.0, 1.0));
          vec3 nordStroke = mix(nordBase * 0.55, nordFrost, smoothstep(0.18, 0.62, gv));
          nordStroke = mix(nordStroke, mix(tokyoBlue, nordSnow, 0.65), smoothstep(0.62, 1.0, gv));
          vec3 nordBg = mix(voidNight, deepMoss, clamp(l * 0.95, 0.0, 1.0));
          vec3 nordCol = m > 0.5 ? mix(voidNight, nordStroke, clamp(gv * 1.15, 0.12, 1.0)) : nordBg;
          nordCol = mix(voidNight, nordCol, vig);

          gl_FragColor = vec4(mix(sunCol, nordCol, uPalette), 1.0);
        }`,
    });

    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quadGeo = new THREE.PlaneGeometry(2, 2);
    this.quad = new THREE.Mesh(this.quadGeo);
    this.quad.frustumCulled = false;
    this.quadScene = new THREE.Scene();
    this.quadScene.add(this.quad);
  }

  setPalette(v) {
    this.drawMat.uniforms.uPalette.value = v;
  }

  setTheme(v) {
    this.drawMat.uniforms.uTheme.value = v;
  }

  pass(material, target) {
    this.quad.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.quadScene, this.cam);
  }

  render(colorTex, dirTex) {
    this.reduceMat.uniforms.tColor.value = colorTex;
    this.reduceMat.uniforms.tDir.value = dirTex;
    this.pass(this.reduceMat, this.cellRT);
    this.pass(this.drawMat, null);
  }

  dispose() {
    this.cellRT.dispose();
    this.atlas.tex.dispose();
    this.reduceMat.dispose();
    this.drawMat.dispose();
    this.quadGeo.dispose();
  }
}
