# AcademicPages-Style Restyle Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current Editorial Researcher presentation with a compact AcademicPages-style masthead, profile sidebar, and academic content column while preserving the existing content and deployment architecture.

**Architecture:** Keep `data.js` as the content source and keep `main.js` responsible for safe DOM rendering. Restructure `index.html` around a masthead plus responsive two-column grid, replace the stylesheet, and make small renderer changes for readable dates and timeline rails.

**Tech Stack:** HTML5, CSS3, native JavaScript ES modules, Node.js built-in test runner, GitHub Pages

## Global Constraints

- Preserve the dependency-free static architecture and direct GitHub Pages deployment.
- Use a white background, system sans-serif typography, academic blue links, compact text, and light-gray rules.
- Desktop uses a roughly 230px profile sidebar plus a 760–820px content column.
- Mobile becomes one column below 768px.
- Use an `XS` monogram instead of a portrait.
- Keep the confirmed name `Xiaokun Sun (孙霄鹍)` and all current research content.
- Keep HTTPS-only external links, safe `rel` attributes, image fallback behavior, empty-section hiding, focus styles, and reduced-motion support.
- Do not add Jekyll, external fonts, a build step, public email, CV, awards, analytics, or new social accounts.

---

### Task 1: Academic Masthead, Sidebar, and Content Shell

**Files:**
- Modify: `index.html`
- Modify: `tests/site.test.mjs`

**Interfaces:**
- Consumes the existing IDs used by `renderSite(document, siteData)`.
- Produces `.masthead`, `.page-grid`, `.profile-sidebar`, `.academic-content`, and all existing section mount points.

- [ ] **Step 1: Replace the old structure contract with failing AcademicPages structure tests**

Replace the existing `index exposes semantic sections and metadata` test with:

```js
test("index exposes an AcademicPages-style profile layout", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /<title>Xiaokun Sun \| Video &amp; Multimodal Research<\/title>/);
  assert.match(html, /class="masthead"/);
  assert.match(html, /class="page-grid wrap"/);
  assert.match(html, /class="profile-sidebar"/);
  assert.match(html, /class="profile-monogram"[^>]*>XS</);
  assert.match(html, /class="academic-content"/);
  assert.match(html, /id="about"/);
  assert.match(html, /id="news"/);
  assert.match(html, /id="research-interests"/);
  assert.match(html, /id="publications"/);
  assert.match(html, /id="experience"/);
  assert.match(html, /id="education"/);
  assert.doesNotMatch(html, /class="hero wrap"/);
  assert.match(html, /type="module" src="assets\/js\/main\.js"/);
});
```

- [ ] **Step 2: Run the tests to verify the structure contract fails**

Run: `node tests/site.test.mjs`

Expected: FAIL because `.masthead`, `.profile-sidebar`, and `.academic-content` are absent and `.hero wrap` is still present.

- [ ] **Step 3: Replace `index.html` with the AcademicPages-style shell**

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Xiaokun Sun is a Master Student at USTC researching Video-LLMs, multimodal reasoning, and video understanding.">
  <meta name="theme-color" content="#ffffff">
  <title>Xiaokun Sun | Video &amp; Multimodal Research</title>
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header class="masthead">
    <div class="masthead-inner wrap"><a class="site-title" href="/">Xiaokun Sun</a></div>
  </header>
  <main id="main-content" class="page-grid wrap">
    <aside class="profile-sidebar" aria-label="Profile">
      <div class="profile-monogram" aria-hidden="true">XS</div>
      <div class="profile-copy">
        <h1 id="profile-name">Xiaokun Sun</h1>
        <p class="native-name" id="profile-native-name">孙霄鹍</p>
        <p class="profile-bio-line" id="profile-meta"></p>
      </div>
      <div class="profile-links" id="profile-links"></div>
    </aside>
    <article class="academic-content">
      <section class="bio-block" id="about" aria-label="About"><p id="profile-bio"></p></section>
      <section class="content-section" id="news" data-optional-section="news"><header class="section-header"><h2>News</h2></header><div class="news-list" id="news-list"><noscript>Enable JavaScript to view recent news.</noscript></div></section>
      <section class="content-section" id="research-interests"><header class="section-header"><h2>Research Interests</h2></header><div class="tag-row" id="profile-interests" aria-label="Research interests"></div></section>
      <section class="content-section" id="publications"><header class="section-header"><h2>Publications</h2></header><div class="publication-list" id="publications-list"><noscript>Enable JavaScript to view publications.</noscript></div></section>
      <section class="content-section" id="experience" data-optional-section="experience"><header class="section-header"><h2>Internships</h2></header><div class="timeline" id="experience-list"></div></section>
      <section class="content-section" id="education" data-optional-section="education"><header class="section-header"><h2>Education</h2></header><div class="timeline" id="education-list"></div></section>
    </article>
  </main>
  <footer class="site-footer"><div class="wrap"><p>© <span id="copyright-year"></span> Xiaokun Sun</p><div id="footer-links"></div></div></footer>
  <script type="module" src="assets/js/main.js"></script>
