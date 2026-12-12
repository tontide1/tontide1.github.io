// Hero living-ascii controller: manages WebGL2 lifecycle, adaptive resolution,
// Nord/Sun palette interpolation, pointer breeze, visibility/scroll pausing, and fallback.
import * as THREE from 'three';
import { loadImage, deriveMaps } from './maps.js';
import { buildField } from './field.js';
import { makePost } from './post.js';

const even = (v) => Math.max(2, Math.round(v / 2) * 2);

function cropTo(img, aspect, [fx = 0.5, fy = 0.55]) {
  let w = img.width;
  let h = img.height;
  if (w / h > aspect) w = Math.round(h * aspect);
  else h = Math.round(w / aspect);
  const clamp = (v) => (Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0.5);
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  cv.getContext('2d').drawImage(
    img,
    (img.width - w) * clamp(fx),
    (img.height - h) * clamp(fy),
    w,
    h,
    0,
    0,
    w,
    h
  );
  return cv;
}

function renderFallbackAscii(container) {
  const pre = document.createElement('pre');
  pre.className = 'hero-ascii-fallback';
  pre.setAttribute('aria-hidden', 'true');
  const lines = [];
  const chars = ' .,:;+*#%@/|\\';
  for (let y = 0; y < 28; y++) {
    let row = '';
    for (let x = 0; x < 120; x++) {
      const wave = Math.sin(x * 0.11 + y * 0.28) + Math.cos(x * 0.05 - y * 0.15);
      const idx = Math.floor(((wave + 2) / 4) * (chars.length - 1));
      row += chars[Math.max(0, Math.min(chars.length - 1, idx))];
    }
    lines.push(row);
  }
  pre.textContent = lines.join('\n');
  container.appendChild(pre);
}

