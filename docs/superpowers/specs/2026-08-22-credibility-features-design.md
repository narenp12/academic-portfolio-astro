# Design: Credibility Features (News Feed, Now Page, Featured Work, Print CV)

**Date:** 2026-08-22
**Status:** Approved design, pending implementation plan
**Audience:** PhD admissions readers and academic visitors

## Context

The site currently renders only a bio on the homepage (`src/pages/index.astro`). Momentum signals,
current status, curated work, and printable credentials are all missing. Research into strong
academic portfolios (2025–26 guides; annotated examples of al-folio / Hugo Blox / Quarto sites)
identified four gaps appropriate to the author's career stage (undergraduate researcher, pre-PhD).
Items wrong for this stage — BibTeX export, preprints section, Google Scholar link, site search —
were explicitly cut.

Visual direction follows the taste-skill redesign-preserve protocol: trust-first audience,
`DESIGN_VARIANCE 3 / MOTION_INTENSITY 2 / VISUAL_DENSITY 4`. All new sections inherit the existing
carbon light/dark theme tokens, Inter + JetBrains Mono type stack, and existing component styles.
No new aesthetic is introduced.

## 1. News feed

**Purpose:** dated momentum entries ("URW 2025 talk", "Halliburton seminar") visible on the homepage
without digging into talks/projects.

- New content collection `news` at `src/content/news/*.md`.
- Frontmatter schema (zod, added to `src/content.config.ts`):
  - `date` (string, ISO date, required) — sort key
  - `title` (string, required)
  - optional `link` (URL or site-relative path)
- Body: one sentence maximum per entry.
- Homepage renders latest 5 entries, reverse-chronological, below bio, using the existing
  `src/components/ui/Timeline.astro` visual pattern: hairline-divided rows, date left in muted
  token color, entry text right.
- Section header: plain `<h2>` "News". No eyebrow/kicker label.
- No archive page yet (YAGNI). Revisit when entries exceed ~15.

## 2. Now page

**Purpose:** one honest paragraph on current research focus and status (e.g., PhD applications),
the canonical "what am I doing now" signal.

- Single-entry markdown file `src/content/now.md`, registered like bio/cv.
- New route `src/pages/now.astro` mirroring the bio page pattern (`container-narrow`, `.prose`).
- Bottom of page: muted caption line "Last updated <date>" sourced from frontmatter `updated`
  field. Trust signal; must be maintained by hand.
- Nav link "Now" added to `NAV_LINKS` (`src/config/navigation.ts`) between Bio and CV. Desktop nav
  must remain single-line after insertion (verify at 1024px).

## 3. Featured work on homepage

**Purpose:** surface 2–4 strongest pieces to skimming readers without duplicating listing pages.

- Add optional boolean `featured?: boolean` to posts, projects, publications, and talks schemas.
- Homepage section "Selected Work" between bio and News:
  - Query all four collections for `featured: true`, merge, sort by date desc, cap at 4.
  - Render with existing `BaseItemCard` in a 2-column grid (`grid-cols-1 md:grid-cols-2`);
    collapses to single column under 768px.
  - Cards use existing radius/shadow/hover tokens unchanged (shape consistency lock).
  - If zero items flagged featured, the section does not render (no empty state needed).

## 4. Print-friendly CV

**Purpose:** committees print or save-to-PDF CVs; current CV is screen-only.

- `@media print` block in `src/styles/global.css`:
  - Hide: left sidebar, navbar, footer, share buttons, analytics scripts, back-links, print button.
  - Force black-on-white text, white background, remove shadows/translucency.
  - Expand off-site links to print their URL after the anchor text.
  - Reasonable page margins (~0.75in), avoid mid-element page breaks where practical.
- CV page gets one "Print / Save PDF" button using existing button tokens, wired to
  `window.print()`. Button hidden from print output.
- No server-side PDF generation. Browser print-to-PDF is the deliverable.

## Error handling / edge cases

- News collection empty → section omitted.
- More than 5 news entries → show latest 5 only.
- `featured` flag on >4 items across collections → newest 4 win; no warning needed (author-curated).
- Now page missing → nav link omitted rather than rendering a dead route (build-time check).

## Testing / verification

- `npm run build` passes with new collection + schemas.
- Manual check: homepage order (bio → Selected Work → News), both carbon themes, mobile collapse
  of the 2-col grid, `/now` reachable from nav, nav single-line at 1024px.
- Print preview of `/cv`: sidebar/nav/footer absent, links expanded, button invisible.

## Out of scope (deferred until first peer-reviewed publication)

BibTeX/citation export, preprints section, Google Scholar profile link, DOI/arXiv fields,
site search, dynamic OG images, custom domain (separate naren-p.com exists).
