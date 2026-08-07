---
title: "Effect of exercise on endorphin levels"
description: "Randomized basic factorial design testing exercise type and age group against blood endorphin response, powered with G*Power and analyzed by ANOVA and Tukey HSD."
date: "2024-03-01"
links:
  - label: Slides
    href: "https://github.com/narenp12/my_work/blob/main/Undergraduate/Endorphins_and_Exercise/Endorphins_and_Exercise_Slides.pdf"
tags:
  - Coursework
  - Design of experiments
---

Beta-endorphins are chemicals produced by the nervous system to manage pain or stress, and the
literature establishes that most forms of exercise raise blood beta-endorphin levels after
thirty minutes. Two things it does not settle: which exercise raises them most, and whether the
effect is consistent across age groups. Since endorphins aid pain management, both questions
have a practical edge — if not all exercise is equally effective, that changes what you would
recommend to someone exercising for pain relief.

Design of experiments project (STATS 101B, UCLA) with Nathan and Tinn, Group T.

## Background

Schwarz and Kindermann document that endorphin response rises with exercise and that when
intensity reaches the anaerobic threshold, serum lactate elevates alongside it. Age is a
separate documented moderator of endorphin levels during exercise — which is what makes it
worth entering as a second factor rather than controlling away.

## Design

Randomized basic factorial design with two factors and their interaction:

- **Factor 1, exercise** — freestyle swim, outdoor run, strength training
- **Factor 2, age group** — 7–25, 26–50, 51+
- **Response** — difference in blood endorphin level, pg/mL (after minus before)
- **Held constant** — sex (male), city (Arcadia), duration (30 minutes)

Degrees of freedom: benchmark 1, exercise 2, age 2, interaction 4, error 189.

Holding sex, city, and duration constant buys internal validity at the cost of external
validity, and that trade is deliberate — the design is powered to detect an exercise effect
cleanly, not to generalize across populations.

## Sampling and power

Participants were recruited by age group and randomly assigned to one of the three exercises.
Sample size came from G*Power at 80% power, α = 0.05, and an effect size of 0.25, which
returned an estimate of 196; this was rounded up to 198 for a balanced design of 22
participants per cell across the nine cells.

Protocol per participant: measure baseline endorphins, perform the randomly assigned exercise
for 30 minutes, measure endorphins again. The recorded variables were name, age group, initial
endorphin level (pg/mL), exercise factor (`SWIM`, `RUN`, `STRETCH`), endorphin level after, and
the change.

## Analysis

Full and reduced ANOVA models were fit and compared to decide whether the interaction term
earned its four degrees of freedom, followed by Tukey HSD post-hoc comparison on the exercise
factor and a final linear model.

## Results

At α = 0.05, **exercise type is a significant predictor of endorphin change and age group is
not.** The Tukey HSD comparisons locate the effect: swimming and running both produce large
endorphin differences, while stretching produces a relatively small one. The conclusion is that
forms of exercise are not interchangeable for raising endorphins, and by extension not
interchangeable for pain management.

## Limitations and future work

Everything held constant is a question left unasked. The obvious extensions are the factors
this design fixed — whether sex is a significant variable for endorphin change, whether
location matters, and whether a participant's baseline level of physical activity moderates the
response.

## References

- Rokade, P. B. (2011). Release of endorphin hormone and its effects on our body and moods.
- Schwarz, L. and Kindermann, W. Changes in endorphin levels in response to aerobic and
  anaerobic exercise. *Sports Medicine*.
- Bender, T. The influence of physical and mental training on beta-endorphin level and pain
  receptors. *Stress and Health*.
- Gambert, S. R. Age-related changes in central nervous system beta-endorphin and ACTH.

## Materials

