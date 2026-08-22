---
title: "A Bayesian approach to play prediction"
description: "Contributed talk on predicting NFL route concepts before the snap, and the defensive play-calling question that motivated it."
date: "2024-12-01"
event: "Bruin Sports Analytics Showcase, UCLA — Los Angeles, CA"
external_url: "https://github.com/narenp12/my_work/blob/main/Undergraduate/BSA_Football_Research/BSA_Football_Research_Slides.pdf"
links:
  - label: Slides
    href: "https://github.com/narenp12/my_work/blob/main/Undergraduate/BSA_Football_Research/BSA_Football_Research_Slides.pdf"
  - label: Write-up
    href: "/projects/bsa-football-research/"
    external: false
tags:
  - Sports analytics
  - Bayesian statistics
---

Contributed talk, presented December 2024 at the Bruin Sports Analytics Showcase.

The question is what a defense should call in the two-minute drill, which decomposes into
predicting the route the offense is about to run and estimating the EPA of the resulting play.
The talk covers the naive Bayes route classifier, chosen over tree-based alternatives because
the accuracy gain did not justify the loss of interpretability, despite the independence
assumption being plainly violated. It reached 0.3817 accuracy against a 0.1613 no-information
rate, and the finding that the defense's own alignment is among the strongest pre-snap signals
of what the offense will run against it.

Full write-up, including the XGBoost EPA model and the quarterback clustering:
[Defensive play calling in clutch time](/projects/bsa-football-research/).
