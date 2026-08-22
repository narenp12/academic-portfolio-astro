# Design: Site Audit Fixes — Types, Performance, Cleanup

**Date:** 2026-08-21
**Status:** Approved
**Scope:** All 6 items from the pre-content-edit audit (52 TS errors, CSS delivery, KaTeX loading, fonts, theme JS dedupe, reading time).

## Context

Pre-content-edit audit found the site builds successfully (62 pages, 1.5s) but ships ~106KB inlined HTML per page (KaTeX + Tailwind + global.css inlined via `inlineStylesheets: 'always'`), has 52 TypeScript errors from broken content-collection generics, one dead utility, 7 static font files, and duplicated theme JS across two layouts.

Research basis:
- Astro's default is `inlineStylesheets: 'auto'` (astro PR #8118); `'always'` backfires above ~20KiB total CSS.
- Community best practice for rare math: load KaTeX CSS only on pages that need it.
- Variable fonts (single file, all weights) replace per-weight static font files.

## 1. TypeScript errors (52)

**Root cause:** `getPublishedCollection` (src/utils/content.ts:23) loses collection typing; `entry.data` degrades to `unknown` downstream (e.g., src/utils/tags.ts:14, tags.ts:43).

**Fix:** Type collections properly with `CollectionEntry<name>` / `defineCollection` inferred types so `entry.data.tags`, `entry.data.date`, etc. are typed end-to-end. No `any` casts or suppressions.

**Gate:** `npx astro check` reports 0 errors.

## 2. CSS delivery

**Change:** astro.config.mjs `build.inlineStylesheets`: `'always'` → `'auto'`.

Astro externalizes large shared CSS to hashed `/_astro/*.css` chunks (cached immutably by GitHub Pages) and still inlines small critical chunks. Expected homepage HTML: ~106KB → well under 40KB.

## 3. Conditional KaTeX CSS

**Change:** Remove `import "katex/dist/katex.min.css"` from src/layouts/BaseLayout.astro:14. Create `src/components/content/MathStyles.astro` that imports the KaTeX stylesheet. Detail layouts render `<MathStyles />` only when the entry body contains math delimiters (`$...$`, `$$...$$`, `\(`, `\[`) — build-time string scan of `entry.body`.

**Trade-off accepted:** A `$` in prose/code without actual math triggers a harmless extra ~25KB on that page only. Chosen over a frontmatter `math: true` flag to avoid authoring friction.

## 4. Fonts

**Change:** Replace 5 static Inter weight imports (BaseLayout.astro:7–11) with `@fontsource-variable/inter` (already installed, unused). Replace 2 JetBrains Mono weights with `@fontsource-variable/jetbrains-mono`. Update `font-family` in src/styles/global.css to `"Inter Variable"` / `"JetBrains Mono Variable"`.

Net: 7 font files → 2 variable files covering all used weights (400–800).

## 5. Theme JS dedupe

**Change:** Extract `setTheme`/`initToggle` logic duplicated in BaseLayout.astro (~line 177) and DevToolsLayout.astro (~line 80) into `src/scripts/theme.ts`. Both layouts use Astro `<script>` imports; Astro bundles once and dedupes.

## 6. Reading time

**Change:** Wire existing unused `getReadingTime` (src/utils/readingTime.ts:1) into posts only: "N min read" on post listing cards and post detail header. Talks/publications/projects/teaching unaffected.

## Verification

- After each area: `npm run build` passes; after area 1: `npx astro check` = 0 errors.
- End-to-end:
  - Compare before/after HTML sizes (`dist/index.html`).
  - Math post (src/content/posts/hello-world.md) renders equations correctly; non-math pages contain no KaTeX CSS.
  - Dark-mode toggle works on both base and dev-tools layouts.
  - Reading time appears on post cards/detail.

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| `$` in prose/code triggers false-positive math detection | Low (extra ~25KB on one page) | Accepted; switch that page to a frontmatter `math: false` opt-out if it ever matters |
| Variable font name change breaks font stack | Medium (fallback font renders) | Update all `font-family` references in global.css; visual check on build preview before commit |
| Theme script extraction changes init timing | Medium (FOUC/flash) | Script stays in `<head>` via layout import (is:inline semantics preserved); verify dark-mode on cold load |
| Type fixes ripple into page code | Low (build errors surface immediately) | Fix incrementally; `astro check` after each file |

## Alternatives considered (summary)

- **Fonts:** trimming static weights rejected — CSS uses all of 400–800, so no file savings vs. variable font.
- **Theme JS:** leaving duplication in place rejected — two copies will drift as features change.
- **inlineStylesheets `'never'`:** rejected — loses free inlining of small critical chunks that `'auto'` keeps.

## Out of scope

- Content edits themselves.
- Dead-code tool false positives (Astro entry points) — no action.
- Cache header configuration beyond GitHub Pages defaults.
