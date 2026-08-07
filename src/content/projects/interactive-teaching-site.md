---
title: "Interactive statistics teaching site"
description: "Distribution explorers with live in-browser Python, a Rust-backed free-text grader, and a three-stage CI gate."
date: "2026-01-01"
external_url: "https://www.naren-p.com/"
tags:
  - Software
  - TypeScript
  - Rust
  - Teaching
---

[naren-p.com](https://www.naren-p.com/) is an interactive statistics teaching site built with
Astro, TypeScript, and Rust. The premise is that a static plot of a distribution teaches less
than one a student can move — so the site turns textbook statistics into manipulable objects,
and where a snippet is worth running, runs it in the browser instead of printing it.

## Distribution explorers

Each explorer is a D3-driven visualization of a distribution with its parameters exposed as
sliders, so the shape responds as the student changes α, β, or σ. They are registered through a
metadata registry (`stat-components-registry.ts`) rather than hardcoded, which is what makes
adding a new one a matter of writing the component and registering it.

Two shared abstractions carry most of the boilerplate: a slider-delegation layer that attaches
one listener per explorer rather than one per input, and shared curve-sampling helpers
(`continuousPoints()` / `discretePoints()`) so every explorer samples its curve the same way.
Extracting the duplicated definition-block toggle logic into one module cut the cost of a new
explorer by roughly 60%.

## Live Python in the browser

`CodeRunner` embeds an editable Python snippet that actually executes, via a Pyodide web
worker — the interpreter runs off the main thread, so a slow cell does not freeze the page.
It is the default way to add a snippet to a new log or project entry, preferred over a static
fenced block whenever the code is Python and worth running.

## The free-text grader

The site asks students to explain results in their own words, which means grading free text
without a server round trip. A Rust crate (`why-eval-prep`) prepares a corpus from canonical
answers at build time, and the in-browser grader scores a student's explanation against
on-device WASM embeddings. Nothing leaves the machine and there is no API key to hold. The
build step is explicit — `pnpm run build:why-eval` regenerates the artifacts after any
canonical answer changes, and CI runs it as the first step of the pipeline so stale artifacts
fail the build rather than shipping.

## Content tooling

An interactive CLI wizard (`pnpm run new`) scaffolds a log or project entry, prompting for
collection, title, slug, description, topic, and tags, registering any new tag in the central
config automatically, and writing the file as a draft. It also accepts piped input for
automation. A content-drift validator checks the index against the collections so the two
cannot silently disagree.

## CI

Three groups run on every push, each mapping to one job in the workflow, so a check added to a
group is picked up with no workflow edit:

- **`ci:checks`** — artifact freshness, Rust build, design tokens, TypeScript (`astro check`),
  Biome lint, dependency audit
- **`ci:build-test`** — production build, `dist/` validation, Vitest units, why-eval tests,
  content-drift check
- **`ci:e2e`** — Playwright mobile and tablet snapshots, web-worker suites

Security checks sit deliberately outside that path-filtered pipeline: gitleaks scans the full
git history on every push to `main`, on every PR, and weekly, because a secret can land in a
doc as easily as in source. Semgrep runs alongside it but does not gate CI — its version is
pinned while its rulesets resolve from the registry at scan time, so an upstream rule change
can turn it red with no commit behind it. Accessibility is enforced rather than assumed:
axe-core checks every page against WCAG 2 A and AA.

Other hardening: a strict CSP with no inline and no third-party scripts, Socket.dev supply-chain
scanning, and lockfile-integrity validation.

## Materials

- [Live site](https://www.naren-p.com/) — the explorers, logs, and lessons described above
- [Beta-binomial log](https://www.naren-p.com/logs/beta-binomial-model) — a worked example of a
  distribution explorer with a live prior/posterior update
- Source is private. [`figure-gate`](/projects/figure-gate/) is the piece of the same authoring
  toolchain that was extracted and released.

