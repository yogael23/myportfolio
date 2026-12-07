// Static checks for the portfolio. Run: node tests/check.mjs
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => (existsSync(join(root, f)) ? readFileSync(join(root, f), 'utf8') : null);
const html = read('index.html');
if (!html) {
  console.error('FAIL index.html is missing');
  process.exit(1);
}
const css = read('style.css') ?? '';
const js = read('script.js') ?? '';
const values = (re) => [...html.matchAll(re)].map((m) => m[1]);
const tags = (name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map((m) => m[0]);
const KB = 1024;
const section = (id) => html.match(new RegExp(`<section\\b[^>]*id="${id}"[^>]*>([\\s\\S]*?)</section>`))?.[1] ?? '';
const mustContain = (id, list) => list.filter((s) => !section(id).includes(s)).map((s) => `#${id} lacks "${s}"`);
const NIK = /\b\d{16}\b/; // Indonesian ID numbers are 16 digits
const repoTextFiles = () =>
  execSync('git ls-files --cached --others --exclude-standard', { cwd: root, encoding: 'utf8' })
    .split('\n')
    .filter((f) => /\.(html|css|js|mjs|md|json|txt)$/i.test(f) && existsSync(join(root, f)));
const luminance = (hex) => {
  const [r, g, b] = hex.match(/\w\w/g).map((h) => {
    const c = parseInt(h, 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const token = (name) => css.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, 'i'))?.[1];
const ruleBody = (selector) =>
  css.match(new RegExp(`(?:^|\\n)${selector.replace(/[.[\]"=:()]/g, '\\$&')}\\s*\\{([^}]*)\\}`))?.[1] ?? '';

const checks = [
  {
    name: 'local files exist',
    fn: () =>
      values(/(?:src|href)="([^"]+)"/g)
        .filter((u) => !/^(https?:|mailto:|tel:|#|data:)/.test(u))
        .filter((u) => !existsSync(join(root, decodeURI(u.split(/[?#]/)[0]))))
        .map((u) => `missing ${u}`),
  },
  {
    name: 'img has alt (empty for decoration), width, height',
    fn: () =>
      tags('img')
        .filter((t) => !/\balt="[^"]*"/.test(t) || !/\bwidth="\d+"/.test(t) || !/\bheight="\d+"/.test(t))
        .map((t) => t.slice(0, 90)),
  },
  {
    name: 'in-page links have targets',
    fn: () => values(/href="#([^"]+)"/g).filter((id) => !html.includes(`id="${id}"`)).map((id) => `#${id}`),
  },
  {
    name: 'no sensitive personal documents on the site',
    fn: () => {
      // Never list real personal values here: this file is committed. Patterns and document names only.
      const site = [html, css, js].join('\n');
      return [
        ...(NIK.test(site) ? ['16-digit number (NIK?)'] : []),
        ...['SKCK', 'Ijazah', 'Transkrip', 'Kartu Keluarga', 'NPWP'].filter((w) => site.toLowerCase().includes(w.toLowerCase())),
      ];
    },
  },
  {
    name: 'no NIK-like number anywhere in the repo',
    fn: () => repoTextFiles().filter((f) => NIK.test(readFileSync(join(root, f), 'utf8'))),
  },
  {
    name: 'accent colours meet WCAG AA',
    fn: () => {
      const fill = token('accent-strong');
      const text = token('accent');
      const bg = token('bg');
      if (!fill || !text || !bg) return ['--accent-strong, --accent or --bg token missing'];
      const out = [];
      if (contrast('#ffffff', fill) < 4.5) out.push(`#fff on ${fill} is ${contrast('#ffffff', fill).toFixed(2)}:1`);
      if (contrast(text, bg) < 4.5) out.push(`${text} on ${bg} is ${contrast(text, bg).toFixed(2)}:1`);
      for (const sel of ['.btn-primary', '.btn-primary.btn-sm', '.nav-link.active', '.tab[aria-selected="true"]']) {
        if (!/background:\s*var\(--accent-strong\)/.test(ruleBody(sel))) out.push(`${sel} background is not var(--accent-strong)`);
      }
      if (!/color:\s*var\(--accent\)/.test(ruleBody('.hi'))) out.push('.hi color is not var(--accent)');
      return out;
    },
  },
  {
    name: 'images <= 300 KB',
    fn: () =>
      [
        ...readdirSync(join(root, 'assets/certs')).map((f) => `assets/certs/${f}`),
        ...readdirSync(join(root, 'assets')).filter((f) => f.endsWith('.webp')).map((f) => `assets/${f}`),
      ]
        .filter((f) => statSync(join(root, f)).size > 300 * KB)
        .map((f) => `${f} is ${Math.round(statSync(join(root, f)).size / KB)} KB`),
  },
  {
    name: 'sections exist',
    fn: () =>
      ['home', 'about', 'journey', 'skills', 'portfolio', 'contact'].filter(
        (id) => !new RegExp(`<section\\b[^>]*id="${id}"`).test(html),
      ),
  },
  {
    name: 'section content',
    fn: () => [
      ...mustContain('home', ['Yoga El Saputra']),
      ...mustContain('about', ['IT Infrastructure']),
      ...mustContain('journey', ['Thornova', 'EO Group', 'Orbit Future Academy', 'Sultan Syarif Kasim']),
      ...mustContain('contact', ['href="mailto:Yogaelsaputra04@gmail.com"', 'href="https://wa.me/6285763041420"', 'href="https://www.linkedin.com/in/yogaelsaputra/"']),
    ],
  },
  {
    name: 'portfolio has 4 projects and 10 certificates',
    fn: () => {
      const projects = tags('article').filter((t) => /class="[^"]*\bproject\b/.test(t)).length;
      const certs = tags('a').filter((t) => /class="[^"]*\bcert\b/.test(t)).length;
      return [projects !== 4 && `${projects} projects`, certs !== 10 && `${certs} certificates`].filter(Boolean);
    },
  },
  {
    name: 'dialogs exist for triggers',
    fn: () =>
      [...values(/data-open="([^"]+)"/g), 'dlg-cert']
        .filter((id) => !new RegExp(`<dialog\\b[^>]*id="${id}"`).test(html))
        .map((id) => `no <dialog id="${id}">`)
        .concat(['dlg-cert-img', 'dlg-cert-caption'].filter((id) => !html.includes(`id="${id}"`))),
  },
  {
    name: 'tabs are accessible',
    fn: () =>
      ['tab-projects', 'tab-certs'].filter((id) => {
        const t = tags('button').find((b) => b.includes(`id="${id}"`)) ?? '';
        return !t.includes('role="tab"') || !/aria-controls="[^"]+"/.test(t);
      }),
  },
  {
    name: 'every language translates every marked text',
    fn: () => {
      const sandbox = {};
      new Function('window', read('lang.js') ?? '')(sandbox);
      const keys = [...new Set(values(/data-i18n(?:-[a-z-]+)?="([^"]+)"/g))];
      return Object.entries(sandbox.I18N ?? { 'lang.js': {} }).flatMap(([lang, dict]) => [
        ...keys.filter((k) => !dict[k]).map((k) => `${lang} lacks "${k}"`),
        ...Object.keys(dict).filter((k) => !keys.includes(k)).map((k) => `${lang} has unused "${k}"`),
      ]);
    },
  },
  {
    name: 'target=_blank has rel=noopener',
    fn: () => tags('a').filter((t) => t.includes('target="_blank"') && !/rel="[^"]*noopener/.test(t)).map((t) => t.slice(0, 90)),
  },
];

const failures = checks.flatMap((c) => c.fn().map((f) => `FAIL ${c.name}: ${f}`));
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`ALL CHECKS PASSED (${checks.length} checks)`);
