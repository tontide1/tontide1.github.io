
const ICONS = {
  github:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  envelope:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
  place:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>',
  phone:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>',
};

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function metaLine(parts) {
  return parts.filter(Boolean).map(esc).join(' | ');
}

function tagList(tags) {
  return `<div class="skill-tags">${tags.map((tag) => `<span class="tag">${esc(tag)}</span>`).join('')}</div>`;
}

function articleFor(role) {
  return /^[aeiou]/i.test(String(role || '').trim()) ? 'an' : 'a';
}

export function renderAllSections(data) {
  // Navbar brand
  const navLogo = document.getElementById('nav-logo');
  if (navLogo) navLogo.textContent = data.fullName || data.handle;

  // Hero
  const heroName = document.getElementById('hero-name');
  const primaryRole = data.typedRoles?.[0] || 'AI & Backend Engineer';
  const typedStatic = document.getElementById('typed-static');
  const typedRole = document.getElementById('typed-role');
  const typedArticle = document.getElementById('typed-article');
  if (heroName) heroName.textContent = data.fullName || data.handle;
  if (typedStatic) typedStatic.textContent = `I am ${articleFor(primaryRole)} ${primaryRole}`;
  if (typedArticle) typedArticle.textContent = articleFor(primaryRole);
  if (typedRole) typedRole.textContent = primaryRole;
  const heroStatus = document.getElementById('hero-status');
  if (heroStatus) heroStatus.textContent = data.statusBadge || '';

  const profile = document.getElementById('profile-img');
  if (profile) {
    if (data.avatarUrl) {
      profile.innerHTML = `<img src="${esc(data.avatarUrl)}" alt="Portrait of ${esc(data.fullName || data.handle)}">`;
    } else {
      const monogram = String(data.fullName || data.handle || 'T').trim().charAt(0).toUpperCase();
      profile.textContent = monogram;
      profile.setAttribute('aria-label', `Portrait of ${data.fullName || data.handle}`);
    }
  }

  // About Me
  const aboutBio = document.getElementById('about-bio');
  if (aboutBio) {
    aboutBio.innerHTML = data.about.bio.map((p) => `<p>${esc(p)}</p>`).join('');
  }

  const aboutSocial = document.getElementById('about-social');
  if (aboutSocial) {
    aboutSocial.innerHTML = [
      `<a class="social-link" href="${esc(data.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${ICONS.github}<span>Github</span></a>`,
      `<a class="social-link" href="${esc(data.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${ICONS.linkedin}<span>LinkedIn</span></a>`,
    ].join('');
  }

  const aboutContact = document.getElementById('about-contact');
  if (aboutContact) {
    aboutContact.innerHTML = [
      `<p>${ICONS.place}<span>${esc(data.location)}</span></p>`,
      data.phone ? `<p>${ICONS.phone}<span>${esc(data.phone)}</span></p>` : '',
      `<p>${ICONS.envelope}<a href="mailto:${esc(data.email)}">${esc(data.email)}</a></p>`,
    ].join('');
  }

  // Education
  const eduEl = document.getElementById('education-list');
  if (eduEl) {
    eduEl.innerHTML = data.education
      .map(
        (item) => `
        <article class="entry">
          <div class="entry-rail">
            <span>${esc(item.period)}</span>
          </div>
          <div class="entry-body">
            <h3>${esc(item.school)}</h3>
            <p class="entry-sub">${esc(item.degree)}</p>
            ${item.gpa ? `<p class="entry-meta">${esc(item.gpa)}</p>` : ''}
            ${item.highlights?.length ? `<ul>${item.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
          </div>
        </article>`
      )
      .join('');
  }

  // Experience
  const expEl = document.getElementById('experience-list');
  if (expEl) {
    expEl.innerHTML = data.experience
      .map(
        (item) => `
        <article class="entry">
          <div class="entry-rail">
            <span>${esc(item.period)}</span>
            ${item.location ? `<span class="entry-rail-sub">${esc(item.location)}</span>` : ''}
          </div>
          <div class="entry-body">
            <h3>${esc(item.role)}</h3>
            <p class="entry-sub">${esc(item.company)}</p>
            ${item.bullets?.length ? `<ul>${item.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
          </div>
        </article>`
      )
      .join('');
  }

  // Publications
  const pubEl = document.getElementById('publications-list');
  if (pubEl) {
    pubEl.innerHTML = data.publications
      .map(
        (item) => `
        <article class="entry">
          <div class="entry-rail">
            <span>${esc(item.venue)}</span>
          </div>
          <div class="entry-body">
            <h3>${esc(item.title)}</h3>
            <p class="entry-sub">${esc(item.authors)}</p>
            <p>${esc(item.note)}</p>
            ${
              item.url
                ? `<p><a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">Read more</a></p>`
                : ''
            }
          </div>
        </article>`
      )
      .join('');
  }

  // Featured Projects
  const projEl = document.getElementById('projects-grid');
  if (projEl) {
    projEl.innerHTML = data.projects
      .map(
        (p) => `
        <a class="project-card" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">
          ${p.imageUrl ? `<img src="${esc(p.imageUrl)}" alt="${esc(p.title)}" loading="lazy">` : ''}
          <div class="project-body">
            <h3>${esc(p.title)}</h3>
            <p class="project-meta">${esc(p.year || '')}${p.meta ? ` | ${esc(p.meta)}` : ''}</p>
            <p>${esc(p.description)}</p>
            ${p.tags?.length ? tagList(p.tags) : ''}
          </div>
        </a>`
      )
      .join('');
  }

  // Open Source
  const ossEl = document.getElementById('opensource-grid');
  if (ossEl) {
    ossEl.innerHTML = data.openSource
      .map(
        (r) => `
        <a class="repo-card" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">
          <h3>${esc(r.name)}</h3>
          <p class="project-meta">${esc(r.stack)}${r.stars ? ` | ${esc(r.stars)}` : ''}</p>
          <p>${esc(r.description)}</p>
        </a>`
      )
      .join('');
  }

  // Awards
  const awardsEl = document.getElementById('awards-list');
  if (awardsEl) {
    awardsEl.innerHTML = data.awards
      .map(
        (a) => `
        <article class="entry">
          <div class="entry-rail">
            <span>${esc(a.meta)}</span>
          </div>
          <div class="entry-body">
            <h3>${esc(a.title)}</h3>
            <p>${esc(a.description)}</p>
          </div>
        </article>`
      )
      .join('');
  }

  // Skills
  const skillsEl = document.getElementById('skills-grid');
  if (skillsEl) {
    skillsEl.innerHTML = data.skills
      .map(
        (s) => `
        <div class="skill-row">
          <h3>${esc(s.category)}</h3>
          ${tagList(s.items)}
        </div>`
      )
      .join('');
  }

  // Contact channels and footer
  const contactEmail = document.getElementById('contact-email-display');
  const contactGithub = document.getElementById('contact-github-link');
  const contactLinkedin = document.getElementById('contact-linkedin-link');
  const contactCv = document.getElementById('contact-cv-link');
  if (contactEmail) {
    contactEmail.textContent = data.email;
    contactEmail.href = `mailto:${data.email}`;
  }
  if (contactGithub) contactGithub.href = data.github;
  if (contactLinkedin) contactLinkedin.href = data.linkedin;
  if (contactCv && data.cvUrl) {
    contactCv.href = data.cvUrl;
    contactCv.hidden = false;
  }

  const footerGithub = document.getElementById('footer-github');
  const footerLinkedin = document.getElementById('footer-linkedin');
  const footerEmail = document.getElementById('footer-email');
  if (footerGithub) footerGithub.href = data.github;
  if (footerLinkedin) footerLinkedin.href = data.linkedin;
  if (footerEmail) footerEmail.href = `mailto:${data.email}`;

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
}
