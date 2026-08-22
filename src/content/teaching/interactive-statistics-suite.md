---
title: "Interactive statistics educational suite"
description: "Distribution explorers a student can move, Python that runs in the browser, and a free-text grader that scores explanations on-device."
institution: "naren-p.com"
period: "2026 – present"
date: "2026-01-01"
external_url: "https://www.naren-p.com/"
tags:
  - Teaching
  - TypeScript
  - Rust
---

Built and maintained by me, 2026 – present. Live at [naren-p.com](https://www.naren-p.com/).

The premise is that a static plot of a distribution teaches less than one a student can move.
The suite turns textbook statistics into manipulable objects, and where a snippet is worth
running, runs it in the browser rather than printing it.

## The three teaching pieces

- **Distribution explorers** — D3 visualizations with the parameters exposed as sliders, so the
  shape responds as a student changes α, β, or σ. The
  [beta-binomial log](https://www.naren-p.com/logs/beta-binomial-model) is a worked example with
  a live prior-to-posterior update.
- **Live Python** — editable snippets that actually execute, through a Pyodide web worker. The
  interpreter runs off the main thread, so a slow cell does not freeze the page. This is the
  default way a Python snippet is added, in preference to a static code block.
- **A free-text grader** — students are asked to explain results in their own words, and the
  grader scores that explanation against on-device WASM embeddings prepared at build time by a
  Rust crate. Nothing leaves the student's machine and there is no API key involved.

## Accessibility is enforced, not assumed

axe-core checks every page against WCAG 2 A and AA in CI, alongside Playwright mobile and tablet
suites. A page that regresses on accessibility fails the build the same way a type error does,
which is the only version of this that survives contact with a deadline.

Engineering detail, from the CI stages and content tooling to the supply-chain gates, is written
up at [Interactive statistics teaching site](/projects/interactive-teaching-site/).
