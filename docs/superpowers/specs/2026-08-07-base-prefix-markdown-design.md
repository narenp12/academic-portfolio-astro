---
design date: 2026-08-07
topic: root-relative base prefix for markdown images
owner: narenprax
status: approved
---

# Design: Auto-prefix `base` onto root-relative URLs in Markdown

## Problem

The site deploys under a subpath via `base: '/academic-portfolio-astro'` in
`astro.config.mjs`. Explicit links and assets in `.astro` templates already resolve
correctly through the `withBase()` helper (`src/utils/base.ts`). But **inline**
root-relative URLs written inside content `.md` files are rendered directly by
remark/rehype and are **not** rewritten, so e.g.

```md
![Theseus mouse](/images/placeholder.svg)
```

emits an `<img src="/images/placeholder.svg">` that 404s on the deployed subpath
(it points at the host root, bypassing the base).

Goal: let an author edit `.md` files using plain root-relative paths
(`/images/foo.svg`) and have the site prefix the base automatically — no
per-file markup.

## Scope

- **In**: inline `![...](/images/x)` images and root-relative links `[text](/page)`
  inside all `.md` content collections (posts, projects, publications, talks,
  teaching, bio, cv).
- **In**: no-op when `base === '/'` (plain root deployment).
- **Not in**: `background-image` / `url()` inside markdown (content has none).
- **Unchanged**: frontmatter `image:` already flows to `ogImage` via `withBase`
  (verified earlier). `.astro`-template `<Image src>` already uses `withBase`
  (`LeftSidebar.astro`, og image, favicons).

## Approach (selected: A — custom rehype plugin)

A small `unified`/rehype plugin, registered alongside the existing
`remark-math` / `rehype-katex` plugins in `astro.config.mjs`.

### New file: `src/rehype/rehype-base-prefix?` (implementation)

A plugin factory: `rehypeBasePrefix(options) => (tree) => void`, where
`options = { base: string }`.

- Hand-rolled recursive walker over the AST (`node.children`), no new
  dependency (`unist-util-visit` omitted on purpose).
- For every element with `tagName === 'img'` and a `src` that **starts with `/`**,
  skip if it matches any of:
  - `//` (protocol-relative),
  - `http:`/`https:` (absolute),
  - `data:` (inline image),
  - already prefixed with `base`.
  Otherwise rewrite `src = base + src`.
- Same guard and rewrite for `a` elements whose `href` starts with `/`.
- If `base === '/'` or falsy, return the tree unchanged.

Normalization detail: strip any trailing slash from `base` before concatenating
so `base + src` never yields `//`. This mirrors the existing `withBase()` join.

### File format

`.mjs` (ESM) chosen over `.ts` so `astro.config.mjs` (also ESM) can import it
without TypeScript load/transform concerns at config time.

`astro.config.mjs` change:

```js
import rehypeBasePrefix from './src/rehype/rehype-base-prefix.mjs';
// ...
rehypePlugins: [rehypeBasePrefix, rehypeKatex,
       // note: rehypePlugins is an ARRAY of plugins; existing is [rehypeKatex]
                    ],
```

Exact registration:
`rehypePlugins: [rehypeKatex, [rehypeBasePrefix, { base: '/academic-portfolio-astro' }]]`

`base` is passed explicitly (config already hardcodes `/academic-portfolio-astro`; keeping it in one place, the config). Future-proof: read from the same `base` value the config uses (extract to a shared const in the config file so it can't drift).

## Data flow

`astro.config.mjs` (register + pass `base`) → remark parses md → other rehype
plugins (katex etc.) → `rehype-base-prefix` rewrites `/...` srcs/hrefs → HTML
 output. Build and SSR dev both run this pipeline.

## Error handling

- No-op plugin shapes: absolute URLs, data URIs, protocol-relative, already-prefixed, or `base === '/'`.
- No logging needed; transformation is data-independent.

## Testing / verification

- `npm run build` succeeds (56 pages).
- `rg 'src="[^"]*placeholder[^"]*"' dist/projects/thesus-mouse/index.html`
  now emits `src="<site>/images/placeholder.svg"` (with the base) rather than
  a bare root `/images/placeholder.svg`.
- Spot-check one `.md` with a root-relative link `[...](/something)` renders
  with base.
- No regression: existing nav/avatar/og-image output still base-prefixed.

## Non-goals

- No Astro `Image`/`getImage` responsive pipeline (explicitly out of scope — user
  chose URL-fix only).
- No per-content-file config.

## Out of scope follow-ups (not part of this change)

- Consider a remark plugin instead of rehype is possible; rejected because
  rehype sees final elements and covers raw-HTML `<img>` written in markdown too.
  Decision is rehype.