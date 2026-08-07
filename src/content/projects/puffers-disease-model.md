---
title: "Puffer's Disease — an extended SIR model"
description: "Compartmental ODE model adding an asymptomatic infectious state and vaccination to the classic SIR structure, with simulation and eigenvalue stability analysis."
date: "2023-12-01"
links:
  - label: Slides
    href: "https://github.com/narenp12/my_work/blob/main/Undergraduate/Puffers_Disease_Model/Puffers_Disease_Model_Slides.pdf"
tags:
  - Coursework
  - Mathematical modeling
  - ODEs
---

A compartmental disease model built on the SIR structure, extended with a fourth state and a
vaccine. The team chose SIR deliberately rather than reaching for something more exotic: it is
well documented enough to build on confidently, and simple enough that there is room left to
complicate it. Taking a well-understood model and making it harder is a better use of a term
than half-understanding a complex one. The motivating question was the effect of the steepness
of negative feedback loops on system behavior.

Group modeling project (LS 30B) with Kay, Sam, and Sophie.

## Construction

The model was built by adding to SIR in stages: a new state variable for individuals who are
infectious but not yet symptomatic, then a vaccine, then parameter values chosen to track real
disease behavior rather than being picked for convenience. Two of those choices carry the
epidemiological content — susceptible individuals are more likely to be infected by symptomatic
than asymptomatic individuals, and every individual passes through the asymptomatic state
before becoming symptomatic. From there came the flow diagram, the assumptions, and the
parameters.

## State variables

All rates are per day.

| Variable | Meaning |
|---|---|
| **S** | Susceptible |
| **N** | Infectious but not yet symptomatic |
| **I** | Currently infected and symptomatic |
| **M** | Recovered or vaccinated, with immunity |

## Parameters and assumptions

| Parameter | Value | Meaning |
|---|---|---|
| *g* | 0.03 | Infection rate from encounters with asymptomatic individuals (3% of encounters) |
| *h* | 0.07 | Infection rate from encounters with symptomatic individuals (7% of encounters) |
| *j* | 0.0005 | Per capita death rate, infected and symptomatic |
| *k* | 0.5 | Per capita recovery rate, infected and symptomatic |
| *p* | 0.25 | Rate at which asymptomatic individuals become symptomatic (4-day latent period) |
| *q* | 0.0001 | Per capita death rate, newly infected asymptomatic |
| *r* | 0.07 | Per capita vaccination rate among susceptibles |
| *t* | 0.006 | Per capita rate of immunity loss (immunity fades over ~6 months) |

Recovery confers immunity, and immunity from vaccination and from exposure decay at the same
rate — both routes feed the same **M** compartment and leak back to **S**.

## The system

$$
\begin{aligned}
S' &= 0.006M - 0.03SN - 0.07SI - 0.7S \\
N' &= 0.03SN + 0.07SI - 0.25N - 0.001N \\
I' &= 0.25N - 0.0005I - 0.5I \\
M' &= 0.07S + 0.5I - 0.006M
\end{aligned}
$$

## Simulation

Two sweeps were run: varying the initial conditions, and varying the parameter values.

Changing **parameter values** changes the relative proportions of each compartment, but the end
behavior does not change — every population still approaches a constant. Changing **initial
conditions** changes the population levels but leaves the shape of the trajectories otherwise
intact, and in the long run the immune compartment holds the majority of the population in
every run.

Notably, no run oscillates. That is the answer to the motivating question: the system's
negative feedback loop is not steep enough to produce oscillation, so the model settles rather
than cycling the way real epidemics with sharper feedback do.

## Stability analysis

The system has two equilibria. Only (0, 0, 0, 0) is biologically viable — the other requires
negative population values.

Every eigenvalue at (0, 0, 0, 0) has negative real part, so that equilibrium is stable. At the
non-viable equilibrium, three eigenvalues have positive real part and one negative, with
complex components: the behavior of an unstable spiral. The stable equilibrium is the one the
simulations converge to, which is consistent with what the trajectories show.

## Materials

