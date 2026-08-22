# Site Audit Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix 52 TypeScript errors, cut per-page HTML weight (~106KB → target <40KB), deduplicate theme JS, and wire up reading time — per spec `docs/superpowers/specs/2026-08-21-site-perf-audit-fixes-design.md`.

**Architecture:** Astro 7 SSG site, markdown-driven content collections, Tailwind v4, two-column academic portfolio layout. All fixes are build-time; zero client framework runtime involved.

**Tech Stack:** Astro 7.2, TypeScript strict, Tailwind CSS v4 (`@tailwindcss/vite`), zod v4 content schemas, Fontsource variable fonts, GitHub Pages deployment.

## Global Constraints

- No `<style>` blocks in `.astro` files (AGENTS.md) — all styles in `src/styles/global.css` or Tailwind classes.
- `npx astro check` must report **0 errors** after Task 1 and stay at 0 through Task 7.
- `npm run build` must pass after every task.
- No `any` casts or ts-ignore suppressions anywhere.
- Node >= 22.12.0.
- Repo has **no test framework** — verification is `astro check`, `npm run build`, and grep assertions on `dist/` output as specified per task.
- Commit after each task with the exact message given in its final step.

---

### Task 1: Fix zod version skew (clears most/all of the 52 TS errors)

**Files:**
- Modify: `package.json` (via npm install)
- Modify: `src/content.config.ts:70`

