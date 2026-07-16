# Xiaokun Sun Personal Homepage Design

## Goal

Build a polished English-language academic homepage for Xiaokun Sun that can be published directly with GitHub Pages at `sunxk2020.github.io`. The site should introduce his research clearly, make his work easy to discover, and remain simple to update as publications, news, internships, and links are added.

## Audience and Success Criteria

The primary audience is researchers, prospective collaborators, and internship or graduate-program contacts in multimodal learning and video understanding.

The homepage succeeds when it:

- communicates Xiaokun's identity and research focus within the first screen;
- makes publications and their resources easy to scan and open;
- works cleanly on desktop and mobile devices;
- can be deployed by pushing the repository to GitHub Pages;
- allows future content updates without changing page markup;
- contains no empty sections, broken images, or dead placeholder links.

## Confirmed Profile

- Name: Xiaokun Sun (孙晓琨)
- Position: Master Student
- Institution: University of Science and Technology of China (USTC)
- Advisor: Prof. Linli Xu
- Research area: Video-LLMs, multimodal reasoning, video understanding, and visual perception
- GitHub: <https://github.com/sunxk2020>
- Google Scholar: <https://scholar.google.com/citations?user=KYOnjMoAAAAJ&hl=en>
- Site language: English
- Profile photo: omitted for the initial release

## Visual Direction

The selected direction is **Editorial Researcher**: a restrained editorial identity that feels more distinctive than a standard academic template without reducing readability.

- Warm ivory page background
- Charcoal body text
- Muted brick-red accent color
- Editorial serif type for display headings
- Neutral sans-serif type for navigation, metadata, and body copy
- Generous whitespace and a single-column narrative rhythm
- Subtle rules and restrained hover motion instead of card-heavy UI
- Abstract research thumbnails for publications until paper-specific images are supplied

The visual system must not depend on a portrait. It should continue to feel balanced if a portrait is added later.

## Information Architecture

The single-page navigation contains:

1. About
2. News
3. Publications
4. Experience, only when entries exist
5. Education
6. GitHub external link

The page sections are:

### Header and Hero

A compact sticky navigation followed by a strong editorial hero. The hero contains the bilingual name, role, institution, advisor, a concise research statement, research-area tags, and primary links to Google Scholar and GitHub.

Initial research statement:

> I study how multimodal models perceive, understand, and reason over time.

### About

A short first-person biography describing Xiaokun as a Master Student at USTC advised by Prof. Linli Xu, with a focus on reliable and perceptive Video-LLMs. The wording should remain factual and avoid unconfirmed claims.

### News

Reverse-chronological entries for paper releases, acceptances, internships, and other research milestones. Each entry contains a month, year, summary, and optional link. The initial release may use confirmed publication-release events only.

### Selected Publications

Each publication includes:

- thumbnail;
- title;
- author list with Xiaokun highlighted;
- venue or publication status and year;
- one-sentence contribution summary;
- available Paper, Code, Project, and Dataset links.

The initial confirmed publications are:

- **When Thinking Hurts: Mitigating Visual Forgetting in Video Reasoning via Frame Repetition**, Xiaokun Sun, Yubo Wang, Haoyu Cao, and Linli Xu, arXiv 2026, <https://arxiv.org/abs/2603.16256>.
- **MVP: Enhancing Video Large Language Models via Self-supervised Masked Video Prediction**, Xiaokun Sun, Zezhong Wu, Zewen Ding, and Linli Xu, arXiv 2026, <https://arxiv.org/abs/2601.03781>.

Only links verified during implementation will be displayed. Missing resource types are omitted rather than rendered as disabled buttons.

### Experience

Experience is a reusable optional timeline for future research internships, visiting positions, and industry placements. An entry supports role, organization or lab, location, start and end dates, description, and related link. The entire section and navigation item remain hidden when there are no entries.

### Education

The initial entry shows the current Master Student role at USTC. The structure supports additional degrees later without requiring markup changes. Dates that have not been provided are omitted.

### Footer

The footer contains Google Scholar, GitHub, a dynamic copyright year, and a small note that the site is built for GitHub Pages. Email and other social platforms remain absent until supplied.

## Technical Architecture

The site is a dependency-free static project:

- `index.html` provides the semantic page shell and metadata.
- `assets/css/style.css` owns the visual system, layout, responsive rules, and motion preferences.
- `assets/js/data.js` contains editable data for news, publications, experience, education, and links.
- `assets/js/main.js` renders data, hides empty optional sections, controls mobile navigation, and updates the footer year.
- `assets/images/` contains local abstract publication artwork and future images.
- `404.html` provides a visually consistent fallback page.
- `README.md` documents local preview, content editing, GitHub repository creation, and Pages deployment.

No framework, package manager, remote database, analytics, or build step is required. The site must work from GitHub Pages' repository root and from a simple local HTTP server.

## Data Flow and Content Updates

On page load, `main.js` reads structured arrays from `data.js`, creates semantic publication, news, education, and experience elements, and inserts them into dedicated containers. Empty optional arrays cause their section and matching navigation link to be hidden.

Future updates should normally require editing only `data.js` and placing any new images in `assets/images/`. Content is kept separate from rendering logic so adding an internship or publication does not require editing HTML.

## Responsive and Accessible Behavior

- Desktop uses a centered editorial column with generous outer margins.
- Tablet and mobile preserve content order and reduce display-type scale.
- Publication rows collapse from image-and-copy layouts into a readable stacked form.
- Navigation becomes a keyboard-accessible mobile menu.
- Links and controls have visible focus states and sufficient contrast.
- Images include meaningful alternative text or are explicitly decorative.
- Motion is subtle and disabled when `prefers-reduced-motion` is active.
- Semantic headings, landmarks, lists, and link labels support screen readers.

## Error and Empty States

- Resource buttons are rendered only for non-empty, verified URLs.
- Missing publication images use a local abstract fallback rather than broken image icons.
- Empty News, Experience, or Education collections hide their entire section and navigation entry.
- JavaScript-enhanced content containers include a concise fallback message for users who disable JavaScript.
- External links open safely with appropriate `rel` attributes.
- The `404.html` page offers a direct route back to the homepage.

## Verification

Before handoff, verify:

- the site loads from a local HTTP server without console errors;
- all internal anchors and external links resolve correctly;
- layouts at common mobile, tablet, and desktop widths remain readable;
- mobile navigation works with pointer and keyboard input;
- optional empty sections hide correctly;
- publication fallback images work;
- focus states and reduced-motion behavior are present;
- HTML structure and JavaScript syntax pass available checks;
- deployment instructions match the `sunxk2020.github.io` repository workflow.

## Explicitly Deferred

- Profile photo
- Public email address
- CV download
- Blog or notes system
- Awards and academic service
- Internship entries
- Additional social accounts
- Automated Google Scholar synchronization
- Custom domain and analytics

These items can be added later without changing the initial architecture.
