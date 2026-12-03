# Portfolio Yoga El Saputra — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A one-page, dark-themed, animated personal portfolio for Yoga El Saputra, deployable as a static site on Vercel.

**Architecture:** Plain `index.html` + `style.css` + `script.js`, no framework and no build step. All content lives in the HTML. JS only adds behaviour: the hero canvas, scroll reveal, the active nav item, tabs, and dialogs. `tests/check.mjs` (Node, no dependencies) checks the HTML statically. Behaviour is checked in the built-in browser.

**Tech Stack:** HTML5, CSS (custom properties, grid/flex), vanilla JS (ES2020, `<script defer>`), Google Fonts Poppins, native `<dialog>`, IntersectionObserver, Canvas 2D. Node ≥18 for the checks. Python `http.server` for local preview.

**Spec:** `docs/design-portfolio.md`

**Project root:** `D:\Project\Portfolio_Yoga`. All paths below are relative to it.

## Global Constraints

- No framework, no npm dependencies, no build step.
- Colors: `--bg #0B1220`, `--card #111A2E`, `--accent #3B82F6`, `--text #E5E7EB`, `--muted #94A3B8`. Font: Poppins 400/600/800.
- Site copy is in English, taken from the CV (`D:\MY FILE\PERSONAL\ME\Yoga El Saputra _ CV.pdf`). Never invent facts, tech stacks, or dates the CV does not state.
- Never publish: NIK, home address, date/place of birth, ijazah, transkrip, SKCK, or the Orbit "capaian pembelajaran" pages. PDF pages 4–8 and 10–12 of `CV_Yoga El Saputra.pdf` are off-limits.
- The "View CV" button links only to `assets/cv-yoga-el-saputra.pdf`, a copy of the 3-page CV.
- Contacts: `mailto:Yogaelsaputra04@gmail.com`, `https://wa.me/6285763041420`, LinkedIn (placeholder, see Task 2).
- Every animation is disabled under `prefers-reduced-motion: reduce`. Content stays visible if JS fails: hiding for reveal applies only under `html.js`.
- No horizontal scroll at 375px width. On screens narrower than 480px the nav shows icons only, each with an `aria-label`.
- Git: local commits only, never push. Commit trailer: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **iPhone scroll lock:** after a dialog closes, the page must scroll again. Never set `overflow:hidden` on `html`/`body` manually; rely on `showModal()`. Pinned in Task 3, Step 5.
2. **Narrow phones (375px):** there must be no horizontal overflow (`scrollWidth <= innerWidth`). Pinned in Task 2, Step 5 and Task 4, Step 4.
3. **JS disabled or failed:** all sections must stay visible. `.reveal` hides only under `html.js`. Pinned in Task 4, Step 4.
4. **Slow network:** images must not cause layout shift. Every `<img>` has `width`, `height` and `alt`. Pinned in `check.mjs`, Task 1.
5. **Keyboard-only users:** tabs switch with Enter/Space and arrow keys, and Esc closes dialogs with focus back on the trigger. Pinned in Task 3, Step 5.

---

### Task 1: Project setup, assets, static checks, page skeleton

**Files:**
- Create: `index.html` (head + nav + empty `<section>`s), `style.css` (tokens, base, nav), `script.js` (empty `init` stub)
- Create: `assets/foto-yoga.webp` (copied from session file `foto-ai-1.webp`), `assets/cv-yoga-el-saputra.pdf`, `assets/certs/*.jpg` (10 files)
- Create: `tests/check.mjs`, `.gitignore`, `.vercelignore`
- Create (session folder, not project): `.claude/launch.json`

**Interfaces:**
- Produces: section ids `home`, `about`, `journey`, `skills`, `portfolio`, `contact`. Nav links are `<a class="nav-link" href="#id">`.
- Produces: `node tests/check.mjs`, which exits 0 and prints `ALL CHECKS PASSED`, or exits 1 and lists failures. Later tasks add assertions to its `checks` array.

- [ ] **Step 1: `git init` the project. `.gitignore`: `.DS_Store`, `Thumbs.db`. `.vercelignore`: `docs/`, `tests/`, `.claude/`.**

- [ ] **Step 2: Extract the 10 certificates from `D:\MY FILE\PERSONAL\ME\My Data\CV_Yoga El Saputra.pdf`.** Use PyMuPDF from the scratchpad `pylib`. Render each page as JPEG at 1400px wide, `jpg_quality=80`, ≤300KB each. Read each CodePolitan image to confirm its exact title and date.

