import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { siteData } from "../assets/js/data.js";
import {
  formatMonthYear,
  isSafeExternalUrl,
  visibleSections,
} from "../assets/js/main.js";

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  return [0, 2, 4].map((offset) => Number.parseInt(value.slice(offset, offset + 2), 16));
}

function relativeLuminance(hex) {
  const channels = hexToRgb(hex).map((channel) => {
    const normalized = channel / 255;
    return normalized <= 0.04045
      ? normalized / 12.92
      : ((normalized + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(foreground, background) {
  const lighter = Math.max(relativeLuminance(foreground), relativeLuminance(background));
  const darker = Math.min(relativeLuminance(foreground), relativeLuminance(background));
  return (lighter + 0.05) / (darker + 0.05);
}

test("profile contains the confirmed identity and primary links", () => {
  assert.equal(siteData.profile.name, "Xiaokun Sun");
  assert.equal(siteData.profile.nativeName, "孙霄鹍");
  assert.match(siteData.profile.role, /Master Student/);
  assert.match(
    siteData.profile.affiliation,
    /University of Science and Technology of China/,
  );
  assert.equal(siteData.links.github, "https://github.com/sunxk2020");
  assert.match(siteData.links.scholar, /KYOnjMoAAAAJ/);
});

test("publications contain LOCUS and the confirmed 2026 venues", () => {
  assert.equal(siteData.publications.length, 3);
  assert.deepEqual(
    siteData.publications.map(({ title }) => title),
    [
      "LOCUS: Local Visual Cue Search for Enhancing Fine-Grained Perception in Multimodal Large Language Models",
      "When Thinking Hurts: Mitigating Visual Forgetting in Video Reasoning via Frame Repetition",
      "MVP: Enhancing Video Large Language Models via Self-supervised Masked Video Prediction",
    ],
  );

  const [locus, frameRepeat, mvp] = siteData.publications;
  assert.deepEqual(locus.authors, [
    "Zhou Tao",
    "Fang Zhang",
    "Zewen Ding",
    "Shida Wang",
    "Xiaokun Sun",
    "YongXiang Hua",
    "Haoyu Cao",
    "Linli Xu",
  ]);
  assert.equal(locus.venue, "arXiv");
  assert.equal(locus.year, 2026);
  assert.equal(locus.image, "assets/images/paper-fallback.svg");
  assert.equal(locus.resources.paper, "https://arxiv.org/abs/2606.16586");
  assert.match(locus.summary, /local visual evidence search/i);

  assert.equal(frameRepeat.venue, "ECCV 2026");
  assert.equal(frameRepeat.resources.paper, "https://arxiv.org/abs/2603.16256");
  assert.equal(mvp.venue, "ACL 2026 (Main Conference)");
  assert.equal(mvp.resources.paper, "https://aclanthology.org/2026.acl-long.891/");

  for (const publication of siteData.publications) {
    assert.ok(publication.authors.includes("Xiaokun Sun"));
    assert.match(publication.resources.paper, /^https:\/\//);
  }
});

test("news records the 2026 releases and conference acceptances", () => {
  assert.deepEqual(
    siteData.news.map(({ date, text, url }) => ({ date, text, url })),
    [
      {
        date: "2026-06",
        text: "When Thinking Hurts was accepted to ECCV 2026.",
        url: "https://arxiv.org/abs/2603.16256",
      },
      {
        date: "2026-06",
        text: "Released LOCUS, a framework for internalizing local visual evidence search in multimodal models.",
        url: "https://arxiv.org/abs/2606.16586",
      },
      {
        date: "2026-04",
        text: "MVP was accepted to the ACL 2026 Main Conference.",
        url: "https://aclanthology.org/2026.acl-long.891/",
      },
      {
        date: "2026-03",
        text: "Released FrameRepeat, a lightweight framework for mitigating visual forgetting in video reasoning.",
        url: "https://arxiv.org/abs/2603.16256",
      },
      {
        date: "2026-01",
        text: "Released MVP, a self-supervised masked video prediction objective for Video-LLMs.",
        url: "https://arxiv.org/abs/2601.03781",
      },
    ],
  );
});

test("experience starts empty so its optional section can hide", () => {
  assert.deepEqual(siteData.experience, []);
});

test("design specification remains present", async () => {
  const spec = await readFile(
    new URL(
      "../docs/superpowers/specs/2026-07-16-personal-homepage-design.md",
      import.meta.url,
    ),
    "utf8",
  );
  assert.match(spec, /Editorial Researcher/);
});

test("index exposes an AcademicPages-style profile layout", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /<title>Xiaokun Sun \| Video &amp; Multimodal Research<\/title>/);
  assert.match(html, /class="masthead"/);
  assert.match(html, /class="page-grid wrap"/);
  assert.match(html, /class="profile-sidebar"/);
  assert.match(html, /class="profile-monogram"[^>]*>XS</);
  assert.match(html, /class="academic-content"/);
  assert.match(html, /id="about"/);
  assert.match(html, /id="profile-statement"/);
  assert.match(html, /id="news"/);
  assert.match(html, /id="research-interests"/);
  assert.match(html, /id="publications"/);
  assert.match(html, /id="experience"/);
  assert.match(html, /id="education"/);
  assert.doesNotMatch(html, /class="hero wrap"/);
  assert.match(html, /type="module" src="assets\/js\/main\.js"/);
});

test("muted text color meets WCAG AA contrast against white", async () => {
  const css = await readFile(new URL("../assets/css/style.css", import.meta.url), "utf8");
  const muted = css.match(/--muted:\s*(#[\da-f]{6})/i)?.[1];
  assert.ok(muted, "expected a six-digit --muted color token");
  assert.ok(
    contrastRatio(muted, "#ffffff") >= 4.5,
    `expected ${muted} to have at least 4.5:1 contrast against white`,
  );
});

test("Experience is hidden in initial HTML and can be revealed by data", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const source = await readFile(new URL("../assets/js/main.js", import.meta.url), "utf8");
  assert.match(
    html,
    /<section[^>]*id="experience"[^>]*\bhidden\b[^>]*data-optional-section="experience"|<section[^>]*id="experience"[^>]*data-optional-section="experience"[^>]*\bhidden\b/,
  );
  assert.match(source, /section\.hidden\s*=\s*!visible/);
});

test("no-JavaScript view uses one page-level fallback without empty sections", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  assert.equal(html.match(/<noscript>/g)?.length, 1);
  assert.match(html, /<noscript>\s*<p class="no-js-message">[^<]*JavaScript[^<]*complete page[^<]*<\/p>\s*<\/noscript>/);
  for (const id of [
    "about",
    "news",
    "research-interests",
    "publications",
    "experience",
    "education",
  ]) {
    const section = html.match(new RegExp(`<section[^>]*id="${id}"[^>]*>`))?.[0];
    assert.ok(section?.includes("hidden"), `${id} should be absent before JavaScript renders data`);
  }
});

test("renderer has no setup for removed legacy navigation", async () => {
  const source = await readFile(new URL("../assets/js/main.js", import.meta.url), "utf8");
  assert.doesNotMatch(source, /nav-github|nav-toggle|nav-links/);
});

test("stylesheet implements the compact AcademicPages visual system", async () => {
  const css = await readFile(new URL("../assets/css/style.css", import.meta.url), "utf8");
  assert.match(css, /--accent:\s*#3949ab/);
  assert.match(css, /grid-template-columns:\s*230px minmax\(0, 1fr\)/);
  assert.match(css, /\.profile-sidebar\s*\{/);
  assert.match(css, /\.pub-thumb\s*\{/);
  assert.match(css, /\.timeline-dot\s*\{/);
  assert.match(css, /\.research-statement\s*\{[^}]*color:\s*var\(--muted\)/s);
  assert.match(css, /\.bio-block \.research-statement\s*\{[^}]*margin-top:\s*\.45rem/s);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /@media \(max-width: 768px\)/);
  assert.doesNotMatch(css, /#b34f32/i);
  assert.doesNotMatch(css, /--paper:/);
});

test("stylesheet stacks the current renderer timeline children", async () => {
  const css = await readFile(new URL("../assets/css/style.css", import.meta.url), "utf8");
  assert.match(css, /\.timeline-item\s*\{[^}]*display:\s*block/s);
  assert.match(css, /\.timeline-item\s*>\s*h3\s*\{[^}]*color:\s*var\(--ink\)/s);
  assert.match(css, /\.timeline-item\s*>\s*p\s*\{[^}]*color:\s*var\(--muted\)/s);
});

test("stylesheet styles the current renderer publication summary", async () => {
  const css = await readFile(new URL("../assets/css/style.css", import.meta.url), "utf8");
  assert.match(
    css,
    /\.publication-authors\s*\+\s*p\s*,\s*\.publication-summary\s*\{[^}]*color:\s*var\(--muted\)[^}]*font-size:\s*\.86rem[^}]*font-style:\s*italic/s,
  );
});

test("news dates use abbreviated English month and year", () => {
  assert.equal(formatMonthYear("2026-03"), "Mar 2026");
  assert.equal(formatMonthYear("2026-01"), "Jan 2026");
  assert.equal(formatMonthYear("not-a-date"), "not-a-date");
});

test("renderer includes AcademicPages publication and timeline hooks", async () => {
  const source = await readFile(
    new URL("../assets/js/main.js", import.meta.url),
    "utf8",
  );
  assert.match(source, /M\.S\. @ \$\{data\.profile\.affiliationShort\} · Video-LLMs/);
  assert.match(source, /publication-summary/);
  assert.match(source, /timeline-rail/);
  assert.match(source, /timeline-dot/);
  assert.match(source, /timeline-line/);
  assert.match(source, /timeline-body/);
});

test("external URL filtering accepts HTTPS and rejects unsafe schemes", () => {
  assert.equal(
    isSafeExternalUrl("https://arxiv.org/abs/2603.16256"),
    true,
  );
  assert.equal(isSafeExternalUrl("http://example.com"), false);
  assert.equal(isSafeExternalUrl("javascript:alert(1)"), false);
  assert.equal(isSafeExternalUrl(""), false);
});

test("optional visibility follows collection contents", () => {
  assert.deepEqual(visibleSections(siteData), {
    news: true,
    experience: false,
    education: true,
  });
  assert.deepEqual(
    visibleSections({ news: [], experience: [{}], education: [] }),
    { news: false, experience: true, education: false },
  );
});

test("404 page returns visitors to the site root", async () => {
  const html = await readFile(new URL("../404.html", import.meta.url), "utf8");
  assert.match(html, /href="\/"/);
  assert.match(html, /Page not found/);
});

test("README documents preview and GitHub Pages publication", async () => {
  const readme = await readFile(
    new URL("../README.md", import.meta.url),
    "utf8",
  );
  assert.match(readme, /python3 -m http\.server 8000/);
  assert.match(readme, /sunxk2020\.github\.io/);
  assert.match(readme, /Settings.*Pages/s);
});
