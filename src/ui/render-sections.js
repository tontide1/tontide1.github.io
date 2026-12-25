// DOM commit adapter: writes a prepared portfolio view into the static page.
// Pure derivation lives in portfolio-view.js and hero-view.js.

export function renderPortfolio(view, doc = document) {
  const setText = (id, text) => {
    const el = doc.getElementById(id);
    if (el) el.textContent = text;
  };
  const setHtml = (id, html) => {
    const el = doc.getElementById(id);
    if (el) el.innerHTML = html;
  };
  const setHref = (id, href) => {
    const el = doc.getElementById(id);
    if (el) el.href = href;
  };

  setText('nav-logo', view.brand);
  setText('hero-name', view.hero.name);
  setText('typed-static', view.hero.typedStatic);
  setText('typed-article', view.hero.primary.article);
  setText('typed-role', view.hero.primary.role);
  setText('hero-status', view.hero.status);

  const profile = doc.getElementById('profile-img');
  if (profile) {
    if (view.hero.avatar.html) {
      profile.innerHTML = view.hero.avatar.html;
    } else {
      profile.textContent = view.hero.avatar.monogram;
      profile.setAttribute('aria-label', view.hero.avatar.alt);
    }
  }

  setHtml('about-bio', view.about.bio);
  setHtml('about-social', view.about.social);
  setHtml('about-contact', view.about.contact);

  setHtml('education-list', view.markup.education);
  setHtml('experience-list', view.markup.experience);
  setHtml('publications-list', view.markup.publications);
  setHtml('projects-grid', view.markup.projects);
  setHtml('opensource-grid', view.markup.openSource);
  setHtml('awards-list', view.markup.awards);
  setHtml('skills-grid', view.markup.skills);

  const contactEmail = doc.getElementById('contact-email-display');
  if (contactEmail) {
    contactEmail.textContent = view.contact.email;
    contactEmail.href = view.contact.emailHref;
  }
  setHref('contact-github-link', view.contact.github);
  setHref('contact-linkedin-link', view.contact.linkedin);

  const contactCv = doc.getElementById('contact-cv-link');
  if (contactCv && view.contact.cvUrl) {
    contactCv.href = view.contact.cvUrl;
    contactCv.hidden = false;
  }

  setHref('footer-github', view.footer.github);
  setHref('footer-linkedin', view.footer.linkedin);
  setHref('footer-email', view.footer.emailHref);

  setText('year', view.year);
}
