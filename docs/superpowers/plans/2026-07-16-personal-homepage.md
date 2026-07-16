# Personal Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished, responsive English academic homepage for Xiaokun Sun that deploys directly from the root of the `sunxk2020.github.io` repository.

**Architecture:** A dependency-free static site uses semantic HTML as its shell, CSS for the Editorial Researcher visual system, and two native ES modules for structured content and DOM rendering. Content lives in one data file so future publications and internships can be added without restructuring the page.

**Tech Stack:** HTML5, CSS3, native JavaScript ES modules, Node.js built-in test runner, Python static HTTP server, GitHub Pages

## Global Constraints

- Site language is English.
- The initial release has no portrait, public email, CV, blog, awards, analytics, or custom domain.
- The visual direction is Editorial Researcher: warm ivory, charcoal, muted brick red, serif display type, sans-serif body type.
- The production site has no framework, package manager, remote database, analytics, or build step.
- Missing links and empty optional sections must not render.
- The site must run from the GitHub Pages repository root and a local static HTTP server.
- External links use HTTPS, open in a new tab, and include `rel="noreferrer noopener"`.
- Motion respects `prefers-reduced-motion`.

## File Map

- `index.html` — semantic document shell, navigation, hero, section mounting points, metadata.
- `assets/css/style.css` — design tokens, typography, layout, interactions, responsive behavior, reduced motion.
- `assets/js/data.js` — all user-editable profile, news, publication, experience, education, and social data.
- `assets/js/main.js` — safe URL filtering, DOM rendering, empty-section handling, mobile navigation, footer year.
- `assets/images/paper-framerepeat.svg` — abstract local thumbnail for FrameRepeat.
- `assets/images/paper-mvp.svg` — abstract local thumbnail for MVP.
- `assets/images/paper-fallback.svg` — fallback for future publications without artwork.
- `package.json` — dependency-free ES module metadata for Node's built-in test runner.
- `404.html` — branded recovery page.
- `tests/site.test.mjs` — data, static contract, URL filtering, and visibility tests using Node's built-in runner.
- `README.md` — editing, preview, GitHub upload, and Pages deployment instructions.

---

### Task 1: Structured Profile and Publication Data

**Files:**
- Create: `package.json`
- Create: `assets/js/data.js`
- Create: `tests/site.test.mjs`

**Interfaces:**
- Produces: named export `siteData: { profile, links, news, publications, experience, education }`.
- `publications[].resources` is an object whose supported keys are `paper`, `code`, `project`, and `dataset`.
- `experience`, `news`, and `education` are arrays and may be empty.

- [ ] **Step 1: Write the failing data-contract tests**

```js
// tests/site.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { siteData } from "../assets/js/data.js";

test("profile contains the confirmed identity and primary links", () => {
  assert.equal(siteData.profile.name, "Xiaokun Sun");
  assert.equal(siteData.profile.nativeName, "孙晓琨");
  assert.match(siteData.profile.role, /Master Student/);
  assert.match(siteData.profile.affiliation, /University of Science and Technology of China/);
  assert.equal(siteData.links.github, "https://github.com/sunxk2020");
  assert.match(siteData.links.scholar, /KYOnjMoAAAAJ/);
});

test("initial publications contain verified arXiv records", () => {
  assert.equal(siteData.publications.length, 2);
  assert.deepEqual(
    siteData.publications.map(({ year }) => year),
    [2026, 2026],
  );
  for (const publication of siteData.publications) {
    assert.ok(publication.title);
    assert.ok(publication.authors.includes("Xiaokun Sun"));
    assert.match(publication.resources.paper, /^https:\/\/arxiv\.org\/abs\//);
  }
});

test("experience starts empty so its optional section can hide", () => {
  assert.deepEqual(siteData.experience, []);
});

test("design specification remains present", async () => {
  const spec = await readFile(
    new URL("../docs/superpowers/specs/2026-07-16-personal-homepage-design.md", import.meta.url),
    "utf8",
  );
  assert.match(spec, /Editorial Researcher/);
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test tests/site.test.mjs`