**Interfaces:**
- Consumes: nothing new.
- Produces: typed `CollectionEntry` data across the site; `astro check` at 0 errors (or only errors fixed by Task 1's fallback step).

**Context:** Project resolves zod 4.3.6 transitively; Astro 7.2's `defineCollection` types require zod ≥4.4 (`_zod.version.minor` mismatch). This breaks schema typing at every `defineCollection` call site, cascading `data: unknown` into ~52 downstream errors.

- [ ] **Step 1: Record baseline**

Run: `npx astro check 2>&1 | tail -3`
Expected: `- 52 errors` (baseline to compare against).

- [ ] **Step 2: Install zod ≥4.4 as a direct dependency**

```bash
npm install "zod@^4.4.3"
```

Expected: package.json gains `"zod": "^4.4.3"` in dependencies; lockfile updates.

- [ ] **Step 3: Fix deprecated `.url()` (zod 4.4 deprecates the chained form)**

In `src/content.config.ts:70`, change:

```ts
external_url: z.string().url().optional(),
```

to:

```ts
external_url: z.url().optional(),
```

- [ ] **Step 4: Regenerate content types and re-check**

```bash
npx astro sync && npx astro check 2>&1 | tail -3
```

Expected: error count drops sharply — ideally `0 errors`.

- [ ] **Step 5 (only if errors remain): rewrite tags.ts filters with proper entry types**

Apply this complete replacement of `src/utils/tags.ts`:

```ts
import type { CollectionEntry } from 'astro:content';
import { getPublishedCollection, type PublishableCollectionName } from './content';

type TaggedEntry = CollectionEntry<PublishableCollectionName>;

async function getAllPublished(): Promise<TaggedEntry[]> {
    return [
        ...(await getPublishedCollection('publications')),
        ...(await getPublishedCollection('talks')),
        ...(await getPublishedCollection('projects')),
        ...(await getPublishedCollection('posts')),
        ...(await getPublishedCollection('teaching')),
    ];
}

export async function getAllTags() {
    const tags: Record<string, number> = {};

    for (const entry of await getAllPublished()) {
        for (const tag of entry.data.tags ?? []) {
            const normalizedTag = tag.trim().toLowerCase();
            if (normalizedTag) {
                tags[normalizedTag] = (tags[normalizedTag] || 0) + 1;
            }
        }
    }

    return Object.entries(tags)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export async function getContentByTag(tag: string) {
    const normalizedSearchTag = tag.toLowerCase();
    const matches = (entry: TaggedEntry) =>
        (entry.data.tags ?? []).some((t) => t.toLowerCase() === normalizedSearchTag);

    const all = (await getAllPublished()).filter(matches);
    return all.sort(
        (a, b) => new Date(b.data.date || 0).getTime() - new Date(a.data.date || 0).getTime(),
    );
}
```

Then re-run Step 4. Expected: `0 errors`. If any error still remains, stop and report — do not suppress.

- [ ] **Step 6: Build passes**

Run: `npm run build`
Expected: `62 page(s) built`, no type errors.

- [ ] **Step 7: Commit**

```bash
git add package.json pnpm-lock.yaml src/content.config.ts src/utils/tags.ts
git commit -m "fix: bump zod to ^4.4 for Astro 7 schema typing, clear TS errors"
```

---

### Task 2: Switch inlineStylesheets to 'auto'

**Files:**
- Modify: `astro.config.mjs:18-20`

**Interfaces:** none affected.

- [ ] **Step 1: Record before-size**

```bash
wc -c dist/index.html dist/posts/hello-world/index.html
```

Record the numbers (Task 2 baseline from Task 1's build).

- [ ] **Step 2: Change config**

In `astro.config.mjs`, change:

```js
  build: {
    inlineStylesheets: 'always'
  },
```

to:

```js
  build: {
    inlineStylesheets: 'auto'
  },
```

- [ ] **Step 3: Rebuild and measure**

```bash
npm run build && wc -c dist/index.html dist/posts/hello-world/index.html && ls dist/_astro/*.css | wc -l
```

Expected: homepage HTML well under 40KB (was ~106KB); at least one external `.css` chunk exists in `dist/_astro/`.

- [ ] **Step 4: Commit**

```bash
git add astro.config.mjs
git commit -m "perf: externalize large CSS chunks via inlineStylesheets auto"
```

---

### Task 3: Load KaTeX CSS only on math pages

**Files:**
- Create: `src/components/content/MathStyles.astro`
- Modify: `src/layouts/BaseLayout.astro:14`
- Modify: `src/layouts/BaseDetail.astro`

**Interfaces:**
- Produces: `MathStyles` component (no props) — renders nothing; importing `katex.min.css` in its frontmatter makes Astro attach that stylesheet to any page that renders it.

- [ ] **Step 1: Create MathStyles component**

Create `src/components/content/MathStyles.astro`:

```astro
---
import "katex/dist/katex.min.css";
---
```

(Astro hoists frontmatter-imported CSS into the page head of any page rendering this component.)

- [ ] **Step 2: Remove global import**

Delete this line from `src/layouts/BaseLayout.astro`:

```ts
import "katex/dist/katex.min.css";
```

- [ ] **Step 3: Render conditionally in BaseDetail**

In `src/layouts/BaseDetail.astro`, add below line 22 (`const { Content } = ...`):

```ts
// Pages whose body contains math delimiters ($..$, $$..$$, \(..\), \[....\])
// pull in the KaTeX stylesheet; everything else skips the ~25KB.
const hasMath =
    /\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\\\([\s\S]+?\\\)|\\\[[\s\S]+?\\\]/.test(entry.body ?? "");
```

Add to imports at top:

```ts
import MathStyles from "../components/content/MathStyles.astro";
```

Inside `<article>` (immediately after the opening tag, line 48), add:

```astro
        {hasMath && <MathStyles />}
```

- [ ] **Step 4: Verify conditional delivery**

```bash
npm run build
grep -c "katex" dist/index.html || echo "0 katex on homepage"
grep -c "katex" dist/posts/hello-world/index.html
```

Expected: homepage `0 katex`; hello-world post contains katex CSS (inline or linked chunk).

- [ ] **Step 5: Visual check on math post**

Run: `npm run preview` and open `/posts/hello-world` — equations render styled (not raw LaTeX). Stop preview after checking.

- [ ] **Step 6: Commit**

```bash
git add src/components/content/MathStyles.astro src/layouts/BaseLayout.astro src/layouts/BaseDetail.astro
git commit -m "perf: load KaTeX stylesheet only on pages containing math"
```

---

### Task 4: Switch to variable fonts

**Files:**
- Modify: `package.json` (via npm install)
- Modify: `src/layouts/BaseLayout.astro:7-13`
- Modify: `src/layouts/DevToolsLayout.astro:5-11`
- Modify: `src/styles/global.css` (font-family declarations)

**Interfaces:** none affected — same family names gain a ` Variable` suffix.

- [ ] **Step 1: Install JetBrains Mono variable package**

Inter variable is already installed (`@fontsource-variable/inter`, currently unused):

```bash
npm install "@fontsource-variable/jetbrains-mono"
```

- [ ] **Step 2: Replace font imports in both layouts**

In `src/layouts/BaseLayout.astro` and `src/layouts/DevToolsLayout.astro`, replace these 7 lines:

```ts
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
```

with:

```ts
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
```

- [ ] **Step 3: Update family names in global.css**

Find all references:

```bash
rg -n '"Inter"|"JetBrains Mono"' src/styles/global.css
```

Replace each occurrence:
- `"Inter"` → `"Inter Variable"`
- `"JetBrains Mono"` → `"JetBrains Mono Variable"`

Keep fallback stacks unchanged (e.g., `"Inter Variable", system-ui, sans-serif`).

Also remove the static packages:

```bash
npm uninstall "@fontsource/inter" "@fontsource/jetbrains-mono"
```

- [ ] **Step 4: Build and verify font files**

```bash
npm run build && ls dist/_astro/*.woff2
```

Expected: exactly 2 woff2 files (one Inter Variable, one JetBrains Mono Variable), down from ~7+.

- [ ] **Step 5: Visual check**

`npm run preview` — body text renders Inter (not system fallback), code blocks render JetBrains Mono, headings at weight 800 look correct. Check light and dark themes. Stop preview.

- [ ] **Step 6: Commit**

```bash
git add package.json pnpm-lock.yaml src/layouts/BaseLayout.astro src/layouts/DevToolsLayout.astro src/styles/global.css
git commit -m "perf: switch to variable fonts, drop 7 static weight files"
```

---

### Task 5: Deduplicate theme JS into shared source

**Files:**
- Create: `src/scripts/theme.ts`
- Modify: `src/layouts/BaseLayout.astro:176-218`
- Modify: `src/layouts/DevToolsLayout.astro:79-106`

**Interfaces:**
- Produces: default-export string `themeScript` from `src/scripts/theme.ts` — plain JS source text defining `setTheme(allowDark)` and `initToggle()`; consumed via `<script is:inline set:html={...}>`.
- Constraint preserved: scripts stay `is:inline` so theme applies before first paint (no FOUC). A bundled module script would be deferred and cause a dark-mode flash — do not switch to a bundled `<script>`.

- [ ] **Step 1: Create shared source module**

Create `src/scripts/theme.ts`:

```ts
/**
 * Single source of truth for the theme bootstrap script. Injected verbatim
 * into both layouts' heads via <script is:inline set:html={...}> so it runs
 * before first paint (a bundled module script would defer past first render
 * and flash the wrong theme).
 *
 * `__ALLOW_DARK__` is replaced by each layout:
 *   - "true"  → respect localStorage + prefers-color-scheme (main site)
 *   - THEME_CONFIG.lightAndDark → dev-tools layout honours the config flag
 */
const themeScript = `
function setTheme() {
    var allowDark = __ALLOW_DARK__;
    var theme;
    if (!allowDark) {
        theme = "light";
    } else if (
        typeof localStorage !== "undefined" &&
        localStorage.getItem("theme")
    ) {
        theme = localStorage.getItem("theme");
    } else if (
        window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
        theme = "dark";
    } else {
        theme = "light";
    }

    document.documentElement.setAttribute("data-theme", theme);
    if (allowDark) {
        localStorage.setItem("theme", theme);
    }
}

function initToggle() {
    var toggle = document.getElementById("theme-toggle");
    if (toggle) {
        toggle.addEventListener("click", function () {
            var current = document.documentElement.getAttribute("data-theme");
            var next = current === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", next);
            localStorage.setItem("theme", next);
        });
    }
}

setTheme();
initToggle();
document.addEventListener("astro:after-swap", setTheme);
document.addEventListener("astro:page-load", initToggle);
`;

export default themeScript;
```

- [ ] **Step 2: Replace BaseLayout script block**

In `src/layouts/BaseLayout.astro`, delete the entire `<script is:inline>...</script>` block covering lines 176–218 (`setTheme` through the `astro:page-load` listener), and replace with:

Frontmatter addition (with other imports):

```ts
import themeScript from "../scripts/theme.ts?raw";
```

Markup (same position where the old block sat, inside `<head>`):

```astro
        <script is:inline set:html={themeScript.replace("__ALLOW_DARK__", "true")}></script>
```

(`"true"` preserves current BaseLayout behavior: main site always allows dark mode regardless of `THEME_CONFIG.lightAndDark`.)

- [ ] **Step 3: Replace DevToolsLayout script block**

In `src/layouts/DevToolsLayout.astro`, delete the `<script is:inline define:vars={{ allowDark: THEME_CONFIG.lightAndDark }}>...</script>` block (lines 79–106) and replace with:

Frontmatter addition:

```ts
import themeScript from "../scripts/theme.ts?raw";
```

Markup:

```astro
        <script is:inline set:html={themeScript.replace("__ALLOW_DARK__", String(THEME_CONFIG.lightAndDark))}></script>
```

Note: `THEME_CONFIG.lightAndDark` must serialize to a bare literal (`true`/`false`); `String()` guarantees that inside the generated JS.

- [ ] **Step 4: Build and verify injection**

```bash
npm run build
grep -c "function setTheme" dist/index.html dist/dev-tools/index.html
grep -c "__ALLOW_DARK__" dist/index.html || echo "placeholder fully replaced"
```

Expected: `1` occurrence in each layout's HTML; zero remaining `__ALLOW_DARK__` placeholders anywhere in `dist/`.

- [ ] **Step 5: Manual verification**

`npm run dev` — on the main site: toggle dark/light, reload (choice persists), navigate between pages (no flash). On a dev-tools page: cold-load in dark OS preference shows dark immediately. Stop server.

- [ ] **Step 6: Commit**

```bash
git add src/scripts/theme.ts src/layouts/BaseLayout.astro src/layouts/DevToolsLayout.astro
git commit -m "refactor: single-source theme bootstrap script shared by both layouts"
```

---

### Task 6: Wire up reading time on posts

**Files:**
- Create: `src/assets/icons/Clock.svg`
- Modify: `src/types/display.ts` (add optional field to `ListingItem`)
- Modify: `src/utils/adapters.ts:23-26` (`ListingEntry` type)
- Modify: `src/components/ui/BaseItemCard.astro`
- Modify: `src/layouts/BaseListing.astro:53-56`
- Modify: `src/layouts/BaseDetail.astro`

**Interfaces:**
- Consumes: `getReadingTime(text: string): number` from `src/utils/readingTime.ts` (existing, currently unused).
- Produces: `BaseItemCard` accepts optional `readingTime?: number`; `ListingItem`/`ListingEntry` gain optional `body`/`readingTime` fields.

- [ ] **Step 1: Add Clock icon**

Existing icons are stroke-based SVGs in `src/assets/icons/*.svg` (glob-loaded, filename = icon name). Create `src/assets/icons/Clock.svg` (lucide clock, matches existing stroke style):

```svg
<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
```

Verify wired automatically:

```bash
npm run build 2>&1 | rg -i "unknown icon" || echo "icon ok"
```

- [ ] **Step 2: Extend types**

In `src/types/display.ts`, add to the `ListingItem` interface:

```ts
    readingTime?: number;
```

In `src/utils/adapters.ts`, extend the `ListingEntry` type (line 23-26) so collection entries with bodies are assignable:

```ts
export type ListingEntry = {
    id: string;
    data: ListingData;
    body?: string;
};
```

Note: `getListingItem` itself is untouched — it reads only `entry.data`. The reading-time value is attached by callers (Step 3), not by the adapter.

- [ ] **Step 3: Display on cards**

In `src/components/ui/BaseItemCard.astro`:

Add to `interface Props`:

```ts
    readingTime?: number;
```

Extend destructuring:

```ts
const { title, href, description, date, authors, extraInput, tags, externalUrl, draft, links = [], readingTime } = Astro.props;
```

In the `card-meta` div, after the `{extraInput && (...)}` block, add:

```astro
            {readingTime !== undefined && (
                <span class="flex items-center gap-2">
                    <Icon name="Clock" size={24} />
                    <span>{readingTime} min read</span>
                </span>
            )}
```

In `src/layouts/BaseListing.astro`, update the card-rendering map (lines 53–56):

```astro
                {group.items.map((entry: ListingEntry) => {
                    const item = getListingItem(entry);
                    const readingTime =
                        collection === "posts" && typeof entry.body === "string"
                            ? getReadingTime(entry.body)
                            : undefined;
                    return <BaseItemCard {...item} readingTime={readingTime} href={withBase(`/${collection}/${entry.id}`)} />;
                })}
```

Add to BaseListing imports:

```ts
import { getReadingTime } from "../utils/readingTime";
```

- [ ] **Step 4: Display on detail header**

In `src/layouts/BaseDetail.astro`, after the existing `meta.push` calls (after line 32), add:

```ts
if (collection === "posts") {
    meta.push({ label: "Read time", value: `${getReadingTime(entry.body ?? "")} min read`, icon: "Clock" });
}
```

Add to imports:

```ts
import { getReadingTime } from "../utils/readingTime";
```

- [ ] **Step 5: Verify**

```bash
npx astro check 2>&1 | tail -2
npm run build
grep -o "[0-9]* min read" dist/posts/index.html | head -3
grep -c "min read" dist/posts/hello-world/index.html
grep -c "min read" dist/talks/index.html || echo "talks clean"
```

Expected: 0 errors; post listing shows "N min read"; post detail header shows it; talks listing has none.

- [ ] **Step 6: Visual check**

`npm run preview` — `/posts` cards and any post detail page show clock + minutes. Stop preview.

- [ ] **Step 7: Commit**

```bash
git add src/assets/icons/Clock.svg src/types/display.ts src/utils/adapters.ts src/components/ui/BaseItemCard.astro src/layouts/BaseListing.astro src/layouts/BaseDetail.astro
git commit -m "feat: show reading time on posts (listing cards + detail header)"
```

---

### Task 7: End-to-end verification

**Files:** none modified (verification only).

- [ ] **Step 1: Full gates green**

```bash
npx astro check 2>&1 | tail -2
npm run build 2>&1 | tail -2
```

Expected: `0 errors`; `[build] Complete!`.

- [ ] **Step 2: Compare against audit baseline**

| Metric | Before | Target |
|---|---|---|
| `dist/index.html` bytes | 106023 | < 40000 |
| TS errors | 52 | 0 |
| woff2 files | 7+ | 2 |
| KaTeX CSS on homepage | present | absent |

```bash
wc -c dist/index.html
ls dist/_astro/*.woff2 | wc -l
grep -c katex dist/index.html || echo "0"
```

Record actuals in the task summary.

- [ ] **Step 3: Smoke test all sections**

`npm run preview`, then visit: home, /posts, one post (math renders, min read shown), /projects, /publications, /talks, /teaching, tags page, CV page, one dev-tools page (theme persists), 404 page. Light/dark toggle everywhere. Stop preview.

- [ ] **Step 4: Final commit (if any stragglers)**

```bash
git status --short
```

Expected: clean tree. If dirty, review and commit leftovers with an accurate message.
