---
title: "Defensive play calling in clutch time"
description: "XGBoost, naive Bayes, and k-means on NFL two-minute-drill defense — predicting EPA, route concepts, and quarterback archetypes."
date: "2024-12-01"
external_url: "https://github.com/narenp12/bsaResearch-NP"
links:
  - label: Slides
    href: "https://github.com/narenp12/my_work/blob/main/Undergraduate/BSA_Football_Research/BSA_Football_Research_Slides.pdf"
tags:
  - Coursework
  - Sports analytics
  - XGBoost
---

What strategies can defensive play callers use to maximize defensive EPA in clutch time? The
question is easy to state and hard to model, because a defensive call in the final two minutes
depends on the situation, on what the offense is about to run, on the fifty-eight minutes that
came before, and on which quarterback is standing behind center. This project decomposed the
question into those sub-problems and attacked each with a separate model.

Bruin Sports Analytics research project, Fall 2024. Presented at the BSA Showcase in December
2024 as "A Bayesian Approach to Play Prediction."

## Definitions

**Clutch time** is the two-minute drill — 120 seconds remaining — with a point differential of
eight or fewer, so a single score still decides the game.

**EPA** is expected points added. Expected points is the average number of points a drive
yields from a given field position, down, and distance; EPA is the change in that quantity
across a single play. A play starting at your own 35 (EP ≈ 0.5) that gains 30 yards to the
opponent's 35 (EP ≈ 2.5) is worth EPA = 2.

## Data

Two nflverse sources:

- **Play-by-play** — formation, pressure, and coverage type. Restricted to 2018–2023, because
  rule changes before that window produced materially different play styles.
- **Comprehensive game data** — 1999–2024, 372 columns, supplying EPA and within-game
  timestamps.

Coverage data lives almost entirely in the first source, which is why it drives most of the
modeling despite the shorter window.

## Model 1 — XGBoost for EPA

A regression predicting passing EPA against all coverages, given a situation and a targeted
route, fit only on plays inside the clutch-time window. XGBoost was chosen for its handling of
mixed, correlated tabular features without heavy preprocessing.

Features split three ways:

| Situational | Defensive | Offensive |
|---|---|---|
| Points down by (0–8) | Defenders in box | Pass length (short/long) |
| Down | Pass rushers | Pass location (left/middle/right) |
| Distance to first down | Time to throw | Out of bounds |
| Yardline | QB pressured | No huddle |
| Timeouts left | Coverage played | Route targeted |
| Seconds remaining (0–120) | | |

Performance against mean and median baselines:

| Metric | Model | Mean baseline | Median baseline |
|---|---|---|---|
| MAE | 0.782 | 1.885 | 1.908 |
| MSE | 1.472 | 0.904 | 0.892 |
| RMSE | 1.213 | — | — |
| R² | 0.207 | 0.0 | −0.012 |

MAE is less than half the baseline, which is the result that matters for play calling — the
model is meaningfully closer on a typical play. R² of 0.207 is low in absolute terms and honest
about the ceiling: single-play EPA is dominated by variance no pre-snap feature set can reach.
A Streamlit app wraps the model so a scenario can be entered and scored interactively.

The important caveat is structural: the model evaluates a play in a vacuum. It carries no state
from the preceding fifty-eight minutes of the game.

## Model 2 — Bayesian route classifier

The EPA model takes the targeted route as an input, so something has to predict it. This
classifier assigns a route concept to a play *before the snap*, trained on a random subset of
2018–2023 plays via Next Gen Stats.

Naive Bayes was chosen over tree-based alternatives. The accuracy gain from the more complex
models was marginal, and did not justify giving up interpretability — even though the
independence assumption is clearly violated by these features.

- Accuracy: 0.3817 on held-out data
- No-information rate: 0.1613
- p (accuracy > NIR): < 2.2 × 10⁻¹⁶

Roughly 2.4× the no-information rate across a multiclass problem. Predictors in order of
importance: team of possession, defensive personnel, defensive coverage, offensive formation,
offensive personnel — the defense's own alignment is among the strongest signals of what the
offense will run against it.

A Bayesian network was also fit as a joint-probability approach: split by scenario, find
regressor weights, then predict, over play type, seconds remaining, win probability, and down
and distance. R² was unreliable in this formulation.

## Model 3 — Quarterback clustering

Neither model above accounts for who is throwing the ball. Rather than add a categorical with
one level per quarterback, quarterbacks were clustered into archetypes to reduce complexity
while retaining quality, style, and mobility.

- **Style** — attempts/game, aggressiveness %, time to throw, intended air yards per attempt
- **Mobility** — rushing yards per attempt, yards per game, TD/game, attempts/game
- **Quality** — QBR

Data was scaled and outliers removed, then k-means with the number of clusters chosen by the
elbow method, and PCA used for visualization. The result was six style clusters (gunslingers,
quick short passers, dual-threat playmakers, among others) and four mobility clusters
(scramblers, not mobile, low-usage and high-usage dual-threats). Both counts are probably
larger than necessary and could be reduced.

## Challenges

Play-by-play data lacks sufficient route-concept logging, which caps the classifier regardless
of model choice. Rarely used routes are hard to predict in crunch time — though their rarity
also makes that unpredictability less costly. Handling the time-series structure of within-game
data was a persistent difficulty.

## Where it was left

The three models solve separate sub-problems and were not yet merged into one deliverable.
Planned next steps: chain them so a user enters a scenario and receives a prediction end to end;
incorporate quarterback passing-location tendencies, time to throw, pressure resistance, and
QBR; use the quarterback clusters to sharpen both route classification and EPA prediction; and
cluster defensive tendencies the same way.

## Materials

- [Project code](https://github.com/narenp12/bsaResearch-NP) — cleaning pipeline, XGBoost model,
  and the Streamlit scenario app
- Data: nflverse [play-by-play](https://github.com/nflverse/nflverse-data/releases/tag/pbp) and
  [participation](https://github.com/nflverse/nflverse-data/releases/tag/pbp_participation)
  releases

