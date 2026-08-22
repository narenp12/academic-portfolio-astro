---
title: "Transformer autoencoder for predictive maintenance"
description: "Reconstruction autoencoder over truck sensor streams, flagging anomalous readings in real time from reconstruction error."
date: "2024-09-30"
featured: true
tags:
  - Industry
  - Machine learning
  - Python
  - Deep learning
---

How do we identify potentially dangerous situations and act quickly, in real time? Equipment
maintenance saves money and reduces waste, but the case that matters most is preventing
accidents caused by equipment malfunction. Company trucks carry sensors; the question is how to
build an alert system that fires when a sensor reading is abnormal, early enough that someone
can inspect the equipment before something goes wrong.

Machine learning / data science internship, Halliburton, 2024. Presented internally as
"Autoencoders for Predictive Maintenance" at a Halliburton technical seminar in Houston,
August 2024.

## Why not a classical outlier rule

Classical statistics offers plenty of outlier definitions and any of them could be applied
here. The problem is scale and dimension: with this volume of sensor data arriving
continuously, a per-sensor threshold rule neither exploits the relationships between sensors
nor keeps up in real time. A learned model that compresses the joint behavior of all sensors at
once is a better fit for the alerting problem.

## The idea: a reconstruction autoencoder

An autoencoder is a neural network that takes high-dimensional input, compresses it into a
smaller representation, and then expands it back to the original size.

- **Encoder** — compresses the input. Given data with 500,000 dimensions, build a
  representation with 300.
- **Decoder** — reconstructs the original from that representation, going from 300 dimensions
  back to 500,000.

The obvious objection is that this looks pointless. Compression loses information, so the
output is a degraded copy of the input — why bother?

Because the output is not the point. The compressed representation — the bottleneck — is. The
compression forces the network to preserve whatever information is most important, and the
expansion exists so that the reconstruction can be compared against the original on the same
scale.

**That comparison is the anomaly detector.** Plot the reconstruction alongside the original and
look for large gaps. If the model has learned the important structure of normal operation and
still cannot reconstruct a reading accurately, that reading is unlikely to be typical. Large
reconstruction error is the alert signal.

The principle is easiest to see in its linear form: run PCA, keep one component, reconstruct,
and score each sample by squared reconstruction error. Normal points cluster low; a point
injected far off the principal axis lands well above the 95th percentile of the normal errors.
An [interactive version of that demo](https://www.naren-p.com/projects/autoencoder) runs in the
browser.

## Choosing the architecture

Autoencoders are architecture-agnostic — the encoder and decoder can be any network — so the
real decision was which network to use for what is fundamentally a time-series problem.

**LSTMs** are the conventional answer. As a form of RNN they mitigate the vanishing-gradient
problem of the plain RNN and use momentum to preserve both short- and long-term trends, which
is why they dominate time-series forecasting. For this data they were not viable: at this
volume, the sequential computation is too slow and too expensive.

**Transformers** were the choice instead. The attention mechanism captures long- and short-range
dependencies without processing the sequence step by step, so it parallelizes in a way an LSTM
cannot, and it handles large datasets at the speed the alerting use case needs. The
architecture comes from "Attention Is All You Need," originally for NLP and since carried over
to time-series forecasting; the [Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/)
from Harvard NLP is the readable version of that paper.

## Result

The transformer-based autoencoder, trained on a large volume of sensor readings, produced a
model that identifies outliers computationally efficiently enough to run against a live stream.

One problem remained. Confidence that a flagged reading is genuinely anomalous — rather than a
false positive — scales with how much normal behavior the model has seen, so training should
use as much data as possible. But the available training data does not fit in memory. That is
the problem the [data generator](/projects/data-generator/) was built to solve.

## Materials

- [Extended writeup](https://www.naren-p.com/projects/autoencoder), with a runnable PCA
  reconstruction-error demo
- Source is internal to Halliburton and not public.

