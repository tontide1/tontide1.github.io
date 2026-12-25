// Theme controller: Catppuccin Latte (light) <-> Frost Storm (dark).
// The head script applies the stored/system theme before first paint;
// this module keeps the toggle label in sync and persists choices.

const STORAGE_KEY = 'theme';
const THEMES = ['latte', 'frost'];
const LABELS = {
  latte: { text: 'dark mode', label: 'Switch to dark theme' },
  frost: { text: 'light mode', label: 'Switch to light theme' },
};

function readTheme() {
  const current = document.documentElement.dataset.theme;
  return THEMES.includes(current) ? current : 'latte';
}

export function initTheme() {
  let current = readTheme();
  const button = document.getElementById('theme-toggle');

  function apply(theme, persist) {
    if (!THEMES.includes(theme)) return;
    current = theme;
    document.documentElement.dataset.theme = theme;
    if (button) {
      button.textContent = LABELS[theme].text;
      button.setAttribute('aria-label', LABELS[theme].label);
    }
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // Ignore storage restrictions.
      }
    }
  }

  function toggle() {
    apply(current === 'latte' ? 'frost' : 'latte', true);
  }

  apply(current, false);
  if (button) button.addEventListener('click', toggle);

  return {
    getTheme: () => current,
    setTheme: (next) => apply(next, true),
    toggle,
  };
}
