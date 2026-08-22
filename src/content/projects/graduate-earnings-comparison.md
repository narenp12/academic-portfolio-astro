---
title: "Graduate earnings across institutions and programs"
description: "College Scorecard and IPEDS merged to benchmark UCLA graduate earnings against peer institutions, with HDBSCAN peer-group clustering and two delivered dashboards."
date: "2025-06-09"
featured: true
external_url: "https://github.com/narenp12/141XP-dashboard"
links:
  - label: Slides
    href: "https://github.com/narenp12/my_work/blob/main/Undergraduate/Graduate_Earnings_Comparison/Graduate_Earnings_Comparison_Slides.pdf"
tags:
  - Consulting
  - Regression
  - Clustering
---

How do UCLA graduates compare to peers from other institutions, across degree types, fields of
study, and institutional characteristics? The client wanted two things answered: how UCLA's
program sizes compare to peer institutions, and whether program scale affects post-graduation
earnings. Answering either honestly turned out to require first solving a prior problem — what
counts as a peer institution — and then deciding what "earnings" should even mean once cost of
living is taken into account.

Consulting project for UCLA Academic Planning and Budget, carried out through the UCLA
Statistical Consulting Center. With Abdul Bholat, Albert Carreno, Andrew Darwin, Anish
Deshpande, and Caleb Williams.

## Data

College Scorecard and IPEDS, merged and filtered to recent, complete institution- and
program-level records. Variables span institution names and IDs, CIP codes and descriptions,
program-specific median earnings at one and five years, median debt at graduation, and cohort
size per program. The two sources sit at different time horizons: program-level Scorecard data
is short-term, while institution-level data reaches further out, and the analysis has to keep
them separate.

Gathering it was harder than the tidy description suggests. Several variables had no
downloadable CSV and had to be pulled through APIs and assembled from multiple web sources, and
some variables were derived rather than observed — expected graduates in a field, for instance,
was estimated from total enrollment and graduation rate.

## Handling missingness

Missingness is not incidental in this data; it is structural. Scorecard suppresses
program-level earnings for privacy when cohorts are small, which means the gaps concentrate in
exactly the small institutions and niche programs that a fair comparison needs. Two approaches
were used at different stages: linear regression for small numeric gaps and K-nearest neighbors
for categorical variables in the program-level work, and non-parametric imputation with MICE
and random forests for the institution-level work — non-parametric because many of the selected
variables are far from normally distributed.

## Defining peer institutions

The institution-level analysis is built around a six-step method:

1. Variable selection for institutional characteristics related to earnings, informed by both
   missingness analysis and the literature
2. Non-parametric imputation (MICE with random forests)
3. HDBSCAN clustering to find the true clusters in the data rather than impose a fixed *k*
4. Variable importance — a random forest fit on the cluster assignments, to recover what
   actually produced the clusters
5. Defining a financial metric
6. Institutional factor analysis and comparison

The first clustering pass returned an unsurprising and unhelpful answer: UCLA's peers were the
Cal State campuses, the UC campuses, and Caltech. That is a geographic cluster, not a peer
group. Re-clustering without demographic variables and with aggregated college rankings added
produced national peers defined by institutional similarity instead of location.

## The financial metric

Raw median earnings are not comparable across the country, so the metric adjusts for it. Early
career is defined as one to five years post-graduation, using median earnings at one, four, and
five years for every university in the US News rankings data. Those figures are then set
against MIT Living Wage Calculator data for livable wages and annual pretax income, and
expressed as a ratio of pretax income to livable wage — how much better than locally adequate a
graduate's salary is. The location adjustment uses the university's location, which rests on an
assumption worth naming: reports from individual colleges suggest a strong tendency for
graduates to remain within roughly 200 miles of where they studied.

## Results

**Program scale and earnings.** Scale is positively but weakly associated with earnings in
Business and Computer Science (p < 0.05), and not in Engineering or Social Sciences
(p > 0.1) — statistically significant only in some contexts, and not a general law.

**UCLA's position.** Against 671 California institutions, UCLA sits at the 93rd percentile for
median income after graduation, with roughly 45 schools placing above it — Harvey Mudd,
Stanford, Caltech, USC, and UC Berkeley among them. Nationally, UCLA is consistently above the
85th percentile and reaches the 95th–99th in competitive fields, contending with top private
institutions while serving more students at substantially lower cost.

**Cohort trends.** Normalizing to "for every 100 undergraduates, how many graduate in a given
field," the gap between UCLA and its clustered peers has widened over the last twenty years in
the major STEM fields. Candidate explanations: selectivity (roughly 5% for Samueli), direct
admission, student demographics, and physical capacity — UCLA has added less STEM space than
comparable schools.

## Deliverables

Two interactive dashboards were built and handed to the client:

- [Earnings and graduate outcomes dashboard](https://ucla-earnings-dashboard.onrender.com/) —
  program-level earnings, debt, and cohort comparisons, including the full labeling for the
  debt-versus-earnings scatter
- [Institutional factors dashboard](https://one41xp-income-dashboard.onrender.com/) — the
  effect of institutional characteristics on the financial metric

Both are hosted on Render's free tier and take a moment to wake on first request.

## Limitations and next steps

The team's stated challenges were consistent across every workstream. Privacy-suppressed and
missing data is the binding constraint, and it is worst for master's and doctoral programs.
Program coverage is uneven across schools in a way that biases the comparison against UCLA:
the Ivies simply do not offer as many low-earning majors, so an unweighted institutional
average flatters them. Matching "similar programs" is ambiguous because CIP prefixes are very
broad. And the UC system's own distinctiveness — its demographics, selection criteria, and
subject mix — pushes its financial metric misleadingly low.

Proposed next steps: source data beyond Scorecard and IPEDS, especially for graduate programs;
analyze at the four-digit CIP level rather than broad prefixes; explore non-monetary alumni
outcomes; replace linear regression with a more flexible model and add interaction terms for
nonlinear scale effects; use quantile regression to compare UCLA at the low and high ends of
the earnings distribution rather than only at the mean; add cost-of-living adjustment for
geographic wage differences; extend beyond five- and ten-year horizons; and weight the
financial metric by subject area.

## Materials

- [Dashboard code](https://github.com/narenp12/141XP-dashboard) — the Dash/Plotly dashboard
  delivered to the client