| PDF page | file | caption |
|---|---|---|
| 9 | `orbit-ai-mastery.jpg` | AI Mastery — Orbit Future Academy (Kampus Merdeka), 2023 |
| 13 | `codepolitan-javascript.jpg` | (read from image) — CodePolitan |
| 14 | `codepolitan-html-css.jpg` | (read from image) — CodePolitan |
| 15 | `codepolitan-git.jpg` | (read from image) — CodePolitan |
| 16 | `bitdegree-javascript-beginners.jpg` | JavaScript Programming For Beginners — BitDegree, 2022 |
| 17 | `bitdegree-html-css-js-foundation.jpg` | Solid Foundational HTML, CSS, JavaScript — BitDegree, 2022 |
| 18 | `bitdegree-html-website-beginners.jpg` | Learn to Code Your HTML Website — BitDegree, 2022 |
| 19 | `bitdegree-javascript-quick-course.jpg` | Learn JavaScript: Quick Course for Beginners — BitDegree, 2022 |
| 20 | `bitdegree-git-version-control.jpg` | Git Tutorial for Beginners: Master Version Control — BitDegree, 2022 |
| 21 | `bitdegree-responsive-html-websites.jpg` | Learn to Build Responsive Real-world Modern HTML Websites — BitDegree, 2022 |

Copy `foto-ai-1.webp` → `assets/foto-yoga.webp`, and `Yoga El Saputra _ CV.pdf` → `assets/cv-yoga-el-saputra.pdf`.

- [ ] **Step 3: Write `tests/check.mjs`.** It reads `index.html`, `style.css` and `script.js` with `node:fs` and runs a `checks` array of `{name, fn}`, where each `fn` returns a list of failures. Initial checks:
  - every local `src`/`href` (not `http`, `mailto:`, `#`) exists on disk
  - every `<img>` has non-empty `alt` plus `width` and `height`
  - every `href="#x"` has a matching `id="x"`
  - no 16-digit number (NIK pattern) and none of the document names SKCK, Ijazah, Transkrip, Kartu Keluarga, NPWP in the three site files (never commit real personal values to the check)
  - every file in `assets/certs/` and `assets/*.webp` is ≤ 300 KB
  - sections `home about journey skills portfolio contact` all exist

- [ ] **Step 4: Run `node tests/check.mjs`.** Expected: FAIL, because `index.html` is missing.

- [ ] **Step 5: Write the skeleton.**
  - `index.html`:
    - `lang="en"`, title `Yoga El Saputra | Portfolio`
    - meta description `IT Support & Web Developer based in Batam, Indonesia.`
    - OG tags with `assets/foto-yoga.webp` (`<!-- shortcut: webp OG image; some old scrapers want JPG, convert if previews break -->`)
    - Poppins link, `<script>document.documentElement.classList.add('js')</script>` in `<head>`
    - floating pill nav: Home, About, Journey, Portfolio, Contact, each with an inline SVG icon and a `<span>` label
    - six empty sections
  - `style.css`: tokens, base styles, nav, and `:focus-visible` (2px accent outline). Under 480px the label `<span>`s are hidden.

- [ ] **Step 6: Create `.claude/launch.json` in the session folder.** Use `{"name":"portfolio","runtimeExecutable":"python","runtimeArgs":["-m","http.server","5500","--directory","D:\\Project\\Portfolio_Yoga"],"port":5500}`. Run `preview_start` with name `portfolio`.

- [ ] **Step 7: Run `node tests/check.mjs`.** Expected: `ALL CHECKS PASSED`. In the browser, the nav pill shows at desktop width, and only icons show at 375px.

- [ ] **Step 8: Commit** `feat: project skeleton, assets and static checks`.

---

### Task 2: Content sections — Hero, About, Journey, Skills, Contact, Footer

**Files:** Modify `index.html`, `style.css`, `tests/check.mjs`

**Interfaces:**
- Consumes: section ids from Task 1.
- Produces: `<canvas id="hero-canvas" aria-hidden="true">` inside `#home`, and class `reveal` on each block that should animate in (Task 4 uses both).

- [ ] **Step 1: Add checks.**
  - `#hero-canvas` exists.
  - `#home` contains `Yoga El Saputra`.
  - `#about` contains `3.52`.
  - `#journey` contains `Thornova`, `EO Group`, `Orbit Future Academy`, `Sultan Syarif Kasim`.
  - `#contact` has links to `mailto:Yogaelsaputra04@gmail.com`, `https://wa.me/6285763041420` and `linkedin.com`.
  - Every `target="_blank"` has `rel="noopener"`.

- [ ] **Step 2: Run the check.** Expected: FAIL on the new checks.