</body>
</html>
```

- [ ] **Step 4: Run tests to verify the new structural contract passes**

Run: `node tests/site.test.mjs`

Expected: all 10 tests pass.

- [ ] **Step 5: Commit the structural restyle**

```bash
git add index.html tests/site.test.mjs
git commit -m "refactor: add AcademicPages profile layout"
```

---

### Task 2: Compact Academic Visual System

**Files:**
- Modify: `assets/css/style.css`
- Modify: `tests/site.test.mjs`

**Interfaces:**
- Consumes all classes introduced by Task 1 and renderer classes from `main.js`.
- Produces a 230px/1fr desktop grid and one-column layout below 768px.

- [ ] **Step 1: Replace the stylesheet contract with failing palette and layout tests**

Replace the current stylesheet test with:

```js
test("stylesheet implements the compact AcademicPages visual system", async () => {
  const css = await readFile(new URL("../assets/css/style.css", import.meta.url), "utf8");
  assert.match(css, /--accent:\s*#3949ab/);
  assert.match(css, /grid-template-columns:\s*230px minmax\(0, 1fr\)/);
  assert.match(css, /\.profile-sidebar\s*\{/);
  assert.match(css, /\.pub-thumb\s*\{/);
  assert.match(css, /\.timeline-dot\s*\{/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /@media \(max-width: 768px\)/);
  assert.doesNotMatch(css, /#b34f32/i);
  assert.doesNotMatch(css, /--paper:/);
});
```

- [ ] **Step 2: Run tests to verify the visual contract fails**

Run: `node tests/site.test.mjs`

Expected: FAIL because the current stylesheet uses the brick-red Editorial palette and lacks the AcademicPages grid classes.

- [ ] **Step 3: Replace `assets/css/style.css` with the compact visual system**

```css
:root { --ink:#1a1a1a; --body:#3f3f46; --muted:#9094a0; --accent:#3949ab; --line:#ececf0; --subtle:#fafbfc; --white:#fff; --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif; }
* { box-sizing:border-box; }
html { scroll-behavior:smooth; }
body { margin:0; color:var(--body); background:var(--white); font-family:var(--sans); font-size:16px; line-height:1.75; }
a { color:var(--accent); text-decoration:none; }
a:hover { text-decoration:underline; }
img { display:block; max-width:100%; }
[hidden] { display:none !important; }
.wrap { width:min(1100px,calc(100% - 40px)); margin-inline:auto; }
.skip-link { position:fixed; z-index:100; top:8px; left:12px; padding:.45rem .8rem; color:#fff; background:var(--ink); transform:translateY(-150%); }
.skip-link:focus { transform:translateY(0); }
:focus-visible { outline:3px solid var(--accent); outline-offset:3px; }
.masthead { border-bottom:1px solid var(--line); background:#fff; }
.masthead-inner { min-height:70px; display:flex; align-items:center; }
.site-title { color:var(--ink); font-size:1.05rem; font-weight:700; }
.site-title:hover { color:var(--accent); text-decoration:none; }
.page-grid { display:grid; grid-template-columns:230px minmax(0, 1fr); gap:64px; align-items:start; padding-block:48px 70px; }
.profile-sidebar { position:sticky; top:32px; }
.profile-monogram { width:150px; aspect-ratio:1; display:grid; place-items:center; border-radius:50%; color:#fff; background:linear-gradient(145deg,#5366c7,#283575); font-size:2.3rem; font-weight:750; letter-spacing:.05em; }
.profile-copy h1 { margin:1.2rem 0 0; color:var(--ink); font-size:1.25rem; line-height:1.3; }
.native-name { margin:.15rem 0 .45rem; color:var(--muted); font-size:.88rem; }
.profile-bio-line { margin:0 0 1rem; color:var(--body); font-size:.9rem; line-height:1.55; }
.profile-links,#footer-links { display:flex; flex-direction:column; align-items:flex-start; gap:.35rem; }
.profile-links a,#footer-links a { color:var(--body); font-size:.88rem; }
.academic-content { min-width:0; max-width:820px; }
.bio-block { padding:.15rem 0 .25rem; }
.bio-block p { margin:0; }
.content-section { margin-top:2.6rem; }
.section-header { margin:0 0 1.1rem; }
.section-header h2 { margin:0; padding-bottom:.7rem; border-bottom:1px solid var(--line); color:var(--muted); font-size:.74rem; font-weight:700; letter-spacing:.16em; text-transform:uppercase; }
.news-item { display:flex; gap:1rem; padding:.4rem 0; font-size:.92rem; }
.news-item time { min-width:82px; flex-shrink:0; color:var(--muted); font-variant-numeric:tabular-nums; }
.news-item p { margin:0; }
.tag-row { display:flex; flex-wrap:wrap; gap:.55rem; }
.tag-row span { padding:.34rem .9rem; border:1px solid var(--line); border-radius:999px; color:var(--body); background:var(--subtle); font-size:.84rem; }
.publication { display:flex; gap:1.25rem; align-items:flex-start; padding:1.4rem 0; border-top:1px solid var(--line); }
.publication:first-child { padding-top:.4rem; border-top:0; }
.pub-thumb,.publication-image { width:168px; flex-shrink:0; aspect-ratio:4/3; border:1px solid var(--line); border-radius:8px; background:var(--subtle); object-fit:cover; overflow:hidden; }
.publication-meta { margin:0 0 .25rem; color:var(--accent); font-size:.72rem; font-weight:700; letter-spacing:.05em; text-transform:uppercase; }
.publication h3 { margin:0 0 .3rem; color:var(--ink); font-size:1rem; font-weight:650; line-height:1.5; }
.publication-authors { margin:0 0 .15rem; font-size:.9rem; }
.publication-authors strong { color:var(--ink); }
.publication-summary { margin:.1rem 0 0; color:var(--muted); font-size:.86rem; font-style:italic; }
.resource-links { display:flex; flex-wrap:wrap; gap:1rem; margin-top:.55rem; }
.resource-links a { font-size:.84rem; font-weight:600; }
.timeline-item { display:flex; gap:1rem; padding-bottom:1.3rem; }
.timeline-rail { display:flex; flex-direction:column; align-items:center; padding-top:.5rem; }
.timeline-dot { width:8px; height:8px; flex-shrink:0; border-radius:50%; background:var(--accent); }
.timeline-line { width:1px; min-height:26px; flex:1; margin-top:6px; background:var(--line); }
.timeline-item:last-child .timeline-line { display:none; }
.timeline-body { flex:1; }
.timeline-body h3 { margin:.05rem 0; color:var(--ink); font-size:.96rem; }
.timeline-body p { margin:0; color:var(--muted); font-size:.85rem; }
.site-footer { border-top:1px solid var(--line); background:var(--subtle); }
.site-footer .wrap { display:flex; justify-content:space-between; gap:1rem; padding-block:28px; color:var(--muted); font-size:.78rem; }
.site-footer p { margin:0; }
#footer-links { flex-direction:row; gap:1rem; }
@media (max-width:768px) { .wrap { width:min(100% - 30px,1100px); } .masthead-inner { min-height:60px; } .page-grid { grid-template-columns:1fr; gap:36px; padding-block:32px 50px; } .profile-sidebar { position:static; display:grid; grid-template-columns:110px 1fr; column-gap:20px; align-items:center; } .profile-monogram { width:110px; grid-row:1/3; } .profile-copy h1 { margin:0; } .profile-links { grid-column:2; flex-direction:row; flex-wrap:wrap; gap:.45rem 1rem; } .publication { flex-direction:column; gap:.8rem; } .pub-thumb,.publication-image { width:100%; max-width:280px; } }
@media (max-width:480px) { body { font-size:15px; } .profile-sidebar { grid-template-columns:82px 1fr; } .profile-monogram { width:82px; font-size:1.55rem; } .news-item { display:grid; gap:.05rem; } }
@media (prefers-reduced-motion:reduce) { html { scroll-behavior:auto; } *,*::before,*::after { animation:none !important; transition:none !important; } }
```

- [ ] **Step 4: Run tests to verify the visual contract passes**

Run: `node tests/site.test.mjs`

Expected: all 10 tests pass.

- [ ] **Step 5: Commit the visual system**

```bash
git add assets/css/style.css tests/site.test.mjs
git commit -m "style: adopt compact AcademicPages theme"
```

---

### Task 3: Readable Dates, Publication Summary, and Timeline Rails

**Files:**
- Modify: `assets/js/main.js`
- Modify: `tests/site.test.mjs`

**Interfaces:**
- Produces `formatMonthYear(value: string): string`.
- `renderSite()` continues to consume the unchanged `siteData` shape.
- Timeline entries render `.timeline-rail`, `.timeline-dot`, `.timeline-line`, and `.timeline-body`.

- [ ] **Step 1: Add failing renderer contract tests**

Update the import from `main.js` and add tests:

```js
import { formatMonthYear, isSafeExternalUrl, visibleSections } from "../assets/js/main.js";

test("news dates use abbreviated English month and year", () => {
  assert.equal(formatMonthYear("2026-03"), "Mar 2026");
  assert.equal(formatMonthYear("2026-01"), "Jan 2026");
  assert.equal(formatMonthYear("not-a-date"), "not-a-date");
});

test("renderer includes AcademicPages publication and timeline hooks", async () => {
  const source = await readFile(new URL("../assets/js/main.js", import.meta.url), "utf8");
  assert.match(source, /M\.S\. @ \$\{data\.profile\.affiliationShort\} · Video-LLMs/);
  assert.match(source, /publication-summary/);
  assert.match(source, /timeline-rail/);
  assert.match(source, /timeline-dot/);
  assert.match(source, /timeline-line/);
  assert.match(source, /timeline-body/);
});
```

- [ ] **Step 2: Run tests to verify the renderer contract fails**

Run: `node tests/site.test.mjs`

Expected: FAIL because `formatMonthYear` is not exported and the timeline hooks do not exist.

- [ ] **Step 3: Add date formatting and AcademicPages renderer classes**

Add after `visibleSections`:

```js
export function formatMonthYear(value) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) return value;
  const date = new Date(`${value}-01T00:00:00Z`);
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }).format(date);
}
```

In `renderPublication`, set `summary.className = "publication-summary"` before assigning text.

Replace the `profile-meta` text passed to `setText` with:

```js
`M.S. @ ${data.profile.affiliationShort} · Video-LLMs`
```

In the news renderer, replace `time.textContent = item.date` with:

```js
time.textContent = formatMonthYear(item.date);
```

Replace both Experience and Education item builders with one helper:

```js
function renderTimelineItem(doc, item, titleKey, metaKeys) {
  const row = doc.createElement("article"); row.className = "timeline-item";
  const rail = doc.createElement("div"); rail.className = "timeline-rail";
  const dot = doc.createElement("span"); dot.className = "timeline-dot"; dot.setAttribute("aria-hidden", "true");
  const line = doc.createElement("span"); line.className = "timeline-line"; line.setAttribute("aria-hidden", "true");
  const body = doc.createElement("div"); body.className = "timeline-body";
  const title = doc.createElement("h3"); title.textContent = item[titleKey];
  const meta = doc.createElement("p"); meta.textContent = metaKeys.map((key) => item[key]).filter(Boolean).join(" · ");
  rail.append(dot, line); body.append(title, meta);
  if (item.description) { const description = doc.createElement("p"); description.textContent = item.description; body.append(description); }
  row.append(rail, body); return row;
}
```

Call it as:

```js
renderCollection(doc, "experience-list", data.experience, (currentDoc, item) => renderTimelineItem(currentDoc, item, "role", ["dates", "organization", "location"]));
renderCollection(doc, "education-list", data.education, (currentDoc, item) => renderTimelineItem(currentDoc, item, "degree", ["dates", "institution", "location"]));
```

- [ ] **Step 4: Run complete verification**

Run: `node tests/site.test.mjs && node --check assets/js/main.js && git diff --check`

Expected: 12 tests pass, JavaScript syntax succeeds, and `git diff --check` has no output.

- [ ] **Step 5: Run local HTTP smoke checks**

Start: `python3 -m http.server 8000`

Check: `curl -I http://127.0.0.1:8000/ && curl -I http://127.0.0.1:8000/assets/css/style.css && curl -I http://127.0.0.1:8000/assets/js/main.js`

Expected: all three resources return `HTTP/1.0 200 OK`.

- [ ] **Step 6: Commit the renderer adaptation**

```bash
git add assets/js/main.js tests/site.test.mjs
git commit -m "feat: adapt content to AcademicPages layout"
```

- [ ] **Step 7: Confirm repository state**

Run: `git status --short && git log --oneline -5`

Expected: no status entries and three restyle commits above the design and history-correction commits.
