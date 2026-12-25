// Entry point: apply theme, render portfolio sections, wire interactions.
import { PROFILE_DATA } from './profile-data.js';
import { buildPortfolioView } from './ui/portfolio-view.js';
import { renderPortfolio } from './ui/render-sections.js';
import { initInteractions } from './ui/interactions.js';
import { initTheme } from './ui/theme.js';

const view = buildPortfolioView(PROFILE_DATA);

initTheme();
renderPortfolio(view);
initInteractions(PROFILE_DATA, view.hero);
