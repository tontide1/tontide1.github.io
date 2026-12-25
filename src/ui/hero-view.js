// Pure hero view: derives identity, availability, typed roles with their
// articles, and avatar presentation once for both the render pass and the
// typed-role animation.

export const DEFAULT_ROLE = 'AI & Backend Engineer';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function articleFor(role) {
  return /^[aeiou]/i.test(String(role || '').trim()) ? 'an' : 'a';
}

export function buildHeroView(data) {
  const name = data.fullName || data.handle || '';
  const sourceRoles =
    Array.isArray(data.typedRoles) && data.typedRoles.length ? data.typedRoles : [DEFAULT_ROLE];
  const roles = sourceRoles
    .map((role) => String(role ?? '').trim())
    .filter(Boolean)
    .map((role) => ({ role, article: articleFor(role) }));
  if (!roles.length) roles.push({ role: DEFAULT_ROLE, article: articleFor(DEFAULT_ROLE) });

  const primary = roles[0];
  const avatarAlt = `Portrait of ${name}`;
  const monogram = String(name || 'T').trim().charAt(0).toUpperCase();

  return {
    name,
    status: data.statusBadge || '',
    primary,
    roles,
    typedStatic: `I am ${primary.article} ${primary.role}`,
    avatar: {
      alt: avatarAlt,
      monogram,
      html: data.avatarUrl ? `<img src="${esc(data.avatarUrl)}" alt="${esc(avatarAlt)}">` : null,
    },
  };
}
