// Kinetic TUI interactions: typed role engine, ASCII scramble reveal,
// animated project diagrams on hover, scroll-spy navbar, and contact dispatch.

export function initKineticTui(data) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Typed role loop
  const typedEl = document.getElementById('typed-role');
  if (typedEl && data.typedRoles?.length) {
    if (prefersReduced) {
      typedEl.textContent = data.typedRoles[0];
    } else {
      let roleIdx = 0;
      let charIdx = 0;
      let deleting = false;
      const step = () => {
        const current = data.typedRoles[roleIdx];
        if (!deleting) {
          charIdx++;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx >= current.length) {
            deleting = true;
            setTimeout(step, 1400);
            return;
          }
          setTimeout(step, 48);
        } else {
          charIdx--;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx <= 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % data.typedRoles.length;
            setTimeout(step, 260);
            return;
          }
          setTimeout(step, 26);
        }
      };
      step();
    }
  }

  // 2. ASCII Scramble/Decode reveal on section titles
  const scrambleChars = '.:-+*#@/\\|[]';
  const titles = document.querySelectorAll('.section-title[data-scramble]');
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const titleObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        obs.unobserve(el);
        const targetText = el.dataset.scramble || el.textContent;
        const start = performance.now();
        const duration = 420;
        const animate = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const locked = Math.floor(progress * targetText.length);
          let out = '';
          for (let i = 0; i < targetText.length; i++) {
            if (i < locked || targetText[i] === ' ') {
              out += targetText[i];
            } else {
              out += scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
            }
          }
          el.textContent = out;
          if (progress < 1) requestAnimationFrame(animate);
          else el.textContent = targetText;
        };
        requestAnimationFrame(animate);
      });
    }, { threshold: 0.25 });
    titles.forEach((t) => titleObserver.observe(t));
  }

  // 3. Project ASCII diagram frame animation on hover
  const projectMap = new Map(data.projects.map((p) => [p.id, p.asciiFrames || []]));
  document.querySelectorAll('.project-ascii-stage').forEach((stage) => {
    const id = stage.dataset.projectId;
    const frames = projectMap.get(id);
    const pre = stage.querySelector('.project-ascii-pre');
    if (!frames || frames.length < 2 || !pre) return;

    let timer = null;
    let idx = 0;
    const card = stage.closest('.tui-box') || stage;
    card.addEventListener('mouseenter', () => {
      if (prefersReduced || timer) return;
      idx = 1;
      pre.textContent = frames[idx].join('\n');
      timer = setInterval(() => {
        idx = (idx + 1) % frames.length;
        pre.textContent = frames[idx].join('\n');
      }, 650);
    });
    card.addEventListener('mouseleave', () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      idx = 0;
      pre.textContent = frames[0].join('\n');
    });
  });

  // 4. Mobile Nav Drawer & Scroll-Spy
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navAnchors.forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  // 5. Copy Email 1-click
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(data.email);
        const orig = copyBtn.textContent;
        copyBtn.textContent = '[ COPIED_TO_CLIPBOARD ]';
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 1800);
      } catch {
        window.location.href = `mailto:${data.email}`;
      }
    });
  }

  // 6. Contact Form Dispatch (Formspree or mailto fallback)
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-form-status');
  if (form && statusEl) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const message = String(fd.get('message') || '').trim();

      if (data.formspreeEndpoint) {
        statusEl.textContent = '> transmitting payload...';
        try {
          const res = await fetch(data.formspreeEndpoint, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: fd,
          });
          if (res.ok) {
            statusEl.textContent = '> [OK] message delivered.';
            form.reset();
          } else {
            statusEl.textContent = '> [ERR] delivery failed — try email directly.';
          }
        } catch {
          statusEl.textContent = '> [ERR] network error — try email directly.';
        }
      } else {
        const subject = encodeURIComponent(`[Portfolio] Message from ${name || 'Visitor'}`);
        const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
        window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;
        statusEl.textContent = '> [READY] opened mail client draft.';
      }
    });
  }
}