- [ ] **Step 3: Write the sections.** Exact copy:
  - **Hero:** `Hi, I'm` / `Yoga El Saputra` (h1) / `IT Support & Web Developer · Batam, Indonesia`. Buttons: `View CV` (opens `assets/cv-yoga-el-saputra.pdf` in a new tab) and `Contact Me` (links to `#contact`).
  - **About:** `assets/foto-yoga.webp` (width 1086, height 1448, alt `Portrait of Yoga El Saputra`, with a soft blue glow behind it) next to this text:
    > Informatics Engineering graduate from UIN Sultan Syarif Kasim Riau (GPA 3.52). I build and maintain IT infrastructure — servers, networks, CCTV and hardware — and develop web systems such as a real-time stock and cashier app. I also trained in AI and machine learning at Orbit Future Academy and published research on sentiment classification.

    Stats: `3.52` GPA · `3` Work Experiences · `10` Certificates.
  - **Journey:** a numbered timeline in three groups.
    - **Education:** UIN Sultan Syarif Kasim Riau — Bachelor of Informatics Engineering, GPA 3.52/4.00, 2020–2024.
    - **Work & Internship:**
      - PT Thornova Solar Indonesia — Information Technology (IT), Aug 2024
      - CV EO Group — Admin & System Manager, Sep 2023 – Jul 2024
      - Orbit Future Academy — AI Intern (MBKM), Feb – Jun 2023
    - **Organization:**
      - Informatics Engineering Social Action — Head of Event Division, 2022–2023
      - Informatics Engineering Student Association UIN Suska Riau — Deputy Secretary, 2021–2022
      - Himatif Congress — Vice Chairman, 2021
    - For each entry, use 2–4 bullets shortened from that entry's CV bullets (lead phrases only).
  - **Skills:** chips in three rows.
    - Hard: HTML, CSS, JavaScript, PHP, Laravel, Python, SQL, Cisco, ERP & Mess, Microsoft Office
    - Soft: Effective Communication, Adaptability, Multitasking, Time Management, Attention to Detail, Teamwork, Problem Solving
    - Languages: Indonesian, English
  - **Contact:** heading `Let's work together`, plus three large buttons with SVG icons: Email, LinkedIn, WhatsApp. LinkedIn href is `https://www.linkedin.com/search/results/people/?keywords=Yoga%20El%20Saputra` with `<!-- shortcut: search URL until Yoga sends his profile URL; replace then -->`.
  - **Footer:** `© 2026 Yoga El Saputra`.

- [ ] **Step 4: Run the check.** Expected: `ALL CHECKS PASSED`.

- [ ] **Step 5: Check in the browser at 375px and at desktop width.**
  - `document.documentElement.scrollWidth <= innerWidth` is `true`.
  - The About photo and text stack vertically on mobile.

- [ ] **Step 6: Commit** `feat: hero, about, journey, skills and contact sections`.

---

### Task 3: Portfolio — tabs, project dialogs, certificate lightbox

**Files:** Modify `index.html`, `style.css`, `script.js`, `tests/check.mjs`

**Interfaces:**
- Produces (`script.js`):
  - `initTabs(): void` — `[role=tab]` buttons with `aria-controls`; toggles `aria-selected` and the panel's `hidden`; ←/→ move focus between tabs.
  - `initDialogs(): void`:
    - `[data-open]` buttons call `showModal()` on the dialog with that id.
    - `a.cert` clicks are intercepted (`preventDefault`). The click fills `#dlg-cert-img` (`src`/`alt`) and `#dlg-cert-caption`, then opens `#dlg-cert`.
    - Clicking the backdrop or `.dlg-close` closes the dialog.
    - Focus returns to the trigger on `close`.

- [ ] **Step 1: Add checks.**
  - Exactly 3 `.project` and 10 `a.cert` elements exist.
  - Every `data-open="x"` has a `<dialog id="x">`.
  - `#dlg-cert`, `#dlg-cert-img`, and `#dlg-cert-caption` exist.
  - Tab buttons `#tab-projects` and `#tab-certs` have `role="tab"` and `aria-controls`.

- [ ] **Step 2: Run the check.** Expected: FAIL.

- [ ] **Step 3: Write the HTML and CSS.**
  - **Tabs:** `Projects 3` and `Certificates 10`.
  - **Project cards:** cover made from a CSS gradient + inline SVG icon + title, then the meta line, tags, and a `Details` button.

  | dialog id | title | meta | tags | link |
  |---|---|---|---|---|
  | `dlg-sentiment` | Sentiment Classification System (SVM TF-IDF) | Final Project · Apr – May 2024 | Python, SVM, TF-IDF, NLP | Jurnal KLIK paper if found (Step 3a), else none |
  | `dlg-eogroup` | Stock & Cashier Management Website | CV EO Group · Jan – Feb 2024 | Web App, Inventory, Cashier, Real-time | `https://www.eogroup88.com` only if it responds (Step 3a) |
  | `dlg-ev` | Electric Vehicle Sentiment Classification Website | MBKM Final Project, Orbit · Apr – May 2023 | Python, Machine Learning, NLP, Web | none |

  Each dialog shows that project's CV bullets in full.
  - **Certificate grid:** `<a class="cert" href="assets/certs/<file>">` holding a lazy-loaded `<img>` (width 1400, height = actual) and the caption from Task 1.