Expected: FAIL with `ERR_MODULE_NOT_FOUND` for `assets/js/data.js`.

- [ ] **Step 3: Add ES module metadata and the confirmed site data**

```json
{
  "name": "sunxk2020-homepage",
  "private": true,
  "type": "module"
}
```

```js
// assets/js/data.js
export const siteData = Object.freeze({
  profile: {
    name: "Xiaokun Sun",
    nativeName: "孙晓琨",
    role: "Master Student",
    affiliation: "University of Science and Technology of China",
    affiliationShort: "USTC",
    advisor: "Prof. Linli Xu",
    statement: "I study how multimodal models perceive, understand, and reason over time.",
    bio: "I am a Master Student at the University of Science and Technology of China, advised by Prof. Linli Xu. My research focuses on building perceptive and reliable multimodal models for video understanding and reasoning.",
    interests: ["Video-LLMs", "Multimodal Reasoning", "Video Understanding", "Visual Perception"],
  },
  links: {
    github: "https://github.com/sunxk2020",
    scholar: "https://scholar.google.com/citations?user=KYOnjMoAAAAJ&hl=en",
  },
  news: [
    { date: "2026-03", text: "Released FrameRepeat, a lightweight framework for mitigating visual forgetting in video reasoning.", url: "https://arxiv.org/abs/2603.16256" },
    { date: "2026-01", text: "Released MVP, a self-supervised masked video prediction objective for Video-LLMs.", url: "https://arxiv.org/abs/2601.03781" },
  ],
  publications: [
    {
      title: "When Thinking Hurts: Mitigating Visual Forgetting in Video Reasoning via Frame Repetition",
      authors: ["Xiaokun Sun", "Yubo Wang", "Haoyu Cao", "Linli Xu"],
      venue: "arXiv",
      year: 2026,
      summary: "FrameRepeat automatically identifies and reinforces important frames to reduce visual forgetting during long-form video reasoning.",
      image: "assets/images/paper-framerepeat.svg",
      imageAlt: "Abstract frame sequence illustrating reinforced visual evidence",
      resources: { paper: "https://arxiv.org/abs/2603.16256" },
    },
    {
      title: "MVP: Enhancing Video Large Language Models via Self-supervised Masked Video Prediction",
      authors: ["Xiaokun Sun", "Zezhong Wu", "Zewen Ding", "Linli Xu"],
      venue: "arXiv",
      year: 2026,
      summary: "MVP improves temporal and causal understanding by training Video-LLMs to recover masked continuous video segments.",
      image: "assets/images/paper-mvp.svg",
      imageAlt: "Abstract timeline with a masked segment reconstructed from neighboring frames",
      resources: { paper: "https://arxiv.org/abs/2601.03781" },
    },
  ],
  experience: [],
  education: [
    { degree: "Master Student", institution: "University of Science and Technology of China", location: "China" },
  ],
});
```

- [ ] **Step 4: Run the data tests**

Run: `node --test tests/site.test.mjs`

Expected: 4 tests pass.

- [ ] **Step 5: Commit the data layer**

```bash
git add package.json assets/js/data.js tests/site.test.mjs
git commit -m "feat: add structured homepage content"
```

---

### Task 2: Semantic Shell and Editorial Visual System

**Files:**
- Create: `index.html`
- Create: `assets/css/style.css`
- Create: `assets/images/paper-framerepeat.svg`
- Create: `assets/images/paper-mvp.svg`
- Create: `assets/images/paper-fallback.svg`
- Modify: `tests/site.test.mjs`

**Interfaces:**
- Consumes: `assets/js/main.js` as a deferred ES module.
- Produces mount points `#news-list`, `#publications-list`, `#experience-list`, and `#education-list`.
- Optional sections declare `data-optional-section="news|experience|education"`; matching navigation links declare `data-optional-link`.

- [ ] **Step 1: Add failing static-document tests**

