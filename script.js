// Behaviour only: all content lives in index.html.

function initTabs() {
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const select = (tab) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    }
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const next = tabs[(i + step + tabs.length) % tabs.length];
      next.focus();
      select(next);
    });
  });
}

function initDialogs() {
  const open = (dialog, trigger) => {
    dialog.showModal();
    dialog.addEventListener('close', () => trigger.focus(), { once: true });
  };

  document.querySelectorAll('[data-open]').forEach((btn) =>
    btn.addEventListener('click', () => open(document.getElementById(btn.dataset.open), btn)),
  );

  const certDialog = document.getElementById('dlg-cert');
  const certImg = document.getElementById('dlg-cert-img');
  const certCaption = document.getElementById('dlg-cert-caption');
  document.querySelectorAll('a.cert').forEach((link) =>
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const thumb = link.querySelector('img');
      certImg.src = link.getAttribute('href');
      certImg.alt = thumb.alt;
      certImg.setAttribute('width', thumb.getAttribute('width'));
      certImg.setAttribute('height', thumb.getAttribute('height'));
      certCaption.textContent = link.querySelector('span').textContent;
      open(certDialog, link);
    }),
  );

  // The dialog box has no padding, so a click whose target is the <dialog> itself landed on the backdrop.
  document.querySelectorAll('dialog').forEach((dialog) =>
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog || e.target.closest('.dlg-close')) dialog.close();
    }),
  );
}

function initHeroCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LINK = 130;
  let nodes = [];
  let w = 0;
  let h = 0;
  let visible = true;
  let running = false;
  let frame = 0;

  const build = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    nodes = Array.from({ length: Math.min(60, Math.floor((w * h) / 18000)) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    nodes.forEach((a, i) => {
      for (const b of nodes.slice(i + 1)) {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d >= LINK) continue;
        ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - d / LINK) * 0.5})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(148, 163, 184, 0.8)';
      ctx.fillRect(a.x - 1, a.y - 1, 2, 2);
    });
  };

  const tick = () => {
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    }
    draw();
    frame = requestAnimationFrame(tick);
  };

  const update = () => {
    const shouldRun = visible && !document.hidden && !reduceMotion;
    if (shouldRun && !running) frame = requestAnimationFrame(tick);
    if (!shouldRun && running) cancelAnimationFrame(frame);
    running = shouldRun;
  };

  build();
  draw();
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(canvas);
  document.addEventListener('visibilitychange', update);

  let resizeTimer;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Mobile browsers fire resize while scrolling (address bar); only rebuild on a real size change.
      if (canvas.clientWidth === w && canvas.clientHeight === h) return;
      build();
      draw();
    }, 200);
  });
}

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

function initNavHighlight() {
  const links = [...document.querySelectorAll('.nav-link')];
  const setActive = (id) =>
    links.forEach((link) => {
      const on = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', on);
      if (on) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  // A thin band around the middle of the viewport decides which section is "current".
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id === 'skills' ? 'journey' : entry.target.id);
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  document.querySelectorAll('main section').forEach((s) => observer.observe(s));
}

function init() {
  initReveal(); // first: content stays hidden until this runs
  initNavHighlight();
  initTabs();
  initDialogs();
  initHeroCanvas(document.getElementById('hero-canvas'));
}

document.addEventListener('DOMContentLoaded', init);
