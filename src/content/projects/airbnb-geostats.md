---
title: "Predicting Airbnb prices with geostatistics"
description: "Ordinary kriging and co-kriging on Austin Airbnb listings, with variogram fitting and cross-validation."
date: "2024-12-14"
links:
  - label: Paper
    href: "https://github.com/narenp12/my_work/blob/main/Undergraduate/Airbnb_Geostats/Airbnb_Geostats.pdf"
tags:
  - Coursework
  - Spatial statistics
  - R
---

Predicting Airbnb price is a standard exercise — the data is public, large, and well
documented, and the usual approach is a regression on listing attributes that treats each
listing as an independent observation. This project asks whether that assumption is the right
one. Price varies by neighborhood, and location is a primary determinant of what a host can
charge, so listings arguably behave like geostatistical data: values at nearby locations are
correlated, and that correlation is itself information. The project treats price as a spatially
correlated surface and tests whether kriging is a defensible way to predict it.

Final project for STATS C173/C273 (spatial statistics) at UCLA. Data is the 14 December 2024
Inside Airbnb release for Austin, Texas.

## Data preparation

The raw release was reduced to the predictors of interest — longitude, latitude, property type,
room type, bathrooms, bedrooms, beds, and price — then deduplicated so that no two listings
shared a latitude/longitude pair, since kriging is undefined at coincident locations. Rows with
missing values were dropped and a random sample of 1,000 listings was drawn with a fixed seed.
Character columns became factors, and price was stripped of currency formatting and coerced to
numeric.

```r
austin_listings <- austin_listings_orig %>%
  select(c(longitude, latitude, property_type, room_type, bathrooms, bedrooms, beds, price)) %>%
  distinct(longitude, latitude, .keep_all = TRUE) %>%
  drop_na() %>%
  sample_n(1000) %>%
  mutate_if(is.character, as.factor)
```

## Non-spatial exploration

Marginal histograms show heavy right skew in every numeric variable, price most of all. The
categorical breakdown is dominated by entire homes and entire rental units, which matches how
Airbnb markets itself; a small number of listings are rooms in hotels, which sits oddly against
the premise of the platform. The correlation plot shows meaningful correlation among the
predictors themselves, strongest between the private-room and entire-home/apartment room types.

LASSO with the penalty chosen by cross-validation (`cv.glmnet`, `lambda.min`) zeroed every
coefficient except one:

```
(Intercept)    46.0619
bathrooms     124.2221
```

Bathrooms is the only attribute the non-spatial model retains. That result matters twice: it
argues that listing attributes alone explain little, and it identifies the single covariate
worth carrying into a co-kriging model.

## Establishing spatial correlation

Before fitting anything spatial, the correlation has to be shown to exist. h-scatterplots at
separation bins from 0 to 180, and a correlogram built from the resulting coefficients, both
show correlation decaying monotonically with distance — from about 0.82 at h = 10 to about 0.26
at h = 170. The decay is smooth and steep enough to justify the spatial approach rather than
merely permit it.

## Variogram fitting

Price was scaled before variogram estimation to keep the fitting numerically well behaved.
Exponential and spherical covariance functions were both fit to the sample variogram using
Cressie's weights — a compromise between ordinary and generalized least squares that accounts
for covariance structure without the full computational cost.

```r
exp_fit <- fit.variogram(samp, vgm(1.2, "Exp", 0.7, 0.3), fit.method = 2)
sph_fit <- fit.variogram(samp, vgm(1.2, "Sph", 0.7, 0.3), fit.method = 2)
```

The two fits are visually near-indistinguishable, so the choice was made numerically. A 700/300
train-test split and ordinary kriging on the held-out set gave:

| Covariance model | PRESS |
|---|---|
| Exponential | 314.90 |
| Spherical | 304.68 |

The spherical model minimizes PRESS and was carried forward. Its residual summary is also the
better behaved of the two (median −0.126, mean 0.0056), though both distributions have a long
right tail — maximum residual above 13 on the scaled response — which is the skew in price
resurfacing.

## Kriging and co-kriging

Ordinary kriging was run over a 0.001-degree prediction grid spanning the listing extent, with
leave-one-out cross-validation via `krige.cv`. Mean residual: 0.0178.

Co-kriging added bathrooms — the one covariate LASSO retained — through a linear model of
coregionalization fit with `fit.lmc`, and predictions and variances were mapped over the same
grid.

The co-kriging surfaces are close to flat. Both the prediction and the variance level plots are
nearly uniform across Austin, which means the model has stopped distinguishing between
locations — exactly the variation the analysis set out to capture. Adding the covariate did not
help here; it smoothed away the signal. **The final model is ordinary kriging with a spherical
covariance function.**

## Limitations

The response is scaled, so predictions must be transformed back to dollars before they mean
anything. The 1,000-listing subsample was drawn for tractability and the fit will move with the
seed. Price skew is untreated — a log transform would likely improve the variogram fit and pull
in the residual tail. And ordinary kriging with a constant mean assumes stationarity across the
whole city, which is a strong assumption for a market with distinct neighborhoods.

## Materials

