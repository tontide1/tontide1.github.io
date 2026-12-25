import test from 'node:test';
import assert from 'node:assert/strict';
import { buildHeroView, DEFAULT_ROLE } from '../src/ui/hero-view.js';
import { SAMPLE_PROFILE } from './sample-profile.mjs';

test('pairs every typed role with its article once', () => {
  const hero = buildHeroView(SAMPLE_PROFILE);

  assert.deepEqual(hero.roles, [
    { role: 'AI & Backend Engineer', article: 'an' },
    { role: 'Agentic Systems Builder', article: 'an' },
    { role: 'TUI & Developer Tooling Author', article: 'a' },
  ]);
  assert.deepEqual(hero.primary, { role: 'AI & Backend Engineer', article: 'an' });
  assert.equal(hero.typedStatic, 'I am an AI & Backend Engineer');
  assert.equal(hero.name, 'tontide1');
  assert.equal(hero.status, 'Open to engineering roles and collaborations');
});

test('falls back to the default role and a monogram without data', () => {
  const hero = buildHeroView({ handle: 'tontide1' });

  assert.equal(hero.primary.role, DEFAULT_ROLE);
  assert.equal(hero.primary.article, 'an');
  assert.equal(hero.typedStatic, `I am an ${DEFAULT_ROLE}`);
  assert.equal(hero.avatar.monogram, 'T');
  assert.equal(hero.avatar.html, null);
  assert.equal(hero.avatar.alt, 'Portrait of tontide1');
  assert.equal(hero.status, '');
});

test('ignores empty roles and keeps a usable fallback', () => {
  const hero = buildHeroView({ fullName: 'tontide1', typedRoles: ['  ', ''] });

  assert.deepEqual(hero.roles, [{ role: DEFAULT_ROLE, article: 'an' }]);
  assert.equal(hero.typedStatic, `I am an ${DEFAULT_ROLE}`);
});

test('derives avatar markup and escapes attribute values', () => {
  const hero = buildHeroView({
    fullName: 'tontide1',
    avatarUrl: './assets/imgs/avatar.jpg" onerror="alert(1)',
  });

  assert.match(hero.avatar.html, /^<img src="\.\/assets\/imgs\/avatar\.jpg&quot; onerror=&quot;alert\(1\)"/);
  assert.match(hero.avatar.html, /alt="Portrait of tontide1"/);
  assert.equal(hero.avatar.monogram, 'T');
});
