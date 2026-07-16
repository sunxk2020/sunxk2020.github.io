# Publication and Acceptance Updates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add LOCUS to the publication list and record the confirmed ACL 2026 and ECCV 2026 acceptances in Publications and News.

**Architecture:** Keep the update entirely within the existing immutable `siteData` object and its Node content-contract tests. The current renderer already supports every required field, so no HTML, CSS, renderer, dependency, or asset change is needed.

**Tech Stack:** Native JavaScript ES modules, Node.js built-in test runner, static GitHub Pages

## Global Constraints

- Preserve the existing `siteData` shape and dependency-free static architecture.
- Modify only `assets/js/data.js` and `tests/site.test.mjs`.
- Keep the AcademicPages-inspired HTML, CSS, and rendering behavior unchanged.
- Do not invent code, project, DOI, or ECCV proceedings links.
- Keep every external URL HTTPS-only.
- Reuse `assets/images/paper-fallback.svg` for LOCUS; do not add a custom asset.
- Publications must be ordered LOCUS, When Thinking Hurts, MVP.
- News must be reverse chronological, with the ECCV acceptance before LOCUS within June 2026.

---

### Task 1: Update Publications and Acceptance News

**Files:**
- Modify: `tests/site.test.mjs`
- Modify: `assets/js/data.js`

**Interfaces:**
- Consumes: the existing `siteData.news` and `siteData.publications` arrays rendered by `renderSite(document, siteData)`.
- Produces: the same `siteData` object shape with five news entries and three publication entries.

- [ ] **Step 1: Replace the publication contract test with the approved three-paper contract**

Replace the existing `initial publications contain verified arXiv records` test in `tests/site.test.mjs` with:

```js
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
```

- [ ] **Step 2: Add the approved news contract test**

Add immediately after the publication test:

```js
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
```

- [ ] **Step 3: Run the tests and verify the new contracts fail for the expected missing content**

Run:

```bash
node tests/site.test.mjs
```

Expected: two failures. The publication test reports `2 !== 3`; the news test reports that the current two-entry array differs from the approved five-entry array. All existing unrelated tests pass.

- [ ] **Step 4: Update the news entries in `assets/js/data.js`**

Replace `siteData.news` with:

```js
  news: [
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
```

- [ ] **Step 5: Add LOCUS and update the accepted publication metadata**

Insert this entry at the beginning of `siteData.publications`:

```js
    {
      title:
        "LOCUS: Local Visual Cue Search for Enhancing Fine-Grained Perception in Multimodal Large Language Models",
      authors: [
        "Zhou Tao",
        "Fang Zhang",
        "Zewen Ding",
        "Shida Wang",
        "Xiaokun Sun",
        "YongXiang Hua",
        "Haoyu Cao",
        "Linli Xu",
      ],
      venue: "arXiv",
      year: 2026,
      summary:
        "LOCUS trains multimodal models to internalize local visual evidence search through a verifiable localization objective while retaining the standard inference interface.",
      image: "assets/images/paper-fallback.svg",
      imageAlt: "Generic publication artwork for LOCUS",
      resources: { paper: "https://arxiv.org/abs/2606.16586" },
    },
```

In the When Thinking Hurts entry, change:

```js
      venue: "ECCV 2026",
```

In the MVP entry, change:

```js
      venue: "ACL 2026 (Main Conference)",
```

and:

```js
      resources: { paper: "https://aclanthology.org/2026.acl-long.891/" },
```

- [ ] **Step 6: Run the complete automated verification**

Run:

```bash
node tests/site.test.mjs && \
node --check assets/js/data.js && \
node --check assets/js/main.js && \
git diff --check
```

Expected: 19/19 tests pass, both JavaScript syntax checks succeed, and `git diff --check` produces no output.

- [ ] **Step 7: Verify every referenced local image exists**

Run:

```bash
node -e 'import("./assets/js/data.js").then(({siteData}) => { const fs = require("node:fs"); for (const p of siteData.publications) { if (!fs.existsSync(p.image)) throw new Error(`Missing ${p.image}`); } console.log("publication images: OK"); })'
```

Expected: `publication images: OK`.

- [ ] **Step 8: Commit the content update**

```bash
git add assets/js/data.js tests/site.test.mjs
git commit -m "content: add publications and 2026 acceptances"
```

- [ ] **Step 9: Confirm the committed repository state**

Run:

```bash
git status --short && git log --oneline -3
```

Expected: no status entries; the content commit appears above the design and prior homepage commits.
