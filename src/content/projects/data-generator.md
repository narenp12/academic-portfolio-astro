---
title: "Out-of-memory data generator"
description: "Dask-backed batch generator that trains on datasets larger than memory, scaling an existing Keras framework past 10× its tested size."
date: "2024-12-23"
tags:
  - Industry
  - Machine learning
  - Python
---

When training a machine learning model you want as much data as possible. What happens when the
training data is too large to fit in memory? The default answer — use as much as fits and stop
there — throws away exactly the data that would reduce false positives in the
[anomaly detector](/projects/autoencoder-anomaly-detection/) this was built to support.

Machine learning / data science internship, Halliburton, 2024.

The goal: split a large dataset into manageable chunks, create and label small batches from
them, and feed the model one batch at a time without overwhelming memory — while tracking how
the batches are created, so the process stays accurate and transparent.

## Starting framework and its two problems

The starting point was the well-known data generator framework by Afshine and Shervine Amidi,
which uses TensorFlow and Keras with a custom `DataGenerator` class to split files and yield
batches. Two problems surfaced when applying it to production-scale data:

1. **It does not scale.** It works well around the size it was tested at — roughly 65,000
   rows — and performance drops off well before the sizes in question.
2. **The split is a black box.** The framework starts from files that have already been split
   into observations. It shows what happens after splitting, not how the splitting is done,
   which is the part that has to change at scale.

## Dask

Dask is a Python library for parallel computing that scales Pandas-based code to larger
datasets. It builds a lazy task graph — tracking what computations need to happen and
scheduling them across available CPU cores only when `.compute()` is called explicitly — which
is what makes larger-than-memory processing possible: the data is worked through in chunks
rather than loaded whole.

Dask handles both halves of the problem here: splitting the files, since it can address the
entire dataset at once, and loading individual IDs inside the `DataGenerator` class. By Dask's
own published testing at the time, that puts 1–10 TB within reach for the company data.

## How the files are split

The original framework splits by single observation — one file per row. At millions of rows
that is untenable on storage alone, before any performance consideration.

The replacement groups observations into small groups instead, sized to stay within storage
capacity while remaining small enough to load individually. In the working example,
observations were grouped by the month and day of each timestamp, one file per combination.
Batches are then drawn within each group, shuffled inside the group, with short trailing
batches skipped so every batch has a uniform shape.

An [interactive version of both generators](https://www.naren-p.com/projects/data-generator) —
the flat batch generator and the grouped variant — runs in the browser.

## Result

In local testing, the adapted framework handled data more than **10× the size** the original
framework could. The upper limit was not found; the ceiling is set by the tools underneath
rather than by the generator, which is what makes it a usable foundation rather than a one-off
fix.

## Materials

- [Extended writeup](https://www.naren-p.com/projects/data-generator), with runnable batch
  generator demos
- [The Amidi brothers' original framework](https://stanford.edu/~shervine/blog/keras-how-to-generate-data-on-the-fly),
  the starting point
- Source is internal to Halliburton and not public.