Append to `tests/site.test.mjs`:

```js
test("index exposes semantic sections and metadata", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /<title>Xiaokun Sun \| Video &amp; Multimodal Research<\/title>/);
  assert.match(html, /id="about"/);
  assert.match(html, /id="news"/);
  assert.match(html, /id="publications"/);
  assert.match(html, /id="experience"/);
  assert.match(html, /id="education"/);
  assert.match(html, /type="module" src="assets\/js\/main\.js"/);
});

test("stylesheet includes responsive, focus, and reduced-motion rules", async () => {
  const css = await readFile(new URL("../assets/css/style.css", import.meta.url), "utf8");
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /@media \(max-width: 720px\)/);
});
```

- [ ] **Step 2: Run the static tests to verify they fail**

Run: `node --test tests/site.test.mjs`

Expected: the two new tests fail with `ENOENT` for `index.html` and `assets/css/style.css`.

- [ ] **Step 3: Create the semantic HTML shell**

Create `index.html` with:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Xiaokun Sun is a Master Student at USTC researching Video-LLMs, multimodal reasoning, and video understanding.">
  <meta name="theme-color" content="#f3efe5">
  <title>Xiaokun Sun | Video &amp; Multimodal Research</title>
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header class="site-header">
    <nav class="site-nav wrap" aria-label="Primary navigation">
      <a class="wordmark" href="#top" aria-label="Xiaokun Sun home">XS <span>/ Research</span></a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-links"><span></span><span></span><span class="sr-only">Toggle navigation</span></button>
      <div class="nav-links" id="nav-links">
        <a href="#about">About</a><a data-optional-link="news" href="#news">News</a><a href="#publications">Publications</a><a data-optional-link="experience" href="#experience">Experience</a><a data-optional-link="education" href="#education">Education</a><a id="nav-github" href="#">GitHub ↗</a>
      </div>
    </nav>
  </header>
  <main id="main-content">
    <section class="hero wrap" id="top" aria-labelledby="hero-title">
      <p class="eyebrow">Multimodal systems / Video reasoning</p>
      <h1 id="hero-title"><span id="profile-name">Xiaokun Sun</span> <small id="profile-native-name">孙晓琨</small></h1>
      <p class="hero-statement" id="profile-statement"></p>
      <p class="hero-meta" id="profile-meta"></p>
      <div class="interest-list" id="profile-interests" aria-label="Research interests"></div>
      <div class="hero-links" id="profile-links"></div>
    </section>
    <section class="section wrap" id="about"><p class="section-kicker">01 / About</p><h2>Researching how machines understand time.</h2><p class="about-copy" id="profile-bio"></p></section>
    <section class="section wrap" id="news" data-optional-section="news"><p class="section-kicker">02 / News</p><h2>Recent notes</h2><div id="news-list"><noscript>Enable JavaScript to view recent news.</noscript></div></section>
    <section class="section wrap" id="publications"><p class="section-kicker">03 / Selected work</p><h2>Publications</h2><div id="publications-list"><noscript>Enable JavaScript to view publications.</noscript></div></section>
    <section class="section wrap" id="experience" data-optional-section="experience"><p class="section-kicker">04 / Experience</p><h2>Research experience</h2><div id="experience-list"></div></section>
    <section class="section wrap" id="education" data-optional-section="education"><p class="section-kicker">05 / Education</p><h2>Education</h2><div id="education-list"></div></section>
  </main>
  <footer class="site-footer"><div class="wrap"><p>© <span id="copyright-year"></span> Xiaokun Sun</p><div id="footer-links"></div></div></footer>
  <script type="module" src="assets/js/main.js"></script>
