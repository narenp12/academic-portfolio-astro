---
title: "Bayesian statistics module, upper-division course"
description: "Designing a Bayesian module for an upper-division course — expositions, diagrams, and per-student parameterized assignments."
institution: "Department of Statistics and Data Science, UCLA"
period: "June 2026 – present"
date: "2026-06-01"
tags:
  - Teaching
  - Consulting
  - Bayesian statistics
  - Python
---

Statistics Curriculum Consultant, UCLA, June 2026 – present.

I am designing a Bayesian statistics module for an upper-division UCLA course: lecture material,
worked estimation examples, and graded assignments, written so another instructor can teach them
without me. The module is in progress — one assignment is deployed, the rest is being written.

## What the material contains

Each method gets an exposition of its estimation approach and its assumptions, with diagrams of
estimator and posterior behavior. The bar I am writing to is that an instructor can teach the
method from the write-up alone, without reconstructing it from a reading list.

## Assignments that resist answer-sharing

Assignments are parameterized per student: variant parameters are hashed from each student
identifier, and answers are checked against known analytic results. Two students therefore do
not have the same numbers to copy, and a submission generated against someone else's variant
does not check out. Deployed so far: one test-backed Jupyter notebook assignment running in
Canvas.

## Toolchain

Diagrams are produced through an authoring toolchain I built for the module and then released
separately as [`figure-gate`](/projects/figure-gate/), which checks a built figure for
colorblind-safe color, composition, and type legibility at the size it actually prints. The
motivation was mundane and specific: a projected or printed statistical diagram fails in ways
that are invisible on the laptop it was authored on.
