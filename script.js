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
  // Folder cards open the matching tab; the link itself scrolls to #portfolio
  document.querySelectorAll('[data-tab]').forEach((link) =>
    link.addEventListener('click', () => select(document.getElementById(link.dataset.tab))),
  );
}

function initCarousel(carousel) {
  const track = carousel.querySelector('.track');
  const prev = carousel.querySelector('.car-prev');
  const next = carousel.querySelector('.car-next');
  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const update = () => {
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  };
  const step = (dir) => {
    const card = track.querySelector('.project');
    track.scrollBy({ left: dir * (card.offsetWidth + parseFloat(getComputedStyle(track).columnGap)), behavior: smooth });
  };
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
}

function initContactForm(form) {
  // No backend: hand the message to the visitor's email app, with name and address in the body.
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { name, email, message } = Object.fromEntries(new FormData(form));
    const subject = encodeURIComponent(`Pesan dari portofolio: ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} <${email}>`);
    location.href = `${form.getAttribute('action')}?subject=${subject}&body=${body}`;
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

function initHero(hero) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // CSS shows the final scene, unpinned
  const stage = hero.querySelector('.hero-stage');
  const clamp = (v) => Math.min(1, Math.max(0, v));
  let queued = false;
  const apply = () => {
    queued = false;
    const range = hero.offsetHeight - stage.offsetHeight;
    const p = clamp(-hero.getBoundingClientRect().top / range);
    const fly = clamp(p / 0.18); // step 1: fly through the trees
    stage.style.setProperty('--frame-scale', 1 + 3.9 * fly * fly);
    stage.style.setProperty('--frame-opacity', 1 - fly * fly);
    // step 2: the welcome text fades in, then the scene rises away (text slower than the scene, like layers)
    const rise = Math.max(0, p - 0.22) * range;
    const shown = 1 - (1 - clamp((p - 0.22) / 0.13)) ** 3;
    stage.style.setProperty('--scene-y', `${-0.6 * rise}px`);
    stage.style.setProperty('--welcome-op', shown * (1 - clamp((p - 0.83) / 0.17)));
    stage.style.setProperty('--welcome-y', `${-0.5 * rise + 25 * (1 - shown)}px`);
  };
  addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(apply);
  }, { passive: true });
  addEventListener('resize', apply);
  apply();
}

function initGiant(intro) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // CSS shows the word, unpinned
  const stage = intro.querySelector('.giant-stage');
  const word = stage.querySelector('.giant');
  const t = word.querySelector('span');
  const clamp = (v) => Math.min(1, Math.max(0, v));
  // zoom into the stem of the T, so the letter's colour ends up filling the screen (offset* ignore the transform)
  const aim = () => { word.style.transformOrigin = `${t.offsetLeft + t.offsetWidth / 2}px ${t.offsetTop + t.offsetHeight * 0.6}px`; };
  let queued = false;
  const apply = () => {
    queued = false;
    const p = clamp(-intro.getBoundingClientRect().top / (intro.offsetHeight - stage.offsetHeight));
    const z = clamp((p - 0.15) / 0.7);
    stage.style.setProperty('--giant-scale', 80 ** (z * z));
    stage.style.setProperty('--giant-turn', `${-4 * z}deg`);
    stage.style.setProperty('--white', clamp((z - 0.8) / 0.2));
    stage.classList.toggle('is-light', z > 0.9); // the nav switches to its light look
  };
  addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(apply);
  }, { passive: true });
  addEventListener('resize', () => { aim(); apply(); });
  document.fonts?.ready.then(aim);
  aim();
  apply();
}

function initLang(picker) {
  // index.html holds the English text; remember it so "en" can switch back to it.
  const ATTRS = ['alt', 'placeholder', 'aria-label'];
  const items = [...document.querySelectorAll('[data-i18n]')].map((el) => [el, null, el.dataset.i18n, el.textContent]);
  for (const attr of ATTRS) {
    document.querySelectorAll(`[data-i18n-${attr}]`).forEach((el) =>
      items.push([el, attr, el.getAttribute(`data-i18n-${attr}`), el.getAttribute(attr)]),
    );
  }
  const apply = (lang) => {
    const dict = window.I18N?.[lang] ?? {};
    for (const [el, attr, key, english] of items) {
      const text = dict[key] ?? english;
      if (attr) el.setAttribute(attr, text);
      else el.textContent = text;
    }
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    for (const btn of buttons) btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    dispatchEvent(new Event('resize')); // nav mascot, carousel buttons and the giant word re-measure the new text
  };
  const buttons = [...picker.querySelectorAll('[data-lang]')];
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch {} // storage can be blocked (private mode)
  apply(window.I18N?.[saved] ? saved : 'en');
  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      try { localStorage.setItem('lang', btn.dataset.lang); } catch {}
      apply(btn.dataset.lang);
    });
  }
}

function initReveal() {
  const watch = (selector, rootMargin) => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin },
    );
    document.querySelectorAll(selector).forEach((el) => observer.observe(el));
  };
  watch('.reveal:not(.entry)', '0px');
  watch('.entry', '0px 0px -35% 0px'); // timeline lights up step by step as it reaches the upper part of the screen
}

function initNav(nav) {
  const links = [...nav.querySelectorAll('.nav-link')];
  const NAV_SECTION = { journey: 'about', skills: 'about', portfolio: 'portfolio-list', gallery: 'portfolio-list' }; // nav href per section; Portfolio skips the giant-word intro
  let current = links[0];
  const placeMascot = () => nav.style.setProperty('--mascot-x', `${current.offsetLeft + current.offsetWidth / 2}px`);
  const setActive = (id) =>
    links.forEach((link) => {
      const on = link.getAttribute('href') === `#${NAV_SECTION[id] ?? id}`;
      link.classList.toggle('active', on);
      if (on) {
        link.setAttribute('aria-current', 'true');
        current = link;
        placeMascot();
      } else link.removeAttribute('aria-current');
    });
  document.fonts?.ready.then(placeMascot); // link widths change once Poppins loads
  addEventListener('resize', placeMascot);

  // Light nav and language bar over the light sections: check what sits under each bar's vertical middle.
  const bars = [nav, document.querySelector('.lang')];
  let queued = false;
  const theme = () => {
    queued = false;
    const lights = [...document.querySelectorAll('.light, .is-light')];
    for (const bar of bars) {
      const y = bar.getBoundingClientRect().top + bar.offsetHeight / 2;
      bar.classList.toggle('on-light', lights.some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= y && r.bottom >= y;
      }));
    }
  };
  addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(theme);
  }, { passive: true });
  theme();

  // A thin band around the middle of the viewport decides which section is "current".
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  document.querySelectorAll('main section').forEach((s) => observer.observe(s));
}

function init() {
  initReveal(); // first: content stays hidden until this runs
  initLang(document.querySelector('.lang'));
  initGiant(document.querySelector('.portfolio-intro')); // before initNav: its scroll update must land before the nav picks its look
  initNav(document.querySelector('.nav'));
  initTabs();
  initDialogs();
  initCarousel(document.querySelector('.carousel'));
  initContactForm(document.getElementById('contact-form'));
  initHero(document.getElementById('home'));
}

document.addEventListener('DOMContentLoaded', init);
