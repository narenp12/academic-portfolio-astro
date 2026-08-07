---
title: "Premier League match uncertainty as a relegation signal"
description: "Shannon entropy of calibrated bookmaker odds as a relegation predictor — 22 seasons of Bet365 prices through a Bayesian hierarchical logistic model."
date: "2026-07-01"
draft: true
external_url: "https://github.com/narenp12/CSAS-Poster-Presentation-Idea"
tags:
  - Sports analytics
  - Bayesian statistics
  - R
---

Bookmakers price uncertainty. If a team's matches are consistently hard to call — week after
week, across a season — that regularity might carry information about the team beyond its
results. This tests that on 22 seasons of Premier League Bet365 odds.

Produced for the Connecticut Sports Analytics Symposium (CSAS) 2026.

## Method

Raw odds are not probabilities; they carry the bookmaker's margin. Each match's prices are
calibrated with the power method (Buchdahl 2019) via the `implied` package, then reduced to a
single Shannon entropy value per match. Those are aggregated to team-season features — mean
entropy and its variance — and fed into a hierarchical logistic regression with a random
intercept per season:

```
relegated ~ Bernoulli(p)

logit(p) = intercept + b1 * mean_entropy + b2 * entropy_variance + season_effect

season_effect ~ Normal(0, sigma_season)
```

Priors are weakly informative, chosen to regularize rather than steer: `b1, b2 ~ Normal(0, 1.5)`
on the logit scale, `sigma_season ~ Normal+(0, 1)`, `intercept ~ Normal(0, 2)`.

## Result

A one-standard-deviation increase in mean match entropy raises the odds of relegation by roughly
55%, with 100% posterior probability of a positive effect. The sign and rough magnitude survive
a prior sensitivity check.

## Layout

The pipeline is four Quarto notebooks, runnable top to bottom: clean 22 seasons into a
team-level panel, convert odds to probabilities, compute and visualize entropy, then fit the
model and inspect posteriors. `poster/` holds the CSAS poster, `paper/` the working paper.

Built with R, Quarto, brms on a Stan backend, tidyverse, and posterdown.
