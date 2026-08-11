---
title: "Power, projects, and prediction for the Texas grid"
description: "Three disconnected Texas public feeds resolved into one geolocated map of the power buildout, with a calibrated classifier scoring each project's lifecycle stage and momentum."
date: "2026-08-08"
external_url: "https://github.com/alextio/CandidateAIHackathon"
links:
  - label: Write-up
    href: "https://www.naren-p.com/projects/texas-grid-power-project-discovery"
tags:
  - Competition
  - Machine learning
  - Python
  - Spatial statistics
---

The Texas interconnection queue holds roughly 2,000 projects in the raw feed. Most are never
built, and the feed itself does not say which ones are actually moving. The information that
would answer that is real, public, and split across three systems that share no project
identifier. This pipeline pulls all three, resolves them into single projects pinned on a map of
Texas, and scores how far along each one is and whether it is still moving.

Built with a team over a Saturday at the Candid Energy + AI Hackathon in Houston, August 2026.

## The three sources

Texas-only, all public. Each is stored with a raw JSONB catch-all plus dated snapshots, so the
history is queryable rather than overwritten on refresh.

- **ERCOT** — the Generator Interconnection Status report, parsed into normalized projects and
  filtered to energy and data-center-relevant technology (gas, battery). Monthly snapshots give
  about 12 months of history.
- **TCEQ** — New Source Review air permits from the Socrata API, as dated project events. A
  permit moving through TCEQ generally means a queue project heading toward construction.
- **PUCT** — filing metadata from the Interchange docket route, normalized into milestone
  events. The only source with no API: the docket page is server-rendered ASP.NET, so its single
  HTML table is parsed with the stdlib parser.

## Resolving a project

The three feeds name the same project differently at each stage — often under an owning LLC — so
the first task is deciding which records are the same thing. Links are made on a token-set
Jaccard index over the normalized name, gated by county: candidate pairs are blocked within
counties, which keeps the name match from fusing two unrelated projects that happen to share a
word. PUCT filings carry no county and so match on name alone, at a higher threshold.

Every link is tagged `resolved` / `review` / `unresolved` rather than silently accepted, which
is what makes a human pass over the doubtful ones possible at all.

No feed carries coordinates. Every project gets a pin from its county centroid (all 254
counties), and projects matched to EPA's Facility Registry Service by TCEQ RN number get real
site coordinates — 1,072 of 2,000 permits in the reference run.

## Stage and momentum

The queue tells you a project exists, not how far along it is. There is no labeled dataset for
lifecycle stage, so a deterministic rule table reads ERCOT milestone columns and writes weak
labels; a multinomial logistic regression then learns over 8 stages (concept → FEL1 →
FEL2/pre-FEED → FEED → interconnection agreement → FID → construction → COD).

Three things sit on top of the raw prediction:

- **Calibrated probabilities** via temperature scaling, so 0.7 means roughly 7 in 10 of those
  predictions are right.
- **A stage range instead of a point**, from split conformal prediction — "between FEED and FID,"
  covering the truth at least 90% of the time.
- **Momentum**, a Theil-Sen slope of projected COD against report date. A slip rate near +1.00
  means the finish line recedes exactly as fast as the calendar advances; 0.00 means the date is
  holding and the project is closing on it. A project "18 months from COD" for three years
  running is stalled, not early-stage, and only the slope separates those two.

The median-of-pairwise-slopes estimator is the point: one wild COD revision cannot set the
trend.

## What the numbers do and do not say

A reference run over 6 ERCOT monthly reports (6,815 rows, 1,238 projects) plus 2,000 TCEQ
permits gives macro F1 0.83, QWK 0.98, ECE 0.012, and conformal coverage 0.974. Only macro F1 is
persisted by the pipeline; the other three are read off that run's training report and will move
a little on rerun.

Agreement with the rules is reported, but the rules wrote the weak labels — so accuracy against
them is not independent evidence that the rules are right. Three of the eight stages (concept,
FEL1, construction) have no source behind them and are never predicted. FID is thin: 8 labels,
per-class F1 0.29. An individual FID call is a lead to check, not a finding.

## The demo

A dark MapLibre map of Texas, one pin per project, colored by furthest stage reached — slate for
queued, amber for permitting, blue for regulatory, green for approved. A pin opens the merged
multi-source event timeline, linked permits, milestone checklist, capacity/fuel/technology, days
in queue, and the entity-match confidence. One `GET /map` endpoint feeds all of it, returning
GeoJSON the map renders directly.

A narrated screen recording of the map, filters, and a project dossier is on the
[write-up page](https://www.naren-p.com/projects/texas-grid-power-project-discovery), with
captions and a full transcript.

## Status

Source is public. The obvious extensions are coverage of the rare stages, a wider set of
sources, and a reading of the momentum and confidence numbers that does not require knowing what
conformal coverage is.
