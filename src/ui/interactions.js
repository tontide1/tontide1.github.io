// Page interactions cloned from the reference portfolio: typed role,
// smooth-scroll section fade-ins, nav drawer, hero parallax, copy email, contact form.

export function initInteractions(data) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const roles = data.typedRoles?.length ? data.typedRoles : ['AI & Backend Engineer'];

  // 1. Typed role loop (same feel as Typed.js: type 50ms, back 30ms, hold 1s)
  const typedEl = document.getElementById('typed-role');
  const articleEl = document.getElementById('typed-article');
  const articleFor = (role) => (/^[aeiou]/i.test(String(role).trim()) ? 'an' : 'a');
  if (articleEl) articleEl.textContent = articleFor(roles[0]);
  if (typedEl) {
    if (prefersReduced) {
      typedEl.textContent = roles[0];
    } else {
      let roleIdx = 0;
      let charIdx = 0;
      let deleting = false;
      let timer = null;

      const step = () => {
        const current = roles[roleIdx];
        if (!deleting) {
          charIdx++;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx >= current.length) {
            deleting = true;
            timer = setTimeout(step, 1000);
            return;
          }
          timer = setTimeout(step, 50);
        } else {
          charIdx--;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx <= 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            if (articleEl) articleEl.textContent = articleFor(roles[roleIdx]);
            timer = setTimeout(step, 300);
            return;
          }
          timer = setTimeout(step, 30);
        }
      };

      typedEl.textContent = '';
      timer = setTimeout(step, 300);
      window.addEventListener('pagehide', () => clearTimeout(timer), { once: true });
    }
  }

  // 2. Smooth scrolling for in-page anchors (same behavior as the reference site)
  if (!prefersReduced) {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href.length <= 1) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  // 4. Mobile menu toggle
  const menuToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (menuToggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
    };
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // 5. Section fade-in on scroll + hero parallax (skipped under reduced motion)
  if (!prefersReduced) {
    const sections = document.querySelectorAll('.section');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      sections.forEach((section) => {
        section.classList.add('fade-in');
        observer.observe(section);
      });
    }

    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
      window.addEventListener(
        'scroll',
        () => {
          heroBg.style.transform = `translateY(${window.pageYOffset * 0.2}px)`;
        },
        { passive: true }
      );
    }
  }

  // 6. Copy email
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(data.email);
        if (copyStatus) copyStatus.textContent = 'copied';
        setTimeout(() => {
          if (copyStatus) copyStatus.textContent = '';
        }, 1800);
      } catch {
        window.location.href = `mailto:${data.email}`;
      }
    });
  }

  // 7. Contact form (Formspree if configured, otherwise mailto draft)
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-form-status');
  if (form && statusEl) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const phone = String(fd.get('phone') || '').trim();
      const message = String(fd.get('message') || '').trim();

      if (data.formspreeEndpoint) {
        statusEl.textContent = 'Sending...';
        try {
          const res = await fetch(data.formspreeEndpoint, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: fd,
          });
          if (res.ok) {
            statusEl.textContent = 'Message sent.';
            form.reset();
          } else {
            statusEl.textContent = 'Sending failed. Email me directly instead.';
          }
        } catch {
          statusEl.textContent = 'Network error. Email me directly instead.';
        }
      } else {
        const subject = encodeURIComponent(`[Portfolio] Message from ${name || 'Visitor'}`);
        const body = encodeURIComponent(
          `From: ${name} (${email})${phone ? `\nPhone: ${phone}` : ''}\n\n${message}`
        );
        window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;
        statusEl.textContent = 'Opened your mail app with a draft.';
      }
    });
  }
}
