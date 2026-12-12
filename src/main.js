// Entry point: initializes Omarchy theme, renders profile sections,
// mounts ASCII portrait, wires kinetic TUI interactions, and boots WebGL living-ascii Hero.
import { PROFILE_DATA } from './profile-data.js';
import { initTheme } from './ui/theme.js';
import { renderAllSections } from './ui/render-sections.js';
import { mountAsciiPortrait } from './ui/ascii-portrait.js';
import { initKineticTui } from './ui/kinetic-tui.js';
import { initHeroAscii } from './ascii/hero-controller.js';

const theme = initTheme();
renderAllSections(PROFILE_DATA);
mountAsciiPortrait(PROFILE_DATA.avatarUrl, theme);
initKineticTui(PROFILE_DATA);
initHeroAscii(theme);
