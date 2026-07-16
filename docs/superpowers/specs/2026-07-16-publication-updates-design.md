# Publication and Acceptance Updates Design

**Date:** 2026-07-16

## Goal

Update Xiaokun Sun's academic homepage with the new LOCUS paper and the confirmed 2026 conference acceptances for MVP and When Thinking Hurts. Preserve the current AcademicPages-inspired layout and make this a content-only update.

## Scope

Only the structured site data and its content-contract tests change. The HTML shell, renderer, CSS, responsive layout, and existing profile information remain unchanged.

## Publications

Publications remain ordered newest first within 2026:

1. **LOCUS: Local Visual Cue Search for Enhancing Fine-Grained Perception in Multimodal Large Language Models**
   - Authors: Zhou Tao, Fang Zhang, Zewen Ding, Shida Wang, Xiaokun Sun, YongXiang Hua, Haoyu Cao, Linli Xu
   - Venue: arXiv
   - Year: 2026
   - Paper: https://arxiv.org/abs/2606.16586
   - Summary: LOCUS trains multimodal models to internalize local visual evidence search through a verifiable localization objective while retaining the standard inference interface.
   - Image: reuse the existing local paper fallback artwork; no new visual asset is required.
2. **When Thinking Hurts: Mitigating Visual Forgetting in Video Reasoning via Frame Repetition**
   - Venue changes from `arXiv` to `ECCV 2026` based on the author's confirmed June 2026 acceptance.
   - The existing arXiv paper link, authors, summary, and image remain unchanged.
3. **MVP: Enhancing Video Large Language Models via Self-supervised Masked Video Prediction**
   - Venue changes from `arXiv` to `ACL 2026 (Main Conference)` based on the author's confirmed April 2026 acceptance.
   - The primary paper link changes to the official ACL Anthology record: https://aclanthology.org/2026.acl-long.891/
   - The existing authors, summary, and image remain unchanged.

## News

News remains reverse chronological, with same-month entries in the user-approved editorial order:

1. `2026-06`: “When Thinking Hurts was accepted to ECCV 2026.” Link to its arXiv page.
2. `2026-06`: “Released LOCUS, a framework for internalizing local visual evidence search in multimodal models.” Link to its arXiv page.
3. `2026-04`: “MVP was accepted to the ACL 2026 Main Conference.” Link to the official ACL Anthology record.
4. Preserve the existing March 2026 FrameRepeat release item.
5. Preserve the existing January 2026 MVP release item.

## Data and Rendering

The existing `siteData` shape remains unchanged. LOCUS uses the same publication fields consumed by the current renderer. The fallback image path is explicit so missing artwork does not introduce a broken request. No venue badges or new rendering behavior are introduced.

## Verification

Content-contract tests will be updated before the data change and must verify:

- exactly three publications in the approved order;
- complete LOCUS title, author list, venue, year, HTTPS paper URL, summary, and fallback artwork;
- the two accepted venue labels and MVP's ACL Anthology URL;
- all five news entries in reverse chronological order with both June entries preserved;
- existing identity, safety, optional-section, rendering, accessibility, HTML, and SVG tests continue to pass;
- `assets/js/data.js` remains valid JavaScript and all external URLs remain HTTPS.

## Out of Scope

- New publication-card UI, conference badges, or CSS changes
- A custom LOCUS thumbnail
- Changes to biography, research interests, education, or experience
- Adding unconfirmed code, project, DOI, or ECCV proceedings links