export async function initHeroAscii(themeController) {
  const hero = document.getElementById('hero');
  const canvas = document.getElementById('hero-ascii-canvas');
  const telemetryEl = document.getElementById('hud-telemetry');
  const modeBtn = document.getElementById('hud-mode-btn');
  const paletteBtn = document.getElementById('hud-palette-btn');
  const stateBtn = document.getElementById('hud-state-btn');

  if (!hero || !canvas) return null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LOOP = 12;

  let mode = 'ascii'; // 'ascii' | 'flow'
  let palette = 'nord'; // 'nord' | 'sun'
  let paletteMix = 1.0;
  let targetPalette = 1.0;
  let theme = themeController?.getTheme?.() || 'nord-night';
  let targetTheme = theme === 'frost-storm' ? 1.0 : 0.0;
  let themeMix = targetTheme;
  let userPaused = prefersReducedMotion;
  let inViewport = true;
  let tabHidden = document.hidden;

  let renderer = null;
  let sourceImage = null;
  let field = null;
  let post = null;
  let maps = null;
  let W = 0;
  let H = 0;
  let baseWind = 0;
  let currentWind = 0;
  let targetWindOffset = 0;
  let cursor = { x: 0.5, y: 0.5, strength: 0 };
  let targetCursorStrength = 0;

  let rafId = null;
  let frame = 0;
  let frozenPhase = 0.18;
  let elapsedSim = 0;
  let lastTick = performance.now();
  let lastTelemetry = 0;
  let fpsSmoothed = 60;

  function updateButtons() {
    if (modeBtn) modeBtn.textContent = `[MODE: ${mode.toUpperCase()}]`;
    if (paletteBtn) paletteBtn.textContent = `[PALETTE: ${palette.toUpperCase()}]`;
    if (stateBtn) stateBtn.textContent = `[STATE: ${userPaused ? 'PAUSE' : 'RUN'}]`;
  }

  function updateTelemetry(force = false) {
    if (!telemetryEl || !field) return;
    const now = performance.now();
    if (!force && now - lastTelemetry < 250) return;
    lastTelemetry = now;
    const deg = Math.round(((currentWind * 180) / Math.PI + 360) % 360);
    const fpsStr = userPaused ? 'paused' : `${Math.round(fpsSmoothed)} fps`;
    telemetryEl.textContent = `${W}x${H} · ${field.count.toLocaleString()} strands · wind ${deg}° · ${fpsStr}`;
  }

  function computeTargetSize() {
    const rect = hero.getBoundingClientRect();
    const cw = Math.max(320, rect.width || window.innerWidth);
    const ch = Math.max(420, rect.height || window.innerHeight);
    const isMobile = window.innerWidth < 900;
    const targetW = isMobile
      ? even(Math.min(720, Math.max(420, Math.round(cw * 0.95))))
      : even(Math.min(1360, Math.max(960, Math.round(cw * 0.92))));
    const targetH = isMobile
      ? even(Math.min(960, Math.round(targetW * (ch / cw))))
      : even(Math.round(targetW * (ch / cw)));
    return {
      w: targetW,
      h: targetH,
      density: isMobile ? 0.45 : 0.82,
      samples: isMobile ? 2 : 4,
    };
  }

  function buildPipeline() {
    if (!renderer || !sourceImage) return;
    const { w, h, density, samples } = computeTargetSize();
    W = w;
    H = h;

    if (field) {
      field.dispose();
      field = null;
    }
    if (post) {
      post.dispose();
      post = null;
    }
    if (maps && maps.tex) {
      maps.tex.dispose();
      maps = null;
    }

    const cropped = cropTo(sourceImage, W / H, [0.5, 0.55]);
    maps = deriveMaps(cropped);
    baseWind = maps.dominant;
    currentWind = baseWind;

    renderer.setPixelRatio(1);
    renderer.setSize(W, H, false);

    field = buildField(renderer, {
      image: cropped,
      maps,
      width: W,
      height: H,
      wind: baseWind,
      light: (130 * Math.PI) / 180,
      amp: 1.0,
      density,
    });
    post = makePost(renderer, W, H, field, { samples, palette: paletteMix, theme: themeMix });
    updateTelemetry(true);
  }

  function renderOneFrame(t) {
    if (!field || !post) return;
    field.update(t, currentWind, cursor);
    post.setPalette(paletteMix);
    post.setTheme(themeMix);
    post.renderScene(frame++);
    post.output(mode);
  }

  function shouldAnimate() {
    return !userPaused && inViewport && !tabHidden;
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function tick(now) {
    if (!shouldAnimate()) {
      rafId = null;
      return;
    }
    const dt = Math.min(0.1, Math.max(0.001, (now - lastTick) / 1000));
    lastTick = now;
    fpsSmoothed = fpsSmoothed * 0.9 + (1 / dt) * 0.1;

    elapsedSim += dt;
    const t = (elapsedSim % LOOP) / LOOP;
    frozenPhase = t;

    // Damped palette & theme transitions
    paletteMix += (targetPalette - paletteMix) * Math.min(1, dt * 8.5);
    themeMix += (targetTheme - themeMix) * Math.min(1, dt * 8.5);
    // Damped wind & cursor decay
    currentWind += (baseWind + targetWindOffset - currentWind) * Math.min(1, dt * 3.5);
    cursor.strength += (targetCursorStrength - cursor.strength) * Math.min(1, dt * 6.0);
    targetCursorStrength *= Math.pow(0.25, dt);

    renderOneFrame(t);
    updateTelemetry(false);
    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (rafId !== null || !shouldAnimate()) return;
    lastTick = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function setMode(next) {
    if (next !== 'ascii' && next !== 'flow') return;
    mode = next;
    updateButtons();
    if (!shouldAnimate()) renderOneFrame(frozenPhase);
  }

  function setPalette(next) {
    if (next !== 'nord' && next !== 'sun') return;
    palette = next;
    targetPalette = next === 'nord' ? 1.0 : 0.0;
    updateButtons();
    if (!shouldAnimate()) {
      paletteMix = targetPalette;
      renderOneFrame(frozenPhase);
    }
  }

  function togglePause() {
    userPaused = !userPaused;
    updateButtons();
    updateTelemetry(true);
    if (shouldAnimate()) {
      startLoop();
    } else {
      stopLoop();
      renderOneFrame(frozenPhase);
    }
  }

  updateButtons();

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      preserveDrawingBuffer: false,
      powerPreference: 'high-performance',
    });
    sourceImage = await loadImage('./assets/grass.png');
    buildPipeline();
    renderOneFrame(frozenPhase);
    if (shouldAnimate()) startLoop();
  } catch (err) {
    console.warn('WebGL living-ascii unavailable, using static ASCII fallback:', err);
    canvas.style.display = 'none';
    renderFallbackAscii(hero);
    if (telemetryEl) telemetryEl.textContent = 'FALLBACK: TEXT_ASCII · static meadow';
    return null;
  }

  // Interactive HUD controls
  if (modeBtn) modeBtn.addEventListener('click', () => setMode(mode === 'ascii' ? 'flow' : 'ascii'));
  if (paletteBtn) paletteBtn.addEventListener('click', () => setPalette(palette === 'nord' ? 'sun' : 'nord'));
  if (stateBtn) stateBtn.addEventListener('click', togglePause);

  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON' || tag === 'A') return;
    if (e.key === 'm' || e.key === 'M') setMode(mode === 'ascii' ? 'flow' : 'ascii');
    else if (e.key === 'p' || e.key === 'P') setPalette(palette === 'nord' ? 'sun' : 'nord');
    else if (e.key === ' ') {
      e.preventDefault();
      togglePause();
    }
  });

  themeController?.subscribe?.((nextTheme) => {
    theme = nextTheme;
    targetTheme = nextTheme === 'frost-storm' ? 1.0 : 0.0;
    if (!shouldAnimate()) {
      themeMix = targetTheme;
      renderOneFrame(frozenPhase);
    }
  });

  // Pointer breeze on desktop
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ny = 1 - (e.clientY - rect.top) / Math.max(1, rect.height);
    cursor.x = Math.min(1, Math.max(0, nx));
    cursor.y = Math.min(1, Math.max(0, ny));
    targetCursorStrength = 1.0;
    targetWindOffset = (nx - 0.5) * 0.24; // <= +/- 7 deg
  }, { passive: true });

  hero.addEventListener('pointerleave', () => {
    targetWindOffset = 0;
    targetCursorStrength = 0;
  });

  // Pause when Hero scrolls out of view
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      inViewport = entries[0]?.isIntersecting ?? true;
      if (shouldAnimate()) startLoop();
      else stopLoop();
    }, { threshold: 0.05 });
    io.observe(hero);
  }

  document.addEventListener('visibilitychange', () => {
    tabHidden = document.hidden;
    if (shouldAnimate()) startLoop();
    else stopLoop();
  });

  // Debounced resize
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      buildPipeline();
      renderOneFrame(frozenPhase);
    }, 220);
  });

  const api = {
    getState: () => ({
      mode,
      palette,
      theme,
      paused: userPaused,
      width: W,
      height: H,
      strandCount: field?.count ?? 0,
      inViewport,
    }),
    setMode,
    setPalette,
    togglePause,
  };
  window.livingAscii = api;
  return api;
}
