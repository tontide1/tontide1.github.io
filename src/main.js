import { PROFILE_DATA } from './profile-data.js?v=20261227';
import { buildPortfolioView } from './ui/portfolio-view.js?v=20261227';
import { renderPortfolio } from './ui/render-sections.js?v=20261227';
import { initInteractions } from './ui/interactions.js?v=20261227';
import { initTheme } from './ui/theme.js?v=20261227';

const view = buildPortfolioView(PROFILE_DATA);

initTheme();
renderPortfolio(view);
initInteractions(PROFILE_DATA, view.hero);
