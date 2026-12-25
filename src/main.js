// Entry point: apply theme, render portfolio sections, wire interactions.
import { PROFILE_DATA } from './profile-data.js';
import { initTheme } from './ui/theme.js';
import { renderAllSections } from './ui/render-sections.js';
import { initInteractions } from './ui/interactions.js';

initTheme();
renderAllSections(PROFILE_DATA);
initInteractions(PROFILE_DATA);
