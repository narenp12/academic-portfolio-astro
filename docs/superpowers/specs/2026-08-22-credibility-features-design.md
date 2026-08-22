# Design: Credibility Features (News Feed, Now Page, Featured Work, CV PDF Link)

**Date:** 2026-08-22
**Status:** Approved (v1.1), pending implementation plan
**Audience:** PhD admissions readers and academic visitors

## Change log

| Version | Date | Change |
|---------|------|--------|
| 1.0 | 2026-08-22 | Initial approved design |
| 1.1 | 2026-08-22 | Section 4 rewritten: print stylesheet replaced by CV PDF link — author already maintains a CV in an external template |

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

## 4. CV PDF link

**Purpose:** committees want a downloadable, printable CV. The author already maintains a polished
CV in an external template; a browser-print version would duplicate it and drift. Single source of
truth: the existing PDF.

- Place the existing CV PDF at `public/cv.pdf` (gitignored? no — committed with the repo).
- Add one "Download CV" link using existing button/link tokens in two places:
  - Header of the CV page (`src/pages/cv/index.astro`)
  - Left sidebar profile area, if a natural slot exists; otherwise CV page only.
- Link opens the PDF (same tab is fine for PDFs; `target="_blank"` acceptable).
- No print stylesheet, no `window.print()`, no server-side generation.

## Alternatives considered

| Feature | Alternative rejected | Why |
|---------|---------------------|-----|
| CV access | Browser `@media print` stylesheet + print-to-PDF | Duplicates the author's existing externally-templated CV; two sources of truth that drift |
| News feed | Dedicated `/news` archive page now | YAGNI at <15 entries; homepage list sufficient, add archive later |
| Featured work | New config file listing featured slugs | Frontmatter flag keeps curation next to content, consistent with markdown-driven architecture |
| Now page | Homepage "Now" blurb instead of page | Homepage already gains two sections (Selected Work, News); a third crowds it and buries bio |

Career-stage cuts (documented so future work doesn't re-litigate): BibTeX export, preprints
section, Google Scholar link, site search — none justified pre-first-publication.

## Risks & mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Nav overflows single line at 1024px after adding "Now" link | Medium | Medium | Verify at 1024px during implementation; condense labels or drop a secondary link if needed |
| "Last updated" on Now page goes stale | Medium | High | It is hand-maintained by design — visible staleness is an accepted trust signal per research; no automation |
| PDF in repo grows stale vs external template | Medium | Medium | Single replacement step documented; re-export on each template edit |
| Merging 4 collections for Selected Work breaks if one collection empty | Low | Low | Filter empties before merge in query code |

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
