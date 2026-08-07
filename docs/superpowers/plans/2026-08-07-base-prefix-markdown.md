# Base-Prefix Markdown Images Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Auto-prefix the configured `base` onto root-relative URLs (`/images/x`, `/page`) written inline in content `.md` files, so authors edit plain paths with no per-file markup.

**Architecture:** A small custom rehype plugin walks the rendered HTML AST and rewrites root-relative `img[src]` / `a[href]` with the base prefix, skipping absolute/protocol-relative/data URIs and already-prefixed values. Registered in `astro.config.mjs` alongside `rehype-katex`.

**Tech Stack:** Astro 7, rehype/unified AST, ESM (`./src/rehype/*.mjs`), no new npm dependencies. Verification via `npm run build` + `rg` on `dist/`.

## Global Constraints

- `base` value is `/academic-portfolio-astro` (defined once in `astro.config.mjs`).
- Plugin file format: `.mjs` (ESM), so `astro.config.mjs` imports it without TS transform at config time.
- `src/rehype/` directory does not exist yet — create it.
- NO new npm dependencies (hand-rolled AST walker, no `unist-util-visit`).
- Skip rewriting: absolute (`http:`, `https:`), protocol-relative (`//`), `data:` URIs, and any path already prefixed with base.
- No-op when `base === '/'` or falsy.
- Do NOT modify `withBase()` or any existing `.astro` template.

---

### Task 1: Create the rehype plugin and register it

**Files:**
- Create: `src/rehype/rehype-base-prefix.mjs`
- Modify: `astro.config.mjs` (import + register)

**Interfaces:**
- Produces: named export `rehypeBasePrefix` — plugin factory `(options) => (tree) => tree` where `options = { base: string }`.

- [ ] **Step 1: Create the plugin file**

`mkdir -p src/rehype`

`src/rehype/rehype-base-prefix.mjs`:
```js
// Rewrites root-relative /... src/href on img/a nodes in a hast tree,
// prefixing the site `base` so content markdown resolves on subpath deploys.

function baseUrl(url, base) {
  if (!url || !url.startsWith("/") || url.startsWith("//")) return url;
  if (/^[a-z]+:/i.test(url)) return url; // absolute scheme (http:, https:, data:)
  const cleanBase = (base || "").replace(/\/+$/, "");
  if (!cleanBase || cleanBase === "") return url; // root deploy / base missing
  if (url.startsWith(cleanBase + "/")) return url; // already prefixed
  return url === "/" ? cleanBase + "/" : cleanBase + url;
}

function rehypeBasePrefix(options = {}) {
  const base = options.base || "";
  function walk(node) {
    if (!node || typeof node !== "object") return;
    const p = node.properties;
    if (node.tagName === "img" && p && p.src) p.src = baseUrl(p.src, base);
    else if (node.tagName === "a" && p && p.href) p.href = baseUrl(p.href, base);
    if (Array.isArray(node.children)) for (const c of node.children) walk(c);
  }
  return (tree) => {
    if (base) walk(tree);
    return tree;
  };
}

export { rehypeBasePrefix };
```

- [ ] **Step 2: Register in `astro.config.mjs`**

Add import at top (insert alongside other imports):

```js
import rehypeKatex from 'rehype-katex';
import { rehypeBasePrefix } from './src/rehype/rehype-base-prefix.mjs';
```

Replace the `markdown` block:

```js
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [
      rehypeKatex,
      [rehypeBasePrefix, { base: '/academic-portfolio-astro' }],
    ],
  },
```

- [ ] **Step 3: Rebuild and verify inline markdown images get prefixed**

Run: `npm run build`

Expected: build succeeds (56 pages).

Then:
```bash
rg -o 'src="[^"]*placeholder[^"]*"' dist/projects/thesus-mouse/index.html
```

Expected: `src="/academic-portfolio-astro/images/placeholder.svg"` (NOT bare `/images/placeholder.svg`).

- [ ] **Step 4: Verify no regressions (absolute URL + nav links intact)**

Run:
```bash
rg -o 'og:image" content="[^"]*"' dist/index.html
rg -c 'href="/academic-portfolio-astro/' dist/index.html
```

Expected: og:image is still `https://rubzip.github.io/academic-portfolio-astro/me.jpg` (unchanged — absolute scheme + fully-prefixed so `baseUrl` passes through); nav `href`s still base-prefixed (count > 0).

- [ ] **Step 5: Commit**

```bash
git add astro.config.mjs src/rehype/rehype-base-prefix.mjs
git commit -m "feat: auto-prefix base onto root-relative markdown urls"
```

---

## Self-Review

- **Spec coverage:** Plugin creation + registration (Task 1), passthrough guards (`baseUrl`), no-op on root `base`, already-prefixed skip, no new deps — all covered.
- **Placeholder scan:** No TBD/TODO; every step has concrete code/commands.
- **Type consistency:** Named export `rehypeBasePrefix` matches the registration import; `baseUrl` referenced before/after consistently.