import test from 'node:test';
import assert from 'node:assert/strict';
import { renderPortfolio } from '../src/ui/render-sections.js';
import { buildPortfolioView } from '../src/ui/portfolio-view.js';
import { SAMPLE_PROFILE } from './sample-profile.mjs';

const IDS = [
  'nav-logo',
  'hero-name',
  'typed-static',
  'typed-article',
  'typed-role',
  'hero-status',
  'profile-img',
  'about-bio',
  'about-social',
  'about-contact',
  'education-list',
  'experience-list',
  'publications-list',
  'projects-grid',
  'opensource-grid',
  'awards-list',
  'skills-grid',
  'contact-email-display',
  'contact-github-link',
  'contact-linkedin-link',
  'contact-cv-link',
  'footer-github',
  'footer-linkedin',
  'footer-email',
  'year',
];

function fakeDoc() {
  const elements = Object.fromEntries(
    IDS.map((id) => [
      id,
      {
        id,
        textContent: '',
        innerHTML: '',
        href: '',
        hidden: true,
        attrs: {},
        setAttribute(name, value) {
          this.attrs[name] = value;
        },
      },
    ])
  );
  return {
    elements,
    getElementById: (id) => elements[id] ?? null,
  };
}

test('commits the prepared view into the DOM contract', () => {
  const view = buildPortfolioView(SAMPLE_PROFILE, { year: 2030 });
  const doc = fakeDoc();

  renderPortfolio(view, doc);

  assert.equal(doc.elements['nav-logo'].textContent, 'tontide1');
  assert.equal(doc.elements['hero-name'].textContent, 'tontide1');
  assert.equal(doc.elements['typed-role'].textContent, 'AI & Backend Engineer');
  assert.equal(doc.elements['typed-article'].textContent, 'an');
  assert.equal(doc.elements['typed-static'].textContent, 'I am an AI & Backend Engineer');
  assert.equal(doc.elements['hero-status'].textContent, SAMPLE_PROFILE.statusBadge);
  assert.equal(doc.elements['profile-img'].innerHTML, view.hero.avatar.html);
  assert.equal(doc.elements['about-bio'].innerHTML, view.about.bio);
  assert.equal(doc.elements['education-list'].innerHTML, view.markup.education);
  assert.equal(doc.elements['projects-grid'].innerHTML, view.markup.projects);
  assert.equal(doc.elements['opensource-grid'].innerHTML, view.markup.openSource);
  assert.equal(doc.elements['skills-grid'].innerHTML, view.markup.skills);
  assert.equal(doc.elements['contact-email-display'].textContent, SAMPLE_PROFILE.email);
  assert.equal(doc.elements['contact-email-display'].href, `mailto:${SAMPLE_PROFILE.email}`);
  assert.equal(doc.elements['contact-github-link'].href, SAMPLE_PROFILE.github);
  assert.equal(doc.elements['contact-linkedin-link'].href, SAMPLE_PROFILE.linkedin);
  assert.equal(doc.elements['contact-cv-link'].href, './assets/cv.pdf');
  assert.equal(doc.elements['contact-cv-link'].hidden, false);
  assert.equal(doc.elements['footer-github'].href, SAMPLE_PROFILE.github);
  assert.equal(doc.elements['footer-email'].href, `mailto:${SAMPLE_PROFILE.email}`);
  assert.equal(doc.elements['year'].textContent, '2030');
});

test('uses the monogram fallback when there is no avatar', () => {
  const view = buildPortfolioView({ ...SAMPLE_PROFILE, avatarUrl: '' }, { year: 2026 });
  const doc = fakeDoc();

  renderPortfolio(view, doc);

  const profile = doc.elements['profile-img'];
  assert.equal(profile.textContent, 'T');
  assert.equal(profile.attrs['aria-label'], 'Portrait of tontide1');
  assert.equal(profile.innerHTML, '');
});

test('leaves the CV link hidden without a cvUrl and tolerates missing nodes', () => {
  const view = buildPortfolioView({ ...SAMPLE_PROFILE, cvUrl: '' }, { year: 2026 });
  const doc = fakeDoc();

  renderPortfolio(view, doc);
  assert.equal(doc.elements['contact-cv-link'].hidden, true);
  assert.equal(doc.elements['contact-cv-link'].href, '');

  assert.doesNotThrow(() => renderPortfolio(view, { getElementById: () => null }));
});
