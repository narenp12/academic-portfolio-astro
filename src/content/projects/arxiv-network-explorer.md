---
title: "arXiv Network Explorer"
description: "Static SvelteKit site over 3M arXiv papers — D3 co-occurrence graphs, FTS5 search, FAISS recommendations, and a Daft pipeline that splits across two machines."
date: "2026-07-21"
draft: true
external_url: "https://github.com/narenp12/arxiv-data-explorer"
tags:
  - Software
  - Python
  - TypeScript
  - Machine learning
---

A pre-rendered SvelteKit 5 site for exploring the 2.99M-paper `open-index/open-arxiv` dataset.
Everything the frontend reads is built ahead of time — there is no server, and the only runtime
network calls are Cloudflare Pages Functions proxying arXiv, Semantic Scholar, and OpenAlex to
get around CORS.

Five pages: a category co-occurrence network on the home page, paper search, ranked authors,
the category hierarchy, and a trends view driven by a Bayesian Poisson VAR causal graph.

## The pipeline

One Daft script, `scripts/build_data.py`, turns 417 Parquet shards into the JSON and SQLite
files the site consumes. It runs in phases, and the phases are opt-in because they are not the
same order of cost.

| Phase | Flag | Output |
|---|---|---|
| Metadata | *(default)* | Category graph, author rankings, FTS5 search DB, hierarchy, timeseries |
| Fulltext | `--fulltext` | PDF text via httpx + PyMuPDF, concurrent and resumable |
| Embeddings | `--embeddings` | 384-dim all-MiniLM-L6-v2 vectors, FAISS `IndexFlatIP` |
| ML | `--ml` | KMeans clusters with TF-IDF keywords, top-10 recommendations per paper |

Metadata alone is about 10 minutes on a laptop with no GPU. `--sample N` cuts the scope to
roughly N papers for development.

## Two machines

The full 3M-paper run splits by what each phase actually needs. Metadata is I/O-bound and runs
on a MacBook; fulltext, embeddings, and ML are compute-bound and run on a GPU box with
`--gpu`, which enables Daft GPU UDFs. `scripts/sync_data.sh` moves code one way and artifacts
back:

```bash
./scripts/sync_data.sh push                   # git push + SSH checkout to GPU box
./scripts/sync_data.sh pull                   # rsync fulltext, embeddings, ML output back
GPU_HOST=my-gpu ./scripts/sync_data.sh full   # push, run remotely, pull
```

The constraint that shapes this is disk, not time: embeddings run 4–6 GB and `search.db` about
3 GB at full scale, and Cloudflare Pages' free plan caps assets at 500 MB — so `search.db`
stays local and is never served.

## Stack

**Frontend** — SvelteKit 5, D3.js, vis-network, Tailwind CSS 4, TypeScript, deployed static via
`@sveltejs/adapter-static`.
**Pipeline** — Daft, HuggingFace Hub, httpx, PyMuPDF, sentence-transformers, FAISS,
scikit-learn.
