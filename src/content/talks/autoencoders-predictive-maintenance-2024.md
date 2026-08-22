---
title: "Autoencoders for predictive maintenance"
description: "Internal seminar talk on sequential anomaly detection over second-resolution truck-sensor telemetry, and why reconstruction error is the alerting signal."
date: "2024-08-01"
event: "Halliburton technical seminar — Houston, TX"
links:
  - label: Write-up
    href: "/projects/autoencoder-anomaly-detection/"
    external: false
tags:
  - Industry
  - Deep learning
  - Machine learning
---

Internal seminar talk, presented August 2024 in Houston at the end of a machine learning and
data science internship at Halliburton.

The alerting problem is that failures worth catching are rare and not labeled, so a classifier
has nothing to learn from. Training a transformer autoencoder on normal operation instead and
alerting on reconstruction error turns the problem into one the available data can answer. The
talk covers the model, the validation split keeping training and evaluation periods
non-overlapping in time, the 92% precision on held-out data, and the Dask pipeline that
generated synthetic telemetry to clear a throughput bottleneck on CUDA-accelerated training.
Recall and the anomaly base rate are internal, so the precision figure should be read as
partial: on rare-event data it does not by itself establish how many failures the model
would have caught.

No public materials — the work and the data are internal. The method and its results are
written up at
[Transformer autoencoder for predictive maintenance](/projects/autoencoder-anomaly-detection/).
