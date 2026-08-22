---
name: "Naren Prakash"
title: "Bayesian and sequential inference"
contact:
  - '<a href="mailto:narenprax@gmail.com">narenprax@gmail.com</a>'
  - '<a href="https://narenp12.github.io">narenp12.github.io</a>'
  - '<a href="https://linkedin.com/in/naren-p">linkedin.com/in/naren-p</a>'
  - '<a href="https://github.com/narenp12">github.com/narenp12</a>'
pdf: "/naren-prakash-cv.pdf"
sections:
  - heading: "Education"
    blocks:
      - type: "timeline"
        items:
          - role: "B.S. in Statistics and Data Science"
            subtitle: "University of California, Los Angeles"
            location: "Los Angeles, CA, USA"
            period: "June 2025"
            description: "GPA: 3.833 / 4.00. Coursework: Probability Theory, Mathematical Statistics, Linear Models, Regression Analysis, Experimental Design, Monte Carlo Methods, Statistical Computing and Optimization, Applied Geostatistics, Text Mining, Statistical Consulting."
  - heading: "Research Interests"
    blocks:
      - type: "prose"
        text: "Bayesian and sequential inference — how an estimate should be formed and revised when observations arrive in order rather than all at once. Applied through time series forecasting and anomaly detection, topic modeling over scientific corpora, and reproducible and accessible statistical computing."
  - heading: "Research Experience"
    blocks:
      - type: "timeline"
        items:
          - role: "Statistical Consultant"
            subtitle: "UCLA Statistical Consulting Center"
            location: "Los Angeles, CA"
            period: "Mar 2025 - Jun 2025"
            bullets:
              - "Scoped the institutional-factors question for UCLA Academic Planning and Budget into an analysis plan; sole owner of that question within a five-person team; presented recommendations to the client."
              - "Assembled the data layer from College Scorecard and NCES IPEDS records (2004-2023) joined on CIP codes; cost-adjusted earnings against scraped county living-wage estimates; imputed missing fields by chained equations with random forests."
              - "Derived peer groups by HDBSCAN clustering; ranked index drivers by cross-validated LASSO and random-forest importance."
              - "Delivered findings as an interactive Dash/Plotly dashboard with pinned dependencies, reproducible by the client unaided."
          - role: "Undergraduate Researcher"
            subtitle: "Department of Statistics, UCLA"
            location: "Los Angeles, CA"
            period: "Jan 2025 - Jun 2025"
            bullets:
              - "Designed a study of methodological change across 136,238 arXiv records; fixed the estimation approach and analysis plan before running anything; deduplicated records and measured how dropping incomplete records shifted corpus composition."
              - "Built a hybrid topic-classification pipeline over LDA, BERTopic, and transformer embeddings; required agreement across all three methods before treating an assignment as an estimation input."
              - "Trained and validated a LightGBM model forecasting research-output trends by topic; evaluated stability across topic groups of very different sizes."
          - role: "Researcher and Analyst"
            subtitle: "Bruin Sports Analytics, UCLA"
            location: "Los Angeles, CA"
            period: "Sep 2024 - Jun 2025"
            bullets:
              - "Estimated NFL route-target probabilities by Bayesian updating over nflfastR play-by-play data; posteriors revised sequentially as observations accumulated."
              - "Designed recurring match-report visualizations of rate and frequency estimates; adopted by UCLA men's tennis coaching staff for opponent scouting."
  - heading: "Teaching Experience"
    blocks:
      - type: "timeline"
        items:
          - role: "Statistics Curriculum Consultant"
            subtitle: "Department of Statistics, UCLA"
            location: "Remote"
            period: "Jun 2026 - present"
            bullets:
              - "Designing a Bayesian statistics module for an upper-division UCLA course: lecture material, worked estimation examples, and graded assignments, written so another instructor can teach them."
              - "Writing expositions of each method's estimation approach and its assumptions, with diagrams of estimator and posterior behavior."
              - "Built per-student parameterized assignments — variant parameters hashed from each student identifier, answers checked against known analytic results — so that answers do not transfer between students."
              - "Wrote the figure-authoring toolchain the module uses (see Software); first assignment is a test-backed Jupyter notebook deployed in Canvas."
          - role: "Module Director"
            subtitle: "CityLab at UCLA"
            location: "Los Angeles, CA"
            period: "2022 - 2024"
            bullets:
              - "Directed hands-on biotechnology lab sessions for visiting high school students; co-designed the instructional modules taught in them."
  - heading: "Professional Experience"
    blocks:
      - type: "timeline"
        items:
          - role: "Data Management and Strategy"
            subtitle: "LivaNova"
            location: "Houston, TX"
            period: "May 2025 - Apr 2026"
            bullets:
              - "Established recurring measurement of enterprise cloud consumption; selected the telemetry that actually measured cost and utilization, chose which statistics to publish, and fixed how each estimate would be computed before building."
              - "Trained time series forecasting and anomaly-detection models on consumption data to project future values and flag observations inconsistent with expected distributions, surfacing idle and over-provisioned spend."
              - "Built ELT pipelines in Azure Synapse Analytics and Azure Data Factory consolidating multiple subscriptions, replacing a monthly email report and cutting reporting lag from roughly 30 days to near real time."
              - "Produced the published estimates in SQL, Python, and Power BI and the dashboards reporting them, adopted across finance, IT, and leadership; documented data lineage, model assumptions, and limitations for non-technical reviewers."
          - role: "Data Science and Machine Learning R&D Intern"
            subtitle: "Halliburton"
            location: "Houston, TX"
            period: "Jun 2024 - Sep 2024"
            bullets:
              - "Researched time series modeling for predictive maintenance over six to nine months of second-resolution truck-sensor telemetry, targeting failures that put field operators at risk of injury."
              - "Built and trained a transformer model for sequential anomaly detection from scratch, reaching 92% precision on held-out data under a validation split keeping training and evaluation periods non-overlapping in time; recall and the anomaly base rate are internal."
              - "Benchmarked competing estimators for the same forecasting problem by reproducing published approaches against established baselines on common held-out data; documented which performed best under which conditions."
              - "Wrote a Dask multiprocessing pipeline generating and streaming synthetic training data matched to the observed telemetry distribution, clearing a throughput bottleneck on CUDA-accelerated training."
          - role: "Data Analyst Intern"
            subtitle: "Neoage Services"
            location: "Houston, TX"
            period: "Jun 2023 - Sep 2023"
            bullets:
              - "Automated bank-statement generation with a Python pipeline; cut production time by roughly 95% relative to the prior manual process."
              - "Wrote a parser extracting structured fields from unstructured raw statement pages, reducing manual transcription errors."
  - heading: "Presentations"
    blocks:
      - type: "list"
        items:
          - "May 2025 — Contributed talk (presenter): \"Research on Research on Research: Analyzing Historical Trends in Statistical and Computational Research,\" Undergraduate Research Week, UCLA, Los Angeles, CA. <a class=\"doi-chip\" href=\"https://doi.org/10.5281/zenodo.21844082\"><span class=\"doi-chip-label\">Slides</span>10.5281/zenodo.21844082</a> <a class=\"doi-chip\" href=\"https://doi.org/10.5281/zenodo.21844279\"><span class=\"doi-chip-label\">Paper</span>10.5281/zenodo.21844279</a>"
          - "Dec 2024 — Contributed talk (presenter): \"A Bayesian Approach to Play Prediction,\" Bruin Sports Analytics Showcase, UCLA, Los Angeles, CA."
          - "Aug 2024 — Internal seminar talk (presenter): \"Autoencoders for Predictive Maintenance,\" Halliburton technical seminar, Houston, TX."
  - heading: "Software"
    blocks:
      - type: "list"
        items:
          - "<strong>figure-gate</strong> (2026 - present · Python, sole author) — CI-gated, pip-packaged pipeline generating statistical diagrams — distributions, posterior updates, uncertainty intervals — under colorblind-accessible palettes (Okabe-Ito, Viridis); the authoring toolchain for the UCLA Bayesian module, packaged and licensed for reuse. <a class=\"doi-chip\" href=\"https://doi.org/10.5281/zenodo.21784217\"><span class=\"doi-chip-label\">Archived</span>10.5281/zenodo.21784217</a>"
          - "<strong>Interactive statistics teaching site</strong> (2026 - present · TypeScript, Rust) — browser-native distribution explorers that let a student vary a prior or a sample size and watch the posterior move, with live editable Python; an automated grader scoring free-text explanations of method assumptions. Built to make estimation behavior visible without local installation. <a href=\"https://naren-p.com\">naren-p.com</a>"
  - heading: "Technical Skills"
    blocks:
      - type: "list"
        items:
          - "<strong>Statistics</strong> — Estimation and estimator evaluation; regression and generalized linear models; Bayesian and sequential inference; time series analysis and forecasting; anomaly and outlier detection; gradient-boosted trees; experimental and study design; Monte Carlo and resampling methods; geostatistics (variograms, kriging); missing-data methods."
          - "<strong>Languages</strong> — Python (NumPy, SciPy, Pandas, Polars, scikit-learn, PyTorch, Transformers, Dask), R (base, Tidyverse), SQL, Rust (PyO3), TypeScript."
          - "<strong>Data systems</strong> — Microsoft Azure (Synapse Analytics, Data Factory), ETL/ELT pipeline design, batch and streaming processing, Apache Spark, DuckDB."
          - "<strong>Graphics</strong> — matplotlib, D3, Plotly/Dash, Power BI; colorblind-safe and accessible statistical graphics."
          - "<strong>Tools</strong> — Git, CI/CD, Linux/Unix, CUDA, Jupyter, LaTeX and Typst."
  - heading: "Languages"
    blocks:
      - type: "prose"
        text: "English (native) · Tamil (receptive) · Spanish (basic) · Korean (basic)"
  - heading: "References"
    blocks:
      - type: "prose"
        text: "Available on request."
---