</body>
</html>
```

- [ ] **Step 4: Implement the complete editorial stylesheet and local SVG artwork**

Create `assets/css/style.css`:

```css
:root { --paper:#f3efe5; --paper-deep:#e7dfd0; --ink:#20201e; --muted:#6f6b63; --accent:#b34f32; --line:#d7d0c2; --white:#fffdf8; --serif:Georgia,"Times New Roman",serif; --sans:Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; }
* { box-sizing:border-box; }
html { scroll-behavior:smooth; scroll-padding-top:88px; }
body { margin:0; color:var(--ink); background:var(--paper); font-family:var(--sans); font-size:16px; line-height:1.7; }
a { color:inherit; text-decoration-thickness:1px; text-underline-offset:.22em; }
a:hover { color:var(--accent); }
button { font:inherit; }
img { display:block; max-width:100%; }
[hidden] { display:none !important; }
.wrap { width:min(1120px,calc(100% - 48px)); margin-inline:auto; }
.sr-only { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }
.skip-link { position:fixed; z-index:100; left:18px; top:12px; padding:8px 14px; background:var(--ink); color:var(--white); transform:translateY(-150%); }
.skip-link:focus { transform:translateY(0); }
:focus-visible { outline:3px solid var(--accent); outline-offset:4px; }
.site-header { position:sticky; z-index:20; top:0; border-bottom:1px solid color-mix(in srgb,var(--line) 75%,transparent); background:color-mix(in srgb,var(--paper) 92%,transparent); backdrop-filter:blur(14px); }
.site-nav { min-height:72px; display:flex; align-items:center; justify-content:space-between; gap:28px; }
.wordmark { font-weight:750; letter-spacing:.08em; text-decoration:none; }
.wordmark span { color:var(--accent); font-weight:500; }
.nav-links { display:flex; align-items:center; gap:26px; font-size:.8rem; letter-spacing:.045em; text-transform:uppercase; }
.nav-links a { text-decoration:none; }
.nav-toggle { display:none; width:42px; height:42px; border:1px solid var(--line); background:transparent; }
.nav-toggle span:not(.sr-only) { display:block; width:18px; height:1px; margin:5px auto; background:var(--ink); }
.hero { min-height:calc(100vh - 72px); padding-block:clamp(92px,14vw,180px) 96px; }
.eyebrow,.section-kicker,.publication-meta { margin:0 0 20px; color:var(--accent); font-size:.74rem; font-weight:720; letter-spacing:.16em; text-transform:uppercase; }
h1,h2,h3,p { margin-top:0; }
h1,h2,h3 { font-family:var(--serif); font-weight:400; line-height:1.06; }
h1 { max-width:940px; margin-bottom:30px; font-size:clamp(3.2rem,9vw,8.4rem); letter-spacing:-.055em; }
h1 small { display:block; margin-top:10px; color:var(--accent); font-family:var(--sans); font-size:.2em; font-weight:540; letter-spacing:.08em; }
.hero-statement { max-width:850px; margin-bottom:30px; font-family:var(--serif); font-size:clamp(1.7rem,4.3vw,3.9rem); line-height:1.12; }
.hero-meta,.about-copy { max-width:760px; color:var(--muted); font-size:1.05rem; }
.interest-list,.hero-links,.resource-links,#footer-links { display:flex; flex-wrap:wrap; gap:10px 16px; }
.interest-list { margin:28px 0; }
.interest-list span { padding:6px 12px; border:1px solid var(--line); border-radius:999px; color:var(--muted); font-size:.78rem; }
.text-link,.button-link { color:var(--ink); font-size:.8rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase; }
.button-link { display:inline-block; padding:10px 16px; border:1px solid var(--ink); text-decoration:none; }
.section { padding-block:100px; border-top:1px solid var(--line); }
.section h2 { max-width:800px; margin-bottom:54px; font-size:clamp(2.5rem,6vw,5.6rem); letter-spacing:-.04em; }
.about-copy { font-family:var(--serif); font-size:clamp(1.3rem,2.6vw,2.15rem); line-height:1.45; }
.news-item,.timeline-item { display:grid; grid-template-columns:130px 1fr auto; gap:24px; align-items:start; padding:22px 0; border-top:1px solid var(--line); }
.news-item time,.timeline-item p { color:var(--muted); }
.news-item p { margin:0; }
.publication { display:grid; grid-template-columns:minmax(230px,36%) 1fr; gap:clamp(26px,5vw,72px); padding-block:52px; border-top:1px solid var(--line); }
.publication-image { width:100%; aspect-ratio:18/11; object-fit:cover; background:var(--paper-deep); }
.publication h3 { margin-bottom:14px; font-size:clamp(1.65rem,3.3vw,3rem); }
.publication-authors,.publication p { color:var(--muted); }
.publication-authors strong { color:var(--ink); }
.timeline-item { grid-template-columns:minmax(180px,1fr) 2fr; }
.timeline-item h3 { margin:0; font-size:1.35rem; }
.site-footer { padding-block:42px; border-top:1px solid var(--line); }
.site-footer .wrap { display:flex; justify-content:space-between; gap:24px; color:var(--muted); font-size:.82rem; }
.site-footer p { margin:0; }
@media (max-width:720px) {
  .wrap { width:min(100% - 30px,1120px); }
  .nav-toggle { display:block; }
  .nav-links { position:absolute; inset:72px 0 auto; display:none; padding:20px 15px 28px; flex-direction:column; align-items:flex-start; background:var(--paper); border-bottom:1px solid var(--line); }
  .nav-links.is-open { display:flex; }
  .hero { min-height:auto; padding-block:84px; }
  h1 { font-size:clamp(3.15rem,19vw,5.8rem); }
  .section { padding-block:72px; }
  .section h2 { margin-bottom:40px; }
  .publication { grid-template-columns:1fr; padding-block:38px; }
  .news-item,.timeline-item { grid-template-columns:1fr; gap:8px; }
  .site-footer .wrap { flex-direction:column; }
}
@media (prefers-reduced-motion:reduce) { html { scroll-behavior:auto; } *,*::before,*::after { scroll-behavior:auto !important; transition:none !important; animation:none !important; } }
```

Create `assets/images/paper-framerepeat.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 440" role="img"><title>FrameRepeat visual evidence sequence</title><rect width="720" height="440" fill="#e8dfd0"/><path d="M65 95h590v250H65z" fill="none" stroke="#20201e" stroke-width="2"/><g fill="#b34f32"><rect x="105" y="150" width="104" height="140"/><rect x="516" y="150" width="104" height="140"/></g><g fill="#70918b"><rect x="242" y="150" width="104" height="140"/><rect x="379" y="150" width="104" height="140"/></g><path d="M157 316c110 54 296 54 411 0" fill="none" stroke="#20201e" stroke-width="3" stroke-dasharray="8 9"/></svg>
```

Create `assets/images/paper-mvp.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 440" role="img"><title>Masked video prediction timeline</title><rect width="720" height="440" fill="#e8dfd0"/><path d="M70 220h580" stroke="#20201e" stroke-width="3"/><g fill="#70918b"><circle cx="110" cy="220" r="42"/><circle cx="230" cy="220" r="42"/><circle cx="490" cy="220" r="42"/><circle cx="610" cy="220" r="42"/></g><rect x="315" y="155" width="90" height="130" fill="#b34f32"/><path d="M338 185l44 70m0-70l-44 70" stroke="#f3efe5" stroke-width="8"/></svg>
```

Create `assets/images/paper-fallback.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 440" role="img"><title>Abstract research illustration</title><rect width="720" height="440" fill="#e8dfd0"/><circle cx="360" cy="220" r="132" fill="none" stroke="#20201e" stroke-width="2"/><path d="M160 300L300 120l105 210 155-190" fill="none" stroke="#b34f32" stroke-width="18"/><circle cx="300" cy="120" r="18" fill="#70918b"/><circle cx="405" cy="330" r="18" fill="#70918b"/></svg>
```

- [ ] **Step 5: Run the static tests**

Run: `node --test tests/site.test.mjs`

Expected: 6 tests pass.

- [ ] **Step 6: Commit the page shell and visual system**

```bash
git add index.html assets/css/style.css assets/images tests/site.test.mjs
git commit -m "feat: add editorial homepage layout"
```

---

### Task 3: Safe Rendering and Optional Sections

**Files:**
- Create: `assets/js/main.js`
- Modify: `tests/site.test.mjs`

**Interfaces:**
- Consumes: `siteData` from `./data.js` and the mount-point IDs defined in `index.html`.
- Produces: `isSafeExternalUrl(value): boolean`, `visibleSections(data): { news, experience, education }`, and browser initialization through `renderSite(document, siteData)`.
- DOM text is assigned with `textContent`; user-editable data is never interpolated into `innerHTML`.

- [ ] **Step 1: Add failing rendering-helper tests**

Append to `tests/site.test.mjs`:

```js
import { isSafeExternalUrl, visibleSections } from "../assets/js/main.js";

test("external URL filtering accepts HTTPS and rejects unsafe schemes", () => {
  assert.equal(isSafeExternalUrl("https://arxiv.org/abs/2603.16256"), true);
  assert.equal(isSafeExternalUrl("http://example.com"), false);
  assert.equal(isSafeExternalUrl("javascript:alert(1)"), false);
  assert.equal(isSafeExternalUrl(""), false);
});

test("optional visibility follows collection contents", () => {
  assert.deepEqual(visibleSections(siteData), { news: true, experience: false, education: true });
  assert.deepEqual(visibleSections({ news: [], experience: [{}], education: [] }), { news: false, experience: true, education: false });
});
```

- [ ] **Step 2: Run the helper tests to verify they fail**

Run: `node --test tests/site.test.mjs`

Expected: FAIL with `ERR_MODULE_NOT_FOUND` for `assets/js/main.js`.

- [ ] **Step 3: Implement URL filtering, render helpers, and site initialization**

Create `assets/js/main.js` with these public helpers and guarded browser startup:

```js
import { siteData } from "./data.js";

export function isSafeExternalUrl(value) {
  if (typeof value !== "string" || value.length === 0) return false;
  try { return new URL(value).protocol === "https:"; } catch { return false; }
}

export function visibleSections(data) {
  return {
    news: Array.isArray(data.news) && data.news.length > 0,
    experience: Array.isArray(data.experience) && data.experience.length > 0,
    education: Array.isArray(data.education) && data.education.length > 0,
  };
}

function externalLink(doc, label, url, className = "text-link") {
  if (!isSafeExternalUrl(url)) return null;
  const link = doc.createElement("a");
  link.className = className;
  link.href = url;
  link.target = "_blank";
  link.rel = "noreferrer noopener";
  link.textContent = `${label} ↗`;
  return link;
}

function setText(doc, id, text) {
  const element = doc.getElementById(id);
  if (element) element.textContent = text;
}

function renderCollection(doc, containerId, items, buildItem) {
  const container = doc.getElementById(containerId);
  if (!container) return;
  container.replaceChildren(...items.map((item) => buildItem(doc, item)));
}

function renderPublication(doc, publication) {
  const article = doc.createElement("article");
  article.className = "publication";
  const image = doc.createElement("img");
  image.className = "publication-image";
  image.src = publication.image || "assets/images/paper-fallback.svg";
  image.alt = publication.imageAlt || "Abstract research illustration";
  image.loading = "lazy";
  image.addEventListener("error", () => { image.src = "assets/images/paper-fallback.svg"; }, { once: true });
  const copy = doc.createElement("div");
  const meta = doc.createElement("p"); meta.className = "publication-meta"; meta.textContent = `${publication.venue} / ${publication.year}`;
  const title = doc.createElement("h3"); title.textContent = publication.title;
  const authors = doc.createElement("p"); authors.className = "publication-authors";
  publication.authors.forEach((author, index) => {
    const name = doc.createElement(author === siteData.profile.name ? "strong" : "span");
    name.textContent = author;
    authors.append(name, doc.createTextNode(index < publication.authors.length - 1 ? ", " : ""));
  });
  const summary = doc.createElement("p"); summary.textContent = publication.summary;
  const resources = doc.createElement("div"); resources.className = "resource-links";
  for (const [key, url] of Object.entries(publication.resources || {})) {
    const link = externalLink(doc, key[0].toUpperCase() + key.slice(1), url);
    if (link) resources.append(link);
  }
  copy.append(meta, title, authors, summary, resources);
  article.append(image, copy);
  return article;
}

export function renderSite(doc, data) {
  setText(doc, "profile-name", data.profile.name);
  setText(doc, "profile-native-name", data.profile.nativeName);
  setText(doc, "profile-statement", data.profile.statement);
  setText(doc, "profile-meta", `${data.profile.role} at ${data.profile.affiliationShort}, advised by ${data.profile.advisor}.`);
  setText(doc, "profile-bio", data.profile.bio);
  setText(doc, "copyright-year", new Date().getFullYear());

  const interests = doc.getElementById("profile-interests");
  if (interests) interests.replaceChildren(...data.profile.interests.map((interest) => { const span = doc.createElement("span"); span.textContent = interest; return span; }));

  for (const id of ["profile-links", "footer-links"]) {
    const container = doc.getElementById(id);
    if (container) container.replaceChildren(...[externalLink(doc, "Google Scholar", data.links.scholar), externalLink(doc, "GitHub", data.links.github)].filter(Boolean));
  }
  const navGithub = doc.getElementById("nav-github");
  if (navGithub && isSafeExternalUrl(data.links.github)) { navGithub.href = data.links.github; navGithub.target = "_blank"; navGithub.rel = "noreferrer noopener"; }

  renderCollection(doc, "news-list", data.news, (currentDoc, item) => { const row = currentDoc.createElement("article"); row.className = "news-item"; const time = currentDoc.createElement("time"); time.dateTime = item.date; time.textContent = item.date; const text = currentDoc.createElement("p"); text.textContent = item.text; const link = externalLink(currentDoc, "Read", item.url); row.append(time, text); if (link) row.append(link); return row; });
  renderCollection(doc, "publications-list", data.publications, renderPublication);
  renderCollection(doc, "experience-list", data.experience, (currentDoc, item) => { const row = currentDoc.createElement("article"); row.className = "timeline-item"; const title = currentDoc.createElement("h3"); title.textContent = item.role; const meta = currentDoc.createElement("p"); meta.textContent = [item.organization, item.location, item.dates].filter(Boolean).join(" · "); const copy = currentDoc.createElement("p"); copy.textContent = item.description || ""; row.append(title, meta, copy); return row; });
  renderCollection(doc, "education-list", data.education, (currentDoc, item) => { const row = currentDoc.createElement("article"); row.className = "timeline-item"; const title = currentDoc.createElement("h3"); title.textContent = item.degree; const meta = currentDoc.createElement("p"); meta.textContent = [item.institution, item.location, item.dates].filter(Boolean).join(" · "); row.append(title, meta); return row; });

  const visibility = visibleSections(data);
  for (const [name, visible] of Object.entries(visibility)) {
    const section = doc.querySelector(`[data-optional-section="${name}"]`);
    const link = doc.querySelector(`[data-optional-link="${name}"]`);
    if (section) section.hidden = !visible;
    if (link) link.hidden = !visible;
  }
}

if (typeof document !== "undefined") {
  renderSite(document, siteData);
  const toggle = document.querySelector(".nav-toggle");
  const links = document.getElementById("nav-links");
  toggle?.addEventListener("click", () => { const open = toggle.getAttribute("aria-expanded") === "true"; toggle.setAttribute("aria-expanded", String(!open)); links?.classList.toggle("is-open", !open); });
  links?.addEventListener("click", (event) => { if (event.target.closest("a")) { toggle?.setAttribute("aria-expanded", "false"); links.classList.remove("is-open"); } });
}
```

- [ ] **Step 4: Run all unit and contract tests**

Run: `node --test tests/site.test.mjs`

Expected: 8 tests pass.

- [ ] **Step 5: Commit the rendering behavior**

```bash
git add assets/js/main.js tests/site.test.mjs
git commit -m "feat: render homepage content safely"
```

---

### Task 4: Recovery Page, Documentation, and Deployment Verification

**Files:**
- Create: `404.html`
- Create: `README.md`
- Modify: `tests/site.test.mjs`

**Interfaces:**
- `404.html` links to `/` so it works at the user-site root.
- `README.md` is the handoff interface for editing `data.js`, local preview, and GitHub Pages publication.

- [ ] **Step 1: Add failing deployment-contract tests**

Append to `tests/site.test.mjs`:

```js
test("404 page returns visitors to the site root", async () => {
  const html = await readFile(new URL("../404.html", import.meta.url), "utf8");
  assert.match(html, /href="\/"/);
  assert.match(html, /Page not found/);
});

test("README documents preview and GitHub Pages publication", async () => {
  const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
  assert.match(readme, /python3 -m http\.server 8000/);
  assert.match(readme, /sunxk2020\.github\.io/);
  assert.match(readme, /Settings.*Pages/s);
});
```

- [ ] **Step 2: Run the deployment tests to verify they fail**

Run: `node --test tests/site.test.mjs`

Expected: the two new tests fail with `ENOENT` for `404.html` and `README.md`.

- [ ] **Step 3: Create the branded 404 page**

Create `404.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f3efe5">
  <title>Page not found | Xiaokun Sun</title>
  <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>
  <main class="hero wrap">
    <p class="eyebrow">404 / Lost frame</p>
    <h1>Page not found.</h1>
    <p class="hero-meta">The requested page is unavailable or may have moved.</p>
    <a class="button-link" href="/">Return home</a>
  </main>
</body>
</html>
```

- [ ] **Step 4: Write exact editing and deployment instructions**

Create `README.md` with:

````markdown
# Xiaokun Sun — Personal Homepage

Dependency-free academic homepage for GitHub Pages.

## Preview locally

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>.

## Update content

Edit `assets/js/data.js`. Add publication artwork to `assets/images/`; use `assets/images/paper-fallback.svg` when no custom image is available. Empty `experience`, `news`, or `education` arrays automatically hide their sections.

## Publish with GitHub Pages

1. Create a public GitHub repository named `sunxk2020.github.io` under the `sunxk2020` account.
2. Push this repository's `main` branch to GitHub.
3. Visit **Settings → Pages**. If publishing is not automatic, choose **Deploy from a branch**, then select `main` and `/ (root)`.
4. Open <https://sunxk2020.github.io/> after GitHub finishes the deployment.

## Verify

```bash
node --test tests/site.test.mjs
```
````

- [ ] **Step 5: Run automated verification**

Run: `node --test tests/site.test.mjs`

Expected: 10 tests pass.

Run: `git diff --check`

Expected: no output and exit code 0.

- [ ] **Step 6: Run a local HTTP smoke test**

Terminal A: `python3 -m http.server 8000`

Terminal B: `curl -I http://127.0.0.1:8000/ && curl -I http://127.0.0.1:8000/assets/js/data.js && curl -I http://127.0.0.1:8000/assets/images/paper-fallback.svg`

Expected: each response starts with `HTTP/1.0 200 OK`.

- [ ] **Step 7: Inspect responsive behavior in a browser**

At widths 390, 768, and 1440 pixels, confirm that the hero remains readable, publication layouts do not overflow, the mobile menu exposes all visible navigation links, Experience is absent, focus outlines are visible, and disabling motion removes transitions.

- [ ] **Step 8: Commit the deployment-ready site**

```bash
git add 404.html README.md tests/site.test.mjs
git commit -m "docs: add GitHub Pages deployment guide"
```

- [ ] **Step 9: Confirm a clean repository state**

Run: `git status --short && git log --oneline -5`

Expected: no status entries; recent commits show the data, layout, rendering, documentation, and design milestones.
