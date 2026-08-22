---
title: "figure-gate"
description: "Mechanical gates for publication figures — colorblind-safe color, composition, and type legibility at print size, checked on the built figure."
date: "2026-07-22"
featured: true
external_url: "https://github.com/narenp12/figure-gate"
links:
  - label: "Archived"
    href: "https://doi.org/10.5281/zenodo.21784217"
  - label: PyPI
    href: "https://pypi.org/project/figure-gate/"
  - label: Docs
    href: "https://narenp12.github.io/figure-gate/getting-started/"
tags:
  - Software
  - Python
  - Accessibility
  - Reproducibility
---

`figure-gate` reads a **built** matplotlib figure and reports which gates it fails. It does not
style figures and does not draw them — prescriptive style sheets already do that well, and do it
before the figure exists. This checks the result, which is the only place some defects are
visible at all: a style sheet cannot know that your 6-point tick labels will be printed at 40%
scale in a two-column layout.

Written as the authoring toolchain for a graduate-level UCLA Bayesian statistics module, then
packaged and licensed for reuse outside it.

## The API

Three functions, one shape.

`audit(fig)` returns `(ok, rows)` — 21 rows, one per gate, each a `(label, status, detail)`
triple where `status` is `True`, `False`, or `"warn"`. `check(colors)` gates a palette on its
own in 5 rows and returns the same shape. `suggest(rows)` turns the rows that did not pass into
remedies, in the order the gates reported them.

Every threshold is a module-level constant you can read and change. Nothing is hidden behind a
config format.

```bash
uv add figure-gate          # or: conda install -c conda-forge figure-gate
```

```python
from figure_gate import check_figure as cf
```

That import line is 0.7.0 and later. Before it, the wheel put the modules at the top level of
site-packages and `import check_figure` was the line on both routes; 0.7.0 moved them into the
package, which is a break for anyone who installed rather than vendored. The PyPI and
conda-forge versions do not have to agree — conda-forge follows PyPI through the feedstock's
autotick bot, so for a while after a release the conda package is the release before it. Read
the badge before writing the import line.

Copying the files into your own project is the other supported route, and the one the docs
teach by default. Vendored, the import is `import check_figure` at every version.

Without installing anything:

```bash
git clone https://github.com/narenp12/figure-gate && cd figure-gate
python skill/scripts/check_palette.py "#E69F00,#56B4E9,#009E73" --pairs all
python skill/scripts/check_figure.py     # self-test on a broken figure
```

## What it checks

- **Color** — colorblind-safe palettes (Okabe-Ito, Viridis), and pairwise separation under
  simulated deuteranopia, protanopia, and tritanopia
- **Type** — legibility at the size the figure actually prints, not the size it was authored at
- **Composition** — the layout defects that survive a good style sheet

`examples/gallery.py` covers the harder forms. Writing those eleven examples found seven
defects in the checks themselves, which is the argument for keeping a gallery at all.

## Where it sits

SciencePlots and LovelyPlots give journal looks; tueplots and mpl_sizes give exact conference
sizing. On the accessibility side, matplotalt generates alt text, Chart4Blind converts a chart
image into an accessible one, and contrast reporters check colors in isolation.

Each of those acts before or beside the figure. None reads the built result and reports what it
fails, which is the only thing this does — so a style sheet and this are complementary: set
defaults with one, verify them with the other.

## API stability

The public API is every name without a leading underscore in `check_figure.py`,
`check_palette.py`, and `suggest_fixes.py`. Below 1.0, a minor bump may break it — 0.7.0 broke
the install path's import line. Every break is named in the changelog under its release
heading, and CI fails a pull request whose `## Unreleased` section does not name a symbol that
moved.

The row count is not part of the contract; the shape is.

## Contributing

New gates are welcome at the bar the project holds itself to: a test proving the gate fails on
a figure with that defect, a test proving it does not over-fire on the nearest legitimate case,
and a note naming the real failure that motivated it.

There is also an [Agent Skill](https://code.claude.com/docs/en/skills) wrapper that applies the
same checks when Claude Code builds a figure.

## Documentation

- [Getting started](https://narenp12.github.io/figure-gate/getting-started/) — install or
  vendor, the two settings that need your document's values, and the code to call
- [The gates](https://narenp12.github.io/figure-gate/gates/) — what each row measures, its
  threshold, and what a passing run does not mean
- [The style guide](https://narenp12.github.io/figure-gate/style-guide/) — the measurement
  behind each threshold, and the rules tried and reverted
- [Choosing a form](https://narenp12.github.io/figure-gate/choosing-a-form/) — the decision no
  styling rule rescues
- [API reference](https://narenp12.github.io/figure-gate/api/) — signatures and defaults,
  generated from the scripts when the site builds

## Materials

- [Source](https://github.com/narenp12/figure-gate) ·
  [CONTRIBUTING](https://github.com/narenp12/figure-gate/blob/main/CONTRIBUTING.md) ·
  [SECURITY](https://github.com/narenp12/figure-gate/blob/main/SECURITY.md)
- [PyPI](https://pypi.org/project/figure-gate/) ·
  [conda-forge](https://anaconda.org/conda-forge/figure-gate)
- Archived on Zenodo — cite
  [10.5281/zenodo.21784217](https://doi.org/10.5281/zenodo.21784217) for any version, or
  [10.5281/zenodo.21784218](https://doi.org/10.5281/zenodo.21784218) to pin v0.7.0

**v0.7.0** · MIT · Python ≥ 3.11
