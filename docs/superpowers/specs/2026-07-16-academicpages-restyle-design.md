# AcademicPages-Style Homepage Restyle Design

## Goal

Restyle Xiaokun Sun's existing static academic homepage to closely match the visual language and information density of the reference site at <https://shidawang02.github.io/>, while preserving the current dependency-free implementation, structured content data, accessibility behavior, and direct GitHub Pages deployment.

## Confirmed Direction

The selected approach is a faithful static recreation, not a migration to Jekyll or the AcademicPages theme. The page should look and feel like a conventional AcademicPages profile while remaining implemented with the existing HTML, CSS, and native JavaScript files.

## Visual System

- White page background with near-black headings and medium-gray body text.
- Academic blue (`#3949ab` family) for links, timeline dots, and publication venues.
- System sans-serif typography throughout.
- Compact 15–16px body text and approximately 1.7 line height.
- Thin light-gray rules separating the masthead, section headings, and publication rows.
- Minimal shadows, animation, decoration, and display typography.
- Small uppercase gray section headings with wide letter spacing.
- Content density and spacing close to the reference site.

## Page Layout

### Masthead

A white masthead with a thin bottom border displays `Xiaokun Sun` as the site title. The desktop masthead stays visually quiet and does not repeat section navigation. On small screens it remains a simple title bar rather than a complex mobile menu.

### Desktop Grid

The main page uses a centered container of approximately 1100px with two columns:

- A left profile sidebar approximately 220–250px wide.
- A right content column approximately 760–820px wide.

The sidebar is sticky on sufficiently tall desktop screens. The content column remains the primary reading area.

### Mobile Layout

Below approximately 768px, the layout becomes one column. The profile sidebar appears above the main content, spacing is reduced, and publication rows stack vertically. No information or links disappear solely because of viewport size.

## Profile Sidebar

The initial version has no personal photo. A circular `XS` monogram acts as a temporary avatar and can later be replaced by an image without restructuring the sidebar.

The sidebar contains:

- `XS` monogram avatar;
- `Xiaokun Sun`;
- `孙霄鹍`;
- `M.S. @ USTC · Video-LLMs`;
- location only when supplied later;
- Google Scholar link;
- GitHub link.

Email remains absent until the user supplies a public address. Missing links are not rendered.

## Main Content

The current oversized editorial hero is removed. The right column starts directly with the biography and then presents compact sections in this order:

1. Biography
2. News, when entries exist
3. Research Interests
4. Publications
5. Experience or Internships, when entries exist
6. Education, when entries exist

### Biography

The biography is a regular paragraph, not a separate hero panel. The user's name, institution, advisor, and core research areas receive restrained emphasis. Existing factual copy remains unchanged unless necessary for grammar.

### News

Each news row uses a fixed-width date column and a flexible text column. Dates display as abbreviated month plus year, for example `Mar 2026`. News remains reverse chronological.

### Research Interests

Research topics display as small light-gray pill tags with subtle borders. These tags are informational and not interactive.

### Publications

Each publication row contains:

- a 168px-wide 4:3 thumbnail on desktop;
- venue and year in small uppercase blue text;
- compact publication title;
- author line with Xiaokun Sun emphasized;
- one-sentence contribution summary in muted italic text;
- available resource links such as Paper, Code, Project, and Dataset.

The existing local SVG artwork remains in use. Broken or missing images still fall back to `paper-fallback.svg`. Missing resource links remain hidden.

### Experience and Education

Both sections use a compact vertical timeline with blue dots, thin gray rails, date or period, role or degree, and organization or institution. The Experience section and its heading remain entirely hidden while the experience data array is empty.

## Architecture and Data Flow

The file boundaries remain unchanged:

- `index.html` provides the masthead, sidebar, and section mount points.
- `assets/css/style.css` is replaced with the AcademicPages-style visual system and responsive grid.
- `assets/js/data.js` remains the single source for editable content.
- `assets/js/main.js` continues to render data, filter unsafe links, handle image fallbacks, and hide empty optional sections.

JavaScript rendering receives targeted markup changes only where needed for timeline rails, AcademicPages-style classes, and human-readable news dates. No framework, Jekyll dependency, build step, or external font is introduced.

## Error Handling and Accessibility

- Only valid HTTPS external links are rendered.
- External links retain safe `rel` attributes.
- Missing publication images use the local fallback artwork.
- Empty optional sections are hidden without leaving visual gaps.
- Semantic landmarks, headings, time elements, alternative text, skip link, and focus-visible styles remain.
- The monogram avatar is decorative because the adjacent text already identifies the user.
- The layout remains usable with JavaScript disabled through concise fallback messages.
- Reduced-motion preferences remain respected, although the revised design uses almost no motion.

## Verification

Automated tests will verify:

- the masthead, profile sidebar, content column, and expected section mount points exist;
- the old oversized editorial hero structure and brick-red palette are absent;
- AcademicPages-style colors, desktop grid, mobile breakpoint, focus styles, and reduced-motion rule are present;
- human-readable news date formatting works;
- empty Experience remains hidden;
- HTTPS resource filtering and fallback artwork behavior remain intact;
- existing data and deployment documentation still pass their contracts.

Manual inspection will check the desktop two-column layout, compact publication rows, mobile stacking, sidebar balance without a portrait, link contrast, and similarity to the reference site's overall rhythm.

## Explicitly Unchanged

- English as the main language
- Confirmed identity and research content
- Current publications and news
- Google Scholar and GitHub URLs
- Dependency-free GitHub Pages deployment
- Optional future Experience entries
- No public email, portrait, CV, awards, or additional social accounts in the initial release
