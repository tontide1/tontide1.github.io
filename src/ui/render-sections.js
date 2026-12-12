// Pure DOM rendering for all 9 portfolio sections from PROFILE_DATA.

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function tuiBox(label, meta, bodyHtml) {
  return `
    <article class="tui-box">
      <div class="tui-box-top" aria-hidden="true">
        <span class="tui-corner">┌─</span>
        <span class="tui-box-label">[ ${esc(label)} ]</span>
        <span class="tui-rule"></span>
        ${meta ? `<span class="tui-box-meta">${esc(meta)}</span>` : ''}
        <span class="tui-corner">─┐</span>
      </div>
      <div class="tui-box-body">
        ${bodyHtml}
      </div>
      <div class="tui-box-bottom" aria-hidden="true">
        <span class="tui-corner">└─</span>
        <span class="tui-rule"></span>
        <span class="tui-corner">─┘</span>
      </div>
    </article>
  `;
}

export function renderAllSections(data) {
  // Hero text
  const heroBadge = document.getElementById('hero-badge-text');
  const heroName = document.getElementById('hero-name');
  const heroSummary = document.getElementById('hero-summary');
  const heroGithub = document.getElementById('hero-github-btn');
  if (heroBadge) heroBadge.textContent = data.statusBadge;
  if (heroName) heroName.textContent = data.fullName || data.handle;
  if (heroSummary) heroSummary.textContent = data.heroSummary;
  if (heroGithub) heroGithub.href = data.github;

  // 01 // ABOUT
  const aboutBio = document.getElementById('about-bio');
  if (aboutBio) {
    aboutBio.innerHTML = data.about.bio
      .map((p) => `<p class="card-prose" style="margin-bottom: 12px;">${esc(p)}</p>`)
      .join('');
  }
  const aboutMeta = document.getElementById('about-meta-grid');
  if (aboutMeta) {
    aboutMeta.innerHTML = `
      <div class="about-meta-item">
        <span class="about-meta-label">HANDLE</span>
        <span>@${esc(data.handle)}</span>
      </div>
      <div class="about-meta-item">
        <span class="about-meta-label">LOCATION</span>
        <span>${esc(data.location)}</span>
      </div>
      <div class="about-meta-item">
        <span class="about-meta-label">EMAIL</span>
        <a href="mailto:${esc(data.email)}">${esc(data.email)}</a>
      </div>
      <div class="about-meta-item">
        <span class="about-meta-label">GITHUB</span>
        <a href="${esc(data.github)}" target="_blank" rel="noopener noreferrer">github.com/${esc(data.handle)}</a>
      </div>
    `;
  }

  // 02 // EDUCATION
  const eduEl = document.getElementById('education-list');
  if (eduEl) {
    eduEl.innerHTML = data.education
      .map((item, i) =>
        tuiBox(
          `EDU_0${i + 1}`,
          item.period,
          `
            <h3 class="card-title">${esc(item.school)}</h3>
            <p class="card-subtitle">${esc(item.degree)} · ${esc(item.gpa)}</p>
            <ul class="card-list">
              ${item.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
            </ul>
          `
        )
      )
      .join('');
  }

  // 03 // EXPERIENCE
  const expEl = document.getElementById('experience-list');
  if (expEl) {
    expEl.innerHTML = data.experience
      .map((item, i) =>
        tuiBox(
          `EXP_0${i + 1}`,
          item.period,
          `
            <h3 class="card-title">${esc(item.role)}</h3>
            <p class="card-subtitle">${esc(item.company)} · ${esc(item.location)}</p>
            <ul class="card-list">
              ${item.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
            </ul>
          `
        )
      )
      .join('');
  }

  // 04 // PUBLICATIONS
  const pubEl = document.getElementById('publications-list');
  if (pubEl) {
    pubEl.innerHTML = data.publications
      .map((item, i) =>
        tuiBox(
          `PUB_0${i + 1}`,
          'RESEARCH',
          `
            <h3 class="card-title">${esc(item.title)}</h3>
            <p class="card-subtitle">${esc(item.authors)} — ${esc(item.venue)}</p>
            <p class="card-prose">${esc(item.note)}</p>
            ${
              item.url
                ? `<div class="project-links"><a class="tui-btn tui-btn-sm" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">[ READ_REPO -> ]</a></div>`
                : ''
            }
          `
        )
      )
      .join('');
  }

  // 05 // FEATURED PROJECTS
  const projEl = document.getElementById('projects-grid');
  if (projEl) {
    projEl.innerHTML = data.projects
      .map((p, i) => {
        const frame0 = (p.asciiFrames?.[0] || []).join('\n');
        return tuiBox(
          `PRJ_0${i + 1}`,
          p.year,
          `
            <div class="project-ascii-stage" data-project-id="${esc(p.id)}">
              <span class="project-stage-badge">LIVE // HOVER</span>
              <pre class="project-ascii-pre">${esc(frame0)}</pre>
            </div>
            <h3 class="card-title">${esc(p.title)}</h3>
            <p class="card-subtitle">${esc(p.meta)}</p>
            <p class="card-prose">${esc(p.description)}</p>
            <div class="tui-tags" style="margin-top: 14px;">
              ${p.tags.map((t) => `<span class="tui-tag">[${esc(t)}]</span>`).join('')}
            </div>
            <div class="project-links">
              <a class="tui-btn tui-btn-sm" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">[ GITHUB_REPO -> ]</a>
            </div>
          `
        );
      })
      .join('');
  }

  // 06 // OPEN SOURCE
  const ossEl = document.getElementById('opensource-grid');
  if (ossEl) {
    ossEl.innerHTML = data.openSource
      .map((r) =>
        tuiBox(
          r.name,
          r.stars,
          `
            <p class="card-subtitle">${esc(r.stack)}</p>
            <p class="card-prose">${esc(r.description)}</p>
            <div class="project-links">
              <a class="tui-btn tui-btn-sm" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">[ OPEN_REPO -> ]</a>
            </div>
          `
        )
      )
      .join('');
  }

  // 07 // AWARDS
  const awardsEl = document.getElementById('awards-list');
  if (awardsEl) {
    awardsEl.innerHTML = data.awards
      .map((a, i) =>
        tuiBox(
          `AWD_0${i + 1}`,
          'HONOR',
          `
            <h3 class="card-title">${esc(a.title)}</h3>
            <p class="card-subtitle">${esc(a.meta)}</p>
            <p class="card-prose">${esc(a.description)}</p>
          `
        )
      )
      .join('');
  }

  // 08 // SKILLS
  const skillsEl = document.getElementById('skills-grid');
  if (skillsEl) {
    skillsEl.innerHTML = data.skills
      .map((s, i) =>
        tuiBox(
          `MOD_0${i + 1}`,
          `${s.items.length} ITEMS`,
          `
            <h3 class="card-title" style="margin-bottom: 12px;">${esc(s.category)}</h3>
            <div class="tui-tags">
              ${s.items.map((tag) => `<span class="tui-tag">${esc(tag)}</span>`).join('')}
            </div>
          `
        )
      )
      .join('');
  }

  // 09 // CONTACT CHANNELS
  const contactEmail = document.getElementById('contact-email-display');
  const contactGithub = document.getElementById('contact-github-link');
  const contactLinkedin = document.getElementById('contact-linkedin-link');
  const contactCv = document.getElementById('contact-cv-link');
  if (contactEmail) contactEmail.textContent = data.email;
  if (contactGithub) contactGithub.href = data.github;
  if (contactLinkedin) contactLinkedin.href = data.linkedin;
  if (contactCv) {
    if (data.cvUrl) {
      contactCv.href = data.cvUrl;
    } else {
      contactCv.style.display = 'none';
    }
  }
}
