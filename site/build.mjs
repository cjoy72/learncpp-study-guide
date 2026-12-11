// Builds the LearnCPP study website from the repo's Markdown files.
// Usage: (cd site && npm ci && node build.mjs)  ->  output in ../_site
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';
import hljs from 'highlight.js';

const SITE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SITE, '..');
const OUT = path.join(ROOT, '_site');

const readJSON = (p, fallback) => {
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return fallback; }
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------------------------------------------------------------- curriculum
// The root README's "Detailed Curriculum Checklist" lists every lesson in course order.
const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
const chapters = [];
const lessons = [];
for (const line of readme.split('\n')) {
  let m = line.match(/^### \[.\] \[(.+?)\]\(\.\/([^/]+)\/README\.md\)/);
  if (m) {
    const [, title, dir] = m;
    const short = title.replace(/^(Chapter|Appendix) ([0-9A-Z]+):\s*/, '');
    const label = (title.match(/^(Chapter|Appendix) ([0-9A-Z]+)/) || [title])[0];
    chapters.push({ dir, title, short, label, lessons: [] });
    continue;
  }
  m = line.match(/^- \[.\] \*\*Lesson (\d+) \([\d.]+%\)\*\* — \[(.+?)\]\(\.\/([^/]+)\/([^)]+)\.md\)/);
  if (m) {
    const [, n, title, dir, file] = m;
    const ch = chapters[chapters.length - 1];
    if (!ch || ch.dir !== dir) throw new Error(`Lesson ${n} outside its chapter header`);
    const lesson = { n: Number(n), title, dir, file, id: `${dir}/${file}`, chapter: ch };
    ch.lessons.push(lesson);
    lessons.push(lesson);
  }
}
if (lessons.length === 0) throw new Error('No lessons parsed from README.md');
lessons.forEach((l, i) => { l.prev = lessons[i - 1]; l.next = lessons[i + 1]; });
chapters.forEach((c, i) => { c.index = i; c.prev = chapters[i - 1]; c.next = chapters[i + 1]; });

// Check every lesson file on disk is in the curriculum (and vice versa).
const onDisk = new Set();
for (const c of chapters) {
  for (const f of fs.readdirSync(path.join(ROOT, c.dir))) {
    if (f.endsWith('.md') && f !== 'README.md') onDisk.add(`${c.dir}/${f.slice(0, -3)}`);
  }
}
const listed = new Set(lessons.map((l) => l.id));
for (const id of onDisk) if (!listed.has(id)) console.warn(`warning: ${id}.md is not in README.md, skipped`);
for (const id of listed) if (!onDisk.has(id)) throw new Error(`README.md lists missing file ${id}.md`);

const plan = readJSON(path.join(SITE, 'data', 'plan.json'), { days: [] });
const examAlerts = readJSON(path.join(SITE, 'data', 'exam-alerts.json'), {});
const quizzes = readJSON(path.join(SITE, 'data', 'quizzes.json'), {});
const tiers = readJSON(path.join(SITE, 'data', 'tiers.json'), []);
delete examAlerts._example;
delete quizzes._example;