- [ ] **Step 3a: Look up the two links.**
  - Search the web for the thesis title, *Klasifikasi Sentimen SVM Jurnal KLIK*, plus the topic words. Never include Yoga's name in the query.
  - Fetch `https://www.eogroup88.com`.
  - Add a link only if it resolves. Otherwise leave it out and mention it in the report.

- [ ] **Step 4: Implement `initTabs` and `initDialogs`.** Run the check. Expected: PASS.

- [ ] **Step 5: Run these checks in the browser with the javascript tool.**
  - Clicking `#tab-certs` makes `#panel-certs` visible and `#panel-projects` hidden.
  - Clicking the first `a.cert` makes `#dlg-cert.open === true`, and `#dlg-cert-img.src` ends with that file name.
  - Pressing Escape makes `open === false`, and `document.activeElement` is that `a.cert`.
  - After closing, `getComputedStyle(document.documentElement).overflow !== 'hidden'`, and `window.scrollBy(0,200)` changes `scrollY`.
  - Each `[data-open]` opens its dialog.

- [ ] **Step 6: Commit** `feat: portfolio tabs, project details and certificate lightbox`.

---

### Task 4: Motion — hero network canvas, scroll reveal, active nav

**Files:** Modify `script.js`, `style.css`

**Interfaces:**
- Consumes: `#hero-canvas` and `.reveal` from Task 2, and `.nav-link` from Task 1.
- Produces:
  - `initHeroCanvas(canvas: HTMLCanvasElement): void`
  - `initReveal(): void`, which adds `.show` when an element is ≥15% visible, then unobserves it
  - `initNavHighlight(): void`, which sets `.active` and `aria-current="true"` on the link of the section most in view

  `script.js` runs all five init functions on load.

- [ ] **Step 1: Implement `initHeroCanvas`.**
  - Node count: `min(60, floor(w*h/18000))`. Velocity: ±0.3 px per frame, bouncing off the edges.
  - Draw a 2px dot for each node. Connect two nodes when they are less than 130px apart, using the accent color at alpha `(1 - d/130) * 0.5`.
  - Use devicePixelRatio, capped at 2.
  - Rebuild on resize, debounced 200ms.
  - Run `requestAnimationFrame` only while the hero is intersecting and `!document.hidden`.
  - Under reduced motion, draw one static frame and stop.

- [ ] **Step 2: CSS.**
  - `html.js .reveal{opacity:0; transform:translateY(24px); transition:.6s}`
  - `.reveal.show{opacity:1; transform:none}`
  - In a `@media (prefers-reduced-motion: reduce)` block, make `.reveal` always visible with `transition:none`.

- [ ] **Step 3: Implement `initReveal` and `initNavHighlight`.** Run `node tests/check.mjs`. Expected: PASS.

- [ ] **Step 4: Run these checks in the browser.**
  - Scroll to the bottom, then: `document.querySelectorAll('.reveal:not(.show)').length === 0`.
  - With `#journey` in view, `.nav-link.active` has `href="#journey"`.
  - With the reduced-motion emulation on (or by temporarily setting the media query), all content is visible.
  - The console shows no errors.
  - At 375px, `scrollWidth <= innerWidth`.

- [ ] **Step 5: Commit** `feat: hero network animation, scroll reveal and active nav`.

---

### Task 5: Final pass and deploy guide

**Files:** Create `README.md`

- [ ] **Step 1: Full walkthrough.** Check at 375px and at desktop width.
  - Every nav link scrolls to the right section.
  - View CV opens the 3-page PDF.
  - Email, WhatsApp, and LinkedIn open correctly.
  - Both tabs work, all 3 project dialogs and the 10 certificates open, and the console stays clean.

- [ ] **Step 2: Write `README.md` (in Indonesian).**
  - How to add a certificate or project: copy one `<a class="cert">` / `.project` + `<dialog>` block, put the image in `assets/certs/`, and run `node tests/check.mjs`.
  - Deploy steps: create a GitHub repo → `git remote add` + `git push` → Vercel "Add New Project" → import the repo → Framework "Other" → Deploy.
  - Yoga creates the accounts and pushes himself.
  - Remaining items: real LinkedIn URL, and confirming the email and WhatsApp are active.

- [ ] **Step 3: Run `node tests/check.mjs`.** Expected: `ALL CHECKS PASSED`.

- [ ] **Step 4: Commit** `docs: README with editing and deploy guide`.
