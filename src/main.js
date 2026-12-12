// Entry point: renders profile sections, mounts ASCII portrait,
// initializes kinetic TUI interactions, and boots WebGL living-ascii Hero.
import { PROFILE_DATA } from './profile-data.js';
import { renderAllSections } from './ui/render-sections.js';
import { mountAsciiPortrait } from './ui/ascii-portrait.js';
import { initKineticTui } from './ui/kinetic-tui.js';
import { initHeroAscii } from './ascii/hero-controller.js';

renderAllSections(PROFILE_DATA);
mountAsciiPortrait(PROFILE_DATA.avatarUrl);
initKineticTui(PROFILE_DATA);
initHeroAscii();