// ---------------------------------------------------------------- markdown
const ALLOWED_TAGS = new Set(['details', 'summary', 'b', 'strong', 'i', 'em', 'br', 'kbd', 'sub', 'sup', 'u', 'mark',
  'code', 'small', 'hr', 'p', 'span', 'div', 'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'blockquote', 'pre']);

// Inline HTML in the notes is only trusted for a small set of formatting tags; anything else
// (e.g. a stray `std::vector<int>` outside backticks) is shown as text.
function filterHtml(html) {
  return html.replace(/<\/?([a-zA-Z][\w-]*)([^<>]*)>/g, (tag, name) =>
    ALLOWED_TAGS.has(name.toLowerCase()) ? tag.replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '') : esc(tag));
}

let currentLesson = null;
function rewriteLink(href) {
  if (!href) return href;
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  // Some chapter READMEs contain absolute file:/// links from the machine the notes were written on.
  let h = href.replace(/^file:\/\/\/.*?\/((?:Chapter|Appendix)_[^/]+\/)/, '../$1');
  const [p, hash] = h.split('#');
  if (!p.endsWith('.md')) return href;
  let target = p.replace(/README\.md$/, 'index.html').replace(/\.md$/, '.html');
  return target + (hash ? `#${hash}` : '');
}

const marked = new Marked({
  gfm: true,
  renderer: {
    code({ text, lang }) {
      const language = (lang || '').trim().split(/\s+/)[0].toLowerCase();
      let body;
      if (language && language !== 'text' && hljs.getLanguage(language)) {
        body = hljs.highlight(text, { language, ignoreIllegals: true }).value;
      } else {
        body = esc(text);
      }
      const label = language && language !== 'text' ? language.replace('cpp', 'C++') : '';
      return `<div class="code"><div class="code-bar"><span>${esc(label)}</span><button class="copy" type="button" aria-label="Copy code">Copy</button></div><pre><code class="hljs${language ? ` language-${esc(language)}` : ''}">${body}</code></pre></div>\n`;
    },
    html({ text }) { return filterHtml(text); },
    link({ href, title, tokens }) {
      const inner = this.parser.parseInline(tokens);
      const h = rewriteLink(href);
      const ext = /^https?:/.test(h);
      return `<a href="${esc(h)}"${title ? ` title="${esc(title)}"` : ''}${ext ? ' target="_blank" rel="noopener"' : ''}>${inner}</a>`;
    },
    heading({ tokens, depth }) {
      const inner = this.parser.parseInline(tokens);
      const id = inner.replace(/<[^>]+>/g, '').toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');
      return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
    },
  },
});

// Drop the static, hard-coded progress widgets from the notes: the site shows live progress instead.
function stripStatic(md) {
  const lines = md.split('\n');
  let start = 0;
  // Leading "# Title" and "> ### ... Tracker" blockquote and the "---" after it.
  if (lines[0]?.startsWith('# ')) start = 1;
  let i = start;
  while (i < lines.length && lines[i].trim() === '') i++;
  if (lines[i]?.startsWith('>') && /Tracker/.test(lines[i])) {
    while (i < lines.length && lines[i].startsWith('>')) i++;
    while (i < lines.length && lines[i].trim() === '') i++;
    if (lines[i]?.trim() === '---') i++;
    start = i;
  }
  let end = lines.length;
  const cp = lines.findIndex((l) => /^## .*Progress Checkpoint/.test(l));
  if (cp > 0) {
    end = cp;
    while (end > start && (lines[end - 1].trim() === '' || lines[end - 1].trim() === '---')) end--;
  }
  return lines.slice(start, end).join('\n');
}

function plainText(md) {
  return md
    .replace(/<[^>]+>/g, ' ')
    .replace(/[`*_>#|\[\]()]/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// ---------------------------------------------------------------- layout
const SITE_TITLE = 'LearnCPP Study Guide';

function sidebar(rel, activeChapter, activeLesson) {
  const items = chapters.map((c) => {
    const open = c === activeChapter;
    const ls = !open ? '' : c.lessons.map((l) => `<li><a href="${rel}${l.id}.html" data-lesson="${l.id}"${l === activeLesson ? ' aria-current="page"' : ''}><span class="tick" aria-hidden="true"></span><span class="ln">${esc(lessonNum(l))}</span> ${esc(lessonName(l))}</a></li>`).join('');
    return `<li class="nav-ch${open ? ' open' : ''}" data-chapter="${c.dir}">
<div class="nav-ch-head"><a href="${rel}${c.dir}/index.html"${c === activeChapter && !activeLesson ? ' aria-current="page"' : ''}><span class="ch-label">${esc(c.label.replace('Chapter ', 'Ch '))}</span> ${esc(c.short)}</a><span class="nav-ch-pct" data-chapter-pct="${c.dir}"></span><button class="nav-toggle" type="button" aria-label="Show lessons" aria-expanded="${open}"></button></div>
<ul class="nav-lessons">${ls}</ul></li>`;
  }).join('\n');
  return `<nav class="sidebar" id="sidebar" aria-label="Chapters">
<div class="side-progress"><div class="bar"><span data-overall-bar></span></div><div class="side-progress-text"><span data-overall-count>0</span> / ${lessons.length} lessons<span data-sync-badge></span></div></div>
<ul class="nav">${items}</ul></nav>`;
}

function lessonNum(l) {
  const m = l.title.match(/^([0-9A-Z]+\.[0-9a-z]+)\s+—/);
  return m ? m[1] : (l.file.match(/^([0-9A-Z]+)_x/) ? `${l.file.split('_')[0]}.x` : '');
}
function lessonName(l) {
  return l.title.replace(/^([0-9A-Z]+\.[0-9a-z]+)\s+—\s+/, '');
}

function page({ rel, title, body, activeChapter = null, activeLesson = null, bodyClass = '', data = {} }) {
  const dataAttrs = Object.entries(data).map(([k, v]) => ` data-${k}="${esc(v)}"`).join('');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}${title === SITE_TITLE ? '' : ` · ${SITE_TITLE}`}</title>
<link rel="icon" href="${rel}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${rel}assets/style.css">
<script>(function(){var t=localStorage.getItem('lcpp-theme');if(t)document.documentElement.dataset.theme=t;})();</script>
</head>
<body class="${bodyClass}" data-root="${rel}"${dataAttrs}>
<a class="skip" href="#main">Skip to content</a>
<header class="topbar">
<button class="menu" type="button" aria-label="Open chapter list" aria-controls="sidebar" aria-expanded="false"><span></span></button>
<a class="brand" href="${rel}index.html"><span class="brand-mark">C++</span><span class="brand-text">LearnCPP Study Guide</span></a>
<div class="search-wrap">
<input id="search" type="search" placeholder="Search lessons  ( / )" autocomplete="off" aria-label="Search lessons">
<div id="search-results" class="search-results" role="listbox" hidden></div>
</div>
<a class="top-link" href="${rel}plan.html">15-day plan</a>
<button class="theme" type="button" aria-label="Toggle dark mode"></button>
</header>
<div class="layout">
${sidebar(rel, activeChapter, activeLesson)}
<main id="main" class="main">
${body}
</main>
</div>
<div class="scrim" hidden></div>
<script src="${rel}assets/course.js"></script>
<script src="${rel}assets/app.js"></script>
</body>
</html>
`;
}

function alertsHtml(list) {
  if (!list || !list.length) return '';
  const items = list.map((a) => `<li><strong>${esc(a.exam || 'Exam')}</strong>${a.question ? `, ${esc(a.question)}` : ''}${a.note ? ` — ${esc(a.note)}` : ''}</li>`).join('');
  return `<aside class="callout exam"><div class="callout-title">🎯 Exam alert</div><ul>${items}</ul></aside>`;
}

// ---------------------------------------------------------------- output
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
for (const f of fs.readdirSync(path.join(SITE, 'assets'))) {
  fs.copyFileSync(path.join(SITE, 'assets', f), path.join(OUT, 'assets', f));
}

const searchIndex = [];
const baseline = []; // lessons already ticked "[x]" in the Markdown notes

for (const l of lessons) {
  currentLesson = l;
  const src = fs.readFileSync(path.join(ROOT, `${l.id}.md`), 'utf8');
  const status = src.match(/\*\*Study Status:\*\*(.*)/);
  if (status && /\[\s*[xX]\s*\]\s*Read/.test(status[1])) baseline.push(l.id);
  const md = stripStatic(src);
  const html = marked.parse(md);
  const c = l.chapter;
  const rel = '../';
  const body = `
<article class="lesson" data-lesson="${l.id}">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${rel}index.html">Home</a><span>›</span><a href="${rel}${c.dir}/index.html">${esc(c.label)}: ${esc(c.short)}</a></nav>
<h1><span class="num">${esc(lessonNum(l))}</span> ${esc(lessonName(l))}</h1>
<div class="lesson-meta">
<span>Lesson ${l.n} of ${lessons.length}</span>
<span class="plan-day" data-plan-day></span>
</div>
<div class="status-card" data-status-card>
<label class="check main-check"><input type="checkbox" data-field="read"><span>Read &amp; understood</span></label>
<label class="check"><input type="checkbox" data-field="code"><span>Code tested</span></label>
<label class="check"><input type="checkbox" data-field="ex"><span>Exercises solved</span></label>
</div>
${alertsHtml(examAlerts[l.id])}
<div class="prose">
${html}
</div>
<div class="lesson-end">
<button class="btn primary done-btn" type="button" data-done-btn>Mark as done</button>
</div>
<nav class="pager" aria-label="Lesson navigation">
${l.prev ? `<a class="prev" href="${rel}${l.prev.id}.html" data-key-prev><small>← Previous</small><span>${esc(l.prev.title)}</span></a>` : '<span></span>'}
${l.next ? `<a class="next" href="${rel}${l.next.id}.html" data-key-next><small>Next →</small><span>${esc(l.next.title)}</span></a>` : '<span></span>'}
</nav>
</article>`;
  fs.mkdirSync(path.join(OUT, l.dir), { recursive: true });
  fs.writeFileSync(path.join(OUT, `${l.id}.html`), page({ rel, title: l.title, body, activeChapter: c, activeLesson: l, bodyClass: 'is-lesson', data: { lesson: l.id } }));
  searchIndex.push({ id: l.id, t: l.title, c: `${c.label}: ${c.short}`, x: plainText(md) });
}

// Chapter pages
for (const c of chapters) {
  const rel = '../';
  const chapterAlerts = c.lessons.filter((l) => examAlerts[l.id]?.length);
  const quiz = quizzes[c.dir];
  const rows = c.lessons.map((l) => `<li data-lesson="${l.id}"><a href="${rel}${l.id}.html"><span class="tick" aria-hidden="true"></span><span class="ln">${esc(lessonNum(l))}</span><span class="lt">${esc(lessonName(l))}</span>${examAlerts[l.id]?.length ? '<span class="pill exam-pill">exam</span>' : ''}</a></li>`).join('\n');
  const body = `
<section class="chapter">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${rel}index.html">Home</a></nav>
<p class="eyebrow">${esc(c.label)} · lessons ${c.lessons[0].n}–${c.lessons[c.lessons.length - 1].n}</p>
<h1>${esc(c.short)}</h1>
<div class="chapter-progress"><div class="bar big"><span data-chapter-bar="${c.dir}"></span></div><span data-chapter-count="${c.dir}">0 / ${c.lessons.length}</span></div>
<div class="chapter-actions"><a class="btn primary" data-chapter-continue="${c.dir}" href="${rel}${c.lessons[0].id}.html">Start chapter</a></div>
<ol class="lesson-list">${rows}</ol>
<div class="extras">
<section class="extra-card">
<h2>🎯 Exam alerts</h2>
${chapterAlerts.length ? `<ul>${chapterAlerts.map((l) => `<li><a href="${rel}${l.id}.html">${esc(l.title)}</a> — ${examAlerts[l.id].map((a) => esc(a.exam || 'Exam')).join(', ')}</li>`).join('')}</ul>` : '<p class="muted">No exam questions mapped to this chapter yet. Once your old exams are added, the lessons they test are flagged here and at the top of each lesson.</p>'}
</section>
<section class="extra-card">
<h2>🎮 Chapter quiz</h2>
${quiz ? `<p><a class="btn" href="${esc(quiz.url)}">${esc(quiz.title || 'Play the chapter quiz')}</a></p>` : fs.existsSync(path.join(ROOT, 'quizzes', `${c.dir}.json`)) ? `<p>⚔️ <strong>Boss battle ready.</strong> Open <strong>C++ Boss Battle</strong> on your PC (Super + Space) to fight this chapter's boss with ${readJSON(path.join(ROOT, 'quizzes', `${c.dir}.json`), { questions: [] }).questions.length} questions.</p>` : '<p class="muted">Coming soon: a boss battle for this chapter in the C++ Boss Battle app.</p>'}
</section>
</div>
<nav class="pager" aria-label="Chapter navigation">
${c.prev ? `<a class="prev" href="${rel}${c.prev.dir}/index.html" data-key-prev><small>← Previous chapter</small><span>${esc(c.prev.title)}</span></a>` : '<span></span>'}
${c.next ? `<a class="next" href="${rel}${c.next.dir}/index.html" data-key-next><small>Next chapter →</small><span>${esc(c.next.title)}</span></a>` : '<span></span>'}
</nav>
</section>`;
  fs.mkdirSync(path.join(OUT, c.dir), { recursive: true });
  fs.writeFileSync(path.join(OUT, c.dir, 'index.html'), page({ rel, title: c.title, body, activeChapter: c, bodyClass: 'is-chapter', data: { chapter: c.dir } }));
}

// Home page
{
  const rel = '';
  const card = (c) => `<a class="ch-card" href="${c.dir}/index.html" data-chapter-card="${c.dir}">
<span class="ch-card-label">${esc(c.label)}</span>
<span class="ch-card-title">${esc(c.short)}</span>
<span class="ch-card-foot"><span class="bar"><span data-chapter-bar="${c.dir}"></span></span><span class="ch-card-count" data-chapter-count="${c.dir}">0 / ${c.lessons.length}</span></span>
</a>`;
  const cards = chapters.map(card).join('\n');
  const tierHtml = tiers.map((t) => {
    const cs = chapters.filter((c) => t.chapters.includes(c.dir));
    return `<section class="tier"><h3><span class="tier-dot" style="--c:${esc(t.color)}"></span>${esc(t.name)}</h3><div class="ch-grid">${cs.map(card).join('\n')}</div></section>`;
  }).join('\n');
  const body = `
<section class="home">
<div class="hero">
<div>
<p class="eyebrow">Your C++ course</p>
<h1>Learn C++, one lesson at a time</h1>
<p class="lead">${lessons.length} short lessons across ${chapters.length} chapters, condensed from LearnCPP.com with code examples and exercises.</p>
<div class="hero-actions"><a class="btn primary" data-continue href="${lessons[0].id}.html">Start with lesson 0.1</a><a class="btn" href="plan.html">15-day plan</a></div>
</div>
<div class="ring-wrap"><svg class="ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="ring-bg"/><circle cx="60" cy="60" r="52" class="ring-fg" data-ring/></svg><div class="ring-text"><strong data-overall-pct>0%</strong><span><span data-overall-count>0</span> / ${lessons.length}</span></div></div>
</div>
<section class="today" data-today hidden></section>
<h2 class="section-title">Chapters</h2>
${tierHtml || `<div class="ch-grid">${cards}</div>`}
<section class="sync-card" id="sync">
<h2 class="section-title">Sync across devices</h2>
<div data-sync><p class="muted">Loading…</p></div>
</section>
<section class="data-tools">
<h2 class="section-title">Backup</h2>
<p class="muted">Progress is saved in this browser. You can also export it to a file as a backup, and import it on another device. Importing merges with the progress already here.</p>
<div class="tool-row"><button class="btn" type="button" data-export>Export progress</button><label class="btn"><input type="file" accept="application/json" data-import hidden>Import progress</label><button class="btn danger" type="button" data-reset>Reset all</button></div>
</section>
</section>`;
  fs.writeFileSync(path.join(OUT, 'index.html'), page({ rel, title: SITE_TITLE, body, bodyClass: 'is-home' }));
}

// Plan page
{
  const rel = '';
  const body = `
<section class="plan">
<p class="eyebrow">Schedule</p>
<h1>15-day plan</h1>
<p class="lead">About ${Math.round(lessons.length / Math.max(plan.days.length, 1))} lessons a day. Pick your start date; the plan follows your real progress.</p>
<div class="plan-controls"><label>Start date <input type="date" data-plan-start></label><span class="plan-status" data-plan-status></span></div>
<ol class="plan-days" data-plan-days></ol>
</section>`;
  fs.writeFileSync(path.join(OUT, 'plan.html'), page({ rel, title: '15-day plan', body, bodyClass: 'is-plan' }));
}

// Data for the browser
const course = {
  total: lessons.length,
  chapters: chapters.map((c) => ({ dir: c.dir, label: c.label, short: c.short, lessons: c.lessons.map((l) => l.id) })),
  lessons: Object.fromEntries(lessons.map((l) => [l.id, { n: l.n, t: l.title, num: lessonNum(l), name: lessonName(l), ch: l.chapter.dir }])),
  order: lessons.map((l) => l.id),
  plan: plan.days,
  baseline,
  // Bump to wipe saved progress in every browser (and, through the sync merge, in the gist).
  epoch: 2,
  exam: Object.keys(examAlerts),
};
fs.writeFileSync(path.join(OUT, 'assets', 'course.js'), `window.COURSE=${JSON.stringify(course)};\n`);
fs.writeFileSync(path.join(OUT, 'assets', 'search.json'), JSON.stringify(searchIndex));
fs.writeFileSync(path.join(OUT, '404.html'), page({ rel: '/learncpp-study-guide/', title: 'Not found', body: '<section class="chapter"><h1>Page not found</h1><p><a class="btn primary" href="/learncpp-study-guide/index.html">Go to the start page</a></p></section>' }));

console.log(`Built ${lessons.length} lessons in ${chapters.length} chapters → ${path.relative(process.cwd(), OUT) || OUT}`);
