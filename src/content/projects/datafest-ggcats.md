---
title: "The Trendy City"
description: "DataFest project treating Chicago commercial real estate as two distinct markets, with two regional targets recommended to the client."
date: "2024-04-01"
links:
  - label: Slides
    href: "https://github.com/narenp12/my_work/blob/main/Undergraduate/Datafest_ggcats/Datafest_ggcats_Slides.pdf"
tags:
  - Coursework
  - Competition
  - Exploratory analysis
---

ASA DataFest gives teams a large, unfamiliar dataset and roughly forty-eight hours to find
something in it worth saying. The 2024 data covered commercial real estate leasing activity in
Chicago, and the temptation with a city-wide dataset is to model the city as one market. The
team's central move was to refuse that framing: Chicago behaves as two markets with different
economics, and a recommendation that averages across them is worse than no recommendation.

ASA DataFest at UCLA, 2024. Team ggcats: Connor Coyne, Madison Ell, Lisa Nguyen, Naren
Prakash, Caleb Williams.

## Two markets in one city

**The burgeoning metropolitan market** shows a high level of post-COVID recovery and surges in
leasing activity. Growth is the story downtown, and the price reflects it.

**The cost-effective suburban market** shows low rental pricing against high-quality buildings.
The story there is value rather than momentum.

These are different investment cases and warrant different targets, so the recommendation names
one of each rather than picking a winner between them.

## Recommendation

Two regional targets, both selected for clusters of grade A buildings and stable tenant bases:

- **North Michigan Avenue metro** — high recent growth, a cluster of grade A buildings, and
  stable tenancy
- **Northwest Corridor suburb** — affordable rent, a cluster of grade A buildings, and stable
  tenancy, with close proximity to the central business district

Tenant stability is doing real work in both cases. Tenants already established in these
neighborhoods, and close to the CBD, are less likely to incur additional moving expenses — so
the stability observed in the data has a mechanism behind it rather than being a coincidence of
the sample window.

## Scope

This was a forty-eight-hour competition entry, and the analysis is exploratory throughout:
descriptive comparison of leasing activity, rental pricing, building grade, and tenancy across
submarkets. There is no inferential model behind the recommendation and none is claimed.

## Materials

