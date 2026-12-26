import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPortfolioView } from '../src/ui/portfolio-view.js';
import { buildHeroView } from '../src/ui/hero-view.js';
import { PROFILE_DATA } from '../src/profile-data.js';
import { SAMPLE_PROFILE } from './sample-profile.mjs';

function count(haystack, needle) {
  return haystack.split(needle).length - 1;
}

test('builds the view from the hero derivation and shared markup', () => {
  const view = buildPortfolioView(SAMPLE_PROFILE, { year: 2030 });

  assert.deepEqual(view.hero, buildHeroView(SAMPLE_PROFILE));
  assert.equal(view.brand, 'tontide1');
  assert.equal(view.year, '2030');

  assert.equal(count(view.markup.education, 'class="entry"'), 1);
  assert.match(view.markup.education, /<span>2022 - 2026<\/span>/);
  assert.match(view.markup.education, /<p class="entry-meta">GPA: 3\.x \/ 4\.0<\/p>/);
  assert.match(view.markup.education, /<li>Thesis on structure-aware hybrid RAG<\/li>/);

  assert.equal(count(view.markup.experience, 'class="entry"'), 1);
  assert.match(view.markup.experience, /entry-rail-sub">Ho Chi Minh City, Vietnam/);
  assert.match(view.markup.experience, /<li>Designed developer-facing AI plugins<\/li>/);

  assert.equal(count(view.markup.publications, 'class="entry"'), 1);
  assert.match(view.markup.publications, /Read more/);
  assert.match(view.markup.publications, /href="https:\/\/example\.com\/paper"/);
  assert.equal(count(view.markup.publications, 'class="entry-links"'), 1);
  assert.match(view.markup.publications, /href="\.\/assets\/publications\/SSRC%202026\/paper\.pdf"/);
  assert.match(view.markup.publications, />Paper</);
  assert.match(view.markup.publications, /Certificate &amp; appendix/);

  assert.equal(count(view.markup.projects, 'class="project-card"'), 2);
  assert.equal(count(view.markup.projects, 'class="tag"'), 3);
  assert.equal(count(view.markup.projects, 'class="project-body"'), 2);

  assert.equal(count(view.markup.awards, 'class="entry"'), 1);
  assert.equal(count(view.markup.skills, 'class="skill-row"'), 1);
  assert.match(view.markup.skills, /Hybrid RAG/);
});

test('escapes profile text in every markup fragment', () => {
  const view = buildPortfolioView(SAMPLE_PROFILE, { year: 2030 });

  assert.match(view.about.bio, /Pragmatic &lt;AI&gt; &amp; Backend engineer\./);
  assert.doesNotMatch(view.about.bio, /<AI>/);
  assert.match(view.markup.projects, /better-prompt/);
  assert.equal(view.contact.emailHref, 'mailto:contact@tontide1.dev');
  assert.equal(view.contact.cvUrl, './assets/cv.pdf');
  assert.equal(view.footer.emailHref, view.contact.emailHref);
  assert.equal(view.footer.github, SAMPLE_PROFILE.github);
});

test('omits optional pieces and exposes a null cvUrl', () => {
  const data = {
    ...SAMPLE_PROFILE,
    phone: '',
    cvUrl: '',
  };
  data.education = [{ ...SAMPLE_PROFILE.education[0], gpa: '', highlights: [] }];
  data.publications = [{ ...SAMPLE_PROFILE.publications[0], url: '', links: [] }];
  data.projects = [{ ...SAMPLE_PROFILE.projects[0], imageUrl: '', tags: [] }];

  const view = buildPortfolioView(data, { year: 2026 });

  assert.equal(view.contact.cvUrl, null);
  assert.doesNotMatch(view.about.contact, /phone|ICONS\.phone/);
  assert.doesNotMatch(view.markup.education, /entry-meta/);
  assert.doesNotMatch(view.markup.publications, /Read more|entry-links/);
  assert.doesNotMatch(view.markup.projects, /skill-tags/);
  assert.match(view.markup.projects, /class="project-card"/);
});

test('renders the production profile without undefined fields', () => {
  const view = buildPortfolioView(PROFILE_DATA, { year: 2026 });

  assert.equal(view.hero.primary.role, PROFILE_DATA.typedRoles[0]);
  for (const html of Object.values(view.markup)) {
    assert.equal(typeof html, 'string');
    assert.doesNotMatch(html, /undefined|\[object Object\]/);
  }
  assert.equal(typeof view.year, 'string');
});
