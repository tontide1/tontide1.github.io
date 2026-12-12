// Central Omarchy theme controller: synchronizes Nord Night <-> Frost Storm
// across CSS root tokens, Navbar [THEME], Portrait [STYLE], and Hero WebGL2.

const STORAGE_KEY = 'omarchy-theme';
const THEMES = ['nord-night', 'frost-storm'];

const LABELS = {
  'nord-night': {
    nav: '[THEME: NORD NIGHT]',
    portrait: '[STYLE: NORD NIGHT]',
  },
  'frost-storm': {
    nav: '[THEME: FROST STORM]',
    portrait: '[STYLE: FROST STORM]',
  },
};

function readStoredTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (THEMES.includes(saved)) return saved;
  } catch {
    // Ignore storage restrictions
  }
  return 'nord-night';
}

export function initTheme() {
  let current = readStoredTheme();
  const listeners = new Set();

  const navBtn = document.getElementById('nav-theme-btn');
  const portraitBtn = document.getElementById('portrait-style-btn');

  function apply(theme, persist = true) {
    if (!THEMES.includes(theme)) return;
    current = theme;
    document.documentElement.dataset.theme = theme;
    if (navBtn) navBtn.textContent = LABELS[theme].nav;
    if (portraitBtn) portraitBtn.textContent = LABELS[theme].portrait;
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // Ignore storage restrictions
      }
    }
    listeners.forEach((fn) => fn(theme));
  }

  function toggleTheme() {
    apply(current === 'nord-night' ? 'frost-storm' : 'nord-night', true);
  }

  apply(current, false);

  if (navBtn) navBtn.addEventListener('click', toggleTheme);
  if (portraitBtn) portraitBtn.addEventListener('click', toggleTheme);

  const api = {
    getTheme: () => current,
    setTheme: (next) => apply(next, true),
    toggleTheme,
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
  window.omarchyTheme = api;
  return api;
}
