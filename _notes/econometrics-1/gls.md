---
layout: single
title: "Note 6 The Generalised Regression Model GLS and Clustered Errors"
date: 2026-12-06
subject: "Econometrics I"
toc: true
wide: true
order: 6
---
<style>
  /* Override theme container limits for screen view */
  body, 
  main, 
  article, 
  .container, 
  .wrapper, 
  .content, 
  .post-content {
    max-width: 100% !important;
    width: 100% !important;
    margin: 0 auto !important;
  }
  table {
    width: 100% !important;
    display: table !important;
  }

  .back-btn {
    padding: 8px 16px;
    font-size: 14px;
    font-weight: 500;
    border-radius: 6px;
    cursor: pointer;
    border: 1px solid transparent;
    transition: background-color 0.2s ease;
  }

  .back-btn:first-child {
    background-color: transparent;
    color: #555;
    border-color: #ccc;
  }
  .back-btn:first-child:hover {
    background-color: #f0f0f0;
    color: #000;
  }

  .back-btn:last-child {
    background-color: #2563eb;
    color: #ffffff;
  }
  .back-btn:last-child:hover {
    background-color: #1d4ed8;
  }

  @media print {
    @page {
      margin: 0.5in;
    }
    .no-print {
      display: none !important;
    }
  }
</style>

<div class="no-print" style="display: flex; gap: 10px; margin-bottom: 20px;">
  <button class="back-btn" onclick="history.back()">← Back</button>
  <button class="back-btn" onclick="window.print()">📄 Download as PDF</button>
</div>



# Mathematical Preliminaries

This section lists the results used later without derivation. Notation follows Lecture Note 1: $$y = X\beta + \varepsilon$$, where $$y$$ is $$n\times1$$, $$X$$ is $$n\times k$$, $$\beta$$ is $$k\times1$$ and $$\varepsilon$$ is $$n\times1$$. The index $$i = 1,\dots,n$$ labels the observation. The row $$x_i'$$ is the $$i$$-th row of $$X$$. The symbol $$b = (X'X)^{-1}X'y$$ is the OLS estimator.

| Result | Meaning | Used in |
|:--------------------------|:-----------------------------------|:------------|
| $$\operatorname{Var}(Ay) = A\operatorname{Var}(y)A'$$ for a constant matrix $$A$$ | Variance of a linear transformation of a random vector. | 2.2, 4.2 |
| $$\operatorname{tr}(AB) = \operatorname{tr}(BA)$$; a scalar equals its trace | Trace rules (Lecture Note 1, Section 1). | 2.2 |
| Spectral decomposition: a symmetric positive definite $$\Omega$$ can be written $$\Omega = C\Lambda C'$$, where the columns of $$C$$ are orthonormal characteristic vectors ($$C'C = I$$) and $$\Lambda$$ is the diagonal matrix of positive characteristic roots | Every such matrix can be rotated to a diagonal matrix of positive numbers. | 4.1 |
| $$(AB)^{-1} = B^{-1}A^{-1}$$; $$\operatorname{diag}(a_i)^{-1} = \operatorname{diag}(1/a_i)$$ | Inverse of a product; inverse of a diagonal matrix. | 4, 7 |
| $$A\succeq0$$ (positive semi-definite) if $$q'Aq\ge0$$ for all $$q$$; $$HDH'\succeq0$$ if $$D\succ0$$ | A matrix of the form $$HDH'$$ cannot be negative. | 4.4, 7.1 |
| Gauss-Markov theorem for the classical model | Lecture Note 1, Section 3.3. | 4.4 |
| Weak law of large numbers, Slutsky, central limit theorem | Lecture Note 2, Sections 2.3 to 2.6. | 2.2, 7 |
| Cauchy-Schwarz inequality for sums: $$\big(\sum_ia_ib_i\big)^2\le\sum_ia_i^2\sum_ib_i^2$$ | The squared inner product of two vectors is at most the product of their squared lengths. | 7.4 |
| Geometric series: $$\sum_{j\ge0}r^j = 1/(1-r)$$ for $$\vert r\vert <1$$ | Used in the AR(1) autocovariances. | 5.3 |
| Law of iterated expectations; variance decomposition | Lecture Note 1, Section 1. | 7 |

## Why the classical variance assumption matters

Assumption A4 of Lecture Note 1 says $$E[\varepsilon\varepsilon'\mid X] = \sigma^2I$$: errors have the same variance and are uncorrelated. Neither condition is natural. Variances differ across individuals (a rich household's spending varies more than a poor one's), and errors can be correlated across observations (neighbouring villages share unobserved conditions). This note studies what happens to OLS when A4 fails and what to do about it.

# The Generalised Regression Model

## The model

$$
y = X\beta + \varepsilon, \qquad E[\varepsilon\mid X] = 0, \qquad \operatorname{Var}(\varepsilon\mid X) = \sigma^2\Omega. \tag{2.1}
$$

Here $$\Omega$$ is a symmetric, positive definite $$n\times n$$ matrix and $$\sigma^2$$ is a scalar. The classical model is the special case $$\Omega = I$$. There are two leading departures.

1. **Heteroskedasticity.** $$\Omega$$ is diagonal with unequal entries, $$\sigma^2\Omega = \operatorname{diag}(\sigma_1^2,\dots,\sigma_n^2)$$. Errors have different variances but are uncorrelated across observations. This is typical in cross-sections.
2. **Autocorrelation.** Off-diagonal entries are non-zero, so errors are correlated across observations. For time-series AR(1) errors, $$\Omega_{ts} = \rho^{\vert t-s\vert }$$. The same structure covers spatial or group correlation, where neighbouring villages or members of one district have correlated errors.

Panel data, with cross-sections observed over several periods, can show both.

## What OLS keeps and what it loses

**Unbiasedness survives.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b = \beta + (X'X)^{-1}X'\varepsilon$$ | Lecture Note 1, Section 3.1. |
| $$E[b\mid X] = \beta + (X'X)^{-1}X'E[\varepsilon\mid X] = \beta$$ | Only $$E[\varepsilon\mid X] = 0$$ is needed. |

**The variance formula changes.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{Var}[b\mid X] = (X'X)^{-1}X'E[\varepsilon\varepsilon'\mid X]X(X'X)^{-1}$$ | Lecture Note 1, Section 3.2 up to the third line. |
| $$= \sigma^2(X'X)^{-1}X'\Omega X(X'X)^{-1}$$ | (2.1). |
| $$= \dfrac{\sigma^2}n\Big(\dfrac{X'X}n\Big)^{-1}\Big(\dfrac{X'\Omega X}n\Big)\Big(\dfrac{X'X}n\Big)^{-1}$$ | Divide each of the three matrix factors by $$n$$; the powers of $$n$$ cancel to leave an overall $$1/n$$. |

This differs from the classical $$\sigma^2(X'X)^{-1}$$ unless $$\Omega = I$$ (or $$X'\Omega X$$ is proportional to $$X'X$$). The usual standard errors, computed from $$s^2(X'X)^{-1}$$, therefore estimate the wrong quantity. The estimator $$s^2$$ can also be biased:

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$e = M\varepsilon$$ with $$M = I - X(X'X)^{-1}X'$$ | Lecture Note 1, Section 3.4. |
| $$E[e'e\mid X] = E[\varepsilon'M\varepsilon\mid X] = \operatorname{tr}\big(M\,\sigma^2\Omega\big)$$ | Scalar equals its trace; $$\operatorname{tr}(AB) = \operatorname{tr}(BA)$$. |
| $$= \sigma^2\operatorname{tr}(M\Omega)$$ | $$\sigma^2$$ is a scalar. |

This equals $$\sigma^2(n-k)$$ only when $$\Omega = I$$. If $$\varepsilon$$ is normal, $$b\mid X$$ is normal with the variance above, but $$t$$ and $$F$$ statistics built on $$s^2(X'X)^{-1}$$ are misleading.

**Consistency needs a condition.** If $$\operatorname{Var}[b\mid X]\to0$$ as $$n$$ grows, $$b$$ is mean-square consistent. With well-behaved regressors $$(X'X/n)^{-1}$$ converges to a constant. The middle term is the issue:

$$
\frac{X'\Omega X}{n} = \frac1n\sum_{i=1}^n\sum_{j=1}^n\omega_{ij}x_ix_j'. \tag{2.2}
$$

This is a double sum of $$n^2$$ terms. It stays bounded only if the off-diagonal weights $$\omega_{ij}$$ shrink fast enough as observations get farther apart, so that effectively order $$n$$ terms matter. Then $$\operatorname{Var}[b\mid X]$$ is of order $$1/n$$ and goes to zero. If every pair of errors stays correlated, the variance does not vanish and OLS is not consistent. A sufficient condition is that $$\operatorname{plim}X'X/n = Q$$ and $$\operatorname{plim}X'\Omega X/n$$ both exist and are finite, positive definite matrices. Then $$\operatorname{plim}\,b = \beta$$.

**Asymptotic normality.** Write $$\sqrt n(b - \beta) = (X'X/n)^{-1}\frac1{\sqrt n}X'\varepsilon$$. If errors are heteroskedastic but uncorrelated with finite variances, the terms $$x_i\varepsilon_i$$ are independent and the central limit theorem applies. If errors are correlated, the terms are not independent, so the central limit theorem does not apply directly; it still holds when regressors are well behaved and the off-diagonal elements of $$\Omega$$ diminish quickly. In both cases

$$
\sqrt n(b - \beta)\xrightarrow{d}N\Big(0,\ \sigma^2Q^{-1}\operatorname{plim}\Big(\frac{X'\Omega X}n\Big)Q^{-1}\Big).
$$

So OLS is consistent and asymptotically normal, but it is no longer efficient, and the usual inference procedures are invalid.

> **Intuition.** The point estimate remains correct on average because the errors are still unrelated to the regressors. What fails is the measure of its precision. If errors are positively correlated, observations carry overlapping information, so the effective sample is smaller than $$n$$, and OLS standard errors that assume independence are too small.

# Group or Spatial Correlation: Why OLS Inference Fails

Take one demeaned regressor $$x$$ and $$G$$ groups (districts, or clusters of neighbouring villages) of $$m$$ observations each, so $$n = Gm$$. Let $$g$$ label the group and $$i$$, $$j$$ label members of a group. Suppose errors in the same group have common variance $$\sigma^2$$ and correlation $$\rho$$, and errors in different groups are uncorrelated.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b - \beta = \dfrac{\sum_{g,i}x_{gi}\varepsilon_{gi}}{\sum x^2}$$ | One demeaned regressor: $$b = \sum xy/\sum x^2$$. |
| $$\operatorname{Var}(b\mid X) = \dfrac{\sum_g\sum_i\sum_jx_{gi}x_{gj}\operatorname{Cov}(\varepsilon_{gi},\varepsilon_{gj})}{(\sum x^2)^2}$$ | Variance of a weighted sum; covariances across groups are zero. |
| $$= \dfrac{\sigma^2\sum x^2 + \rho\sigma^2\sum_g\sum_{i\ne j}x_{gi}x_{gj}}{(\sum x^2)^2}$$ | $$\operatorname{Cov} = \sigma^2$$ when $$i = j$$ and $$\rho\sigma^2$$ when $$i\ne j$$ within a group. |
| $$= \dfrac{\sigma^2}{\sum x^2}\Big[1 + \rho\,\dfrac{\sum_g\sum_{i\ne j}x_{gi}x_{gj}}{\sum x^2}\Big]$$ | Factor out $$\sigma^2/\sum x^2$$. |

Let $$\rho_x$$ be the average correlation of $$x$$ between two members of the same group, defined by $$\sum_g\sum_{i\ne j}x_{gi}x_{gj} = (m-1)\rho_x\sum x^2$$. This is the right scale: each group has $$m(m-1)$$ ordered pairs, each with average product $$\rho_x\sigma_x^2$$ where $$\sigma_x^2 = \sum x^2/n$$, so the total is $$Gm(m-1)\rho_x\sigma_x^2 = (m-1)\rho_x\sum x^2$$.

$$
\operatorname{Var}(b\mid X)\approx\frac{\sigma^2}{\sum x^2}\Big[1 + (m-1)\rho_x\rho\Big]. \tag{3.1}
$$

The usual OLS variance estimator $$s^2/\sum x^2$$ estimates only the first factor, since $$s^2\approx\sigma^2$$ in a large sample. It is therefore wrong by the factor in brackets, called the **Moulton factor**. If neighbouring villages have similar $$x$$ ($$\rho_x>0$$) and similar unobservables ($$\rho>0$$), the true variance exceeds the reported one: standard errors are too small, $$t$$-statistics too large, and the null is rejected too often.

*Numerical check.* With $$m = 20$$, $$\rho_x = 0.5$$ and $$\rho = 0.2$$, the factor is $$1 + 19\times0.5\times0.2 = 2.9$$, so the true standard error is $$\sqrt{2.9}\approx1.7$$ times the reported one.

The point estimate is still unbiased and consistent as long as the unobservables are uncorrelated with $$x$$. If they are also correlated with $$x$$, there is an additional omitted-variable bias in the point estimate. The remedies are cluster-robust standard errors, spatial HAC standard errors, or GLS (random effects) when the correlation structure can be modelled. The cluster-robust variance is

$$
\widehat{\operatorname{Var}}(b) = (X'X)^{-1}\Big[\sum_{g=1}^GX_g'\hat e_g\hat e_g'X_g\Big](X'X)^{-1},
$$

where $$X_g$$ is the block of rows of $$X$$ in group $$g$$ and $$\hat e_g$$ the OLS residuals in that group.

> **Intuition.** If observations in a group move together, they do not provide independent information. The regression behaves as if it had fewer observations than rows of data, and the correction factor says by how much. The factor needs both correlated errors and a regressor that is similar within groups: if $$x$$ varies independently within groups, the correlated errors average out.

> **Remark.** With very few groups (below about 30) cluster-robust standard errors are themselves biased downwards, and a wild bootstrap is advisable.

# Generalised Least Squares

When $$\Omega$$ is known, the efficient estimator is generalised least squares (GLS). It is derived by transforming the model so that the errors become classical.

## The transformation matrix

Since $$\Omega$$ is known, symmetric and positive definite, it has a spectral decomposition $$\Omega = C\Lambda C'$$. Let $$\Lambda^{1/2}$$ be the diagonal matrix of the square roots of the characteristic roots, and define

$$
T = C\Lambda^{1/2}\ (\Omega = TT'), \qquad P = \Lambda^{-1/2}C'.
$$

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$P' = C\Lambda^{-1/2}$$ | $$\Lambda^{-1/2}$$ is diagonal, hence symmetric. |
| $$P'P = C\Lambda^{-1/2}\Lambda^{-1/2}C' = C\Lambda^{-1}C'$$ | Multiply out. |
| $$C\Lambda^{-1}C' = \Omega^{-1}$$ | $$(C\Lambda C')^{-1} = C\Lambda^{-1}C'$$ because $$C'C = I$$. |
| $$P\Omega P' = \Lambda^{-1/2}C'\,C\Lambda C'\,C\Lambda^{-1/2}$$ | Substitute $$P$$, $$\Omega$$, $$P'$$. |
| $$= \Lambda^{-1/2}\Lambda\Lambda^{-1/2} = I$$ | $$C'C = I$$ and diagonal matrices commute. |

So $$P'P = \Omega^{-1}$$ and $$P\Omega P' = I$$.

## Deriving the estimator

**Step 1: transform the model.** Premultiply $$y = X\beta + \varepsilon$$ by $$P$$:

$$
Py = PX\beta + P\varepsilon, \quad\text{that is,}\quad y_* = X_*\beta + \varepsilon_*.
$$

**Step 2: the transformed errors are classical.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$E[\varepsilon_*\mid X_*] = PE[\varepsilon\mid X] = 0$$ | $$P$$ is a known constant matrix. |
| $$\operatorname{Var}[\varepsilon_*\mid X_*] = P\,\sigma^2\Omega\,P'$$ | $$\operatorname{Var}(Ay) = A\operatorname{Var}(y)A'$$. |
| $$= \sigma^2I$$ | $$P\Omega P' = I$$. |

Because $$\Omega$$ is known, $$y_*$$ and $$X_*$$ are observable, and the classical regression model applies to the transformed data.

**Step 3: OLS on the transformed data is GLS.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\hat\beta_{GLS} = (X_*'X_*)^{-1}X_*'y_*$$ | OLS on $$(y_*, X_*)$$. |
| $$= (X'P'PX)^{-1}X'P'Py$$ | Substitute $$X_* = PX$$, $$y_* = Py$$. |
| $$= (X'\Omega^{-1}X)^{-1}X'\Omega^{-1}y$$ | $$P'P = \Omega^{-1}$$. |

Equivalently, GLS minimises the weighted sum of squares $$(y - Xb)'\Omega^{-1}(y - Xb)$$; its first-order condition is $$X'\Omega^{-1}(y - Xb) = 0$$.

> **Intuition.** The transformation re-expresses the data so that the errors become uncorrelated with equal variance. In the transformed data every observation is equally reliable and OLS is optimal. Mapping the answer back gives GLS.

## Properties

All follow from applying classical results to the transformed model.

- **Unbiased.** $$E[\hat\beta_{GLS}\mid X] = \beta + (X_*'X_*)^{-1}X_*'E[\varepsilon_*\mid X_*] = \beta$$.
- **Consistent** if $$\operatorname{plim}X_*'X_*/n = Q_*$$ is finite and positive definite.
- **Variance.** $$\operatorname{Var}[\hat\beta_{GLS}\mid X] = \sigma^2(X_*'X_*)^{-1} = \sigma^2(X'\Omega^{-1}X)^{-1}$$.
- **Efficient.** It is the minimum-variance linear unbiased estimator in the generalised model (Aitken's theorem, the Gauss-Markov theorem for the transformed model), so it is at least as precise as OLS. A direct proof is in Section 7.1(d).
- **Normal errors.** If errors are normal, $$\hat\beta_{GLS}$$ is normal with mean $$\beta$$ and variance $$\sigma^2(X'\Omega^{-1}X)^{-1}$$, and the classical $$t$$ and $$F$$ tests apply to the transformed model.
- **Variance estimator.** $$\hat\sigma^2 = (y - X\hat\beta)'\Omega^{-1}(y - X\hat\beta)/(n-k)$$. There is no exact $$R^2$$ counterpart.

## Weighted least squares

If $$\Omega$$ is diagonal with entries $$\omega_i$$, then $$P = \operatorname{diag}(1/\sqrt{\omega_i})$$. Divide each observation (including the intercept column) by $$\sqrt{\omega_i}$$ and run OLS. Observations with larger error variance get less weight. The question of Section 7.5(a) is exactly this case.

*Numerical check.* With one observation having $$\omega = 4$$ and another $$\omega = 1$$, the first row is divided by 2. After division both transformed errors have variance $$\sigma^2$$.

# Feasible GLS

## Structure for an unknown $$\Omega$$

An unrestricted $$\Omega$$ has $$n(n+1)/2$$ distinct elements, which cannot be estimated from $$n$$ observations. So a structure is imposed with a small parameter vector $$\alpha$$: $$\Omega = \Omega(\alpha)$$. Two examples are as follows.

- **AR(1) errors (time series).** $$\Omega(\rho)$$ has entries $$\rho^{\vert t-s\vert }$$, so one parameter $$\rho$$ governs the correlation.
- **Heteroskedasticity linked to a variable.** $$\sigma_i^2 = \sigma^2z_i^\theta$$, so one parameter $$\theta$$ governs how the variance scales with $$z_i$$.

If $$\alpha$$ is estimated consistently by $$\hat\alpha$$, replace $$\Omega$$ by $$\hat\Omega = \Omega(\hat\alpha)$$:

$$
\hat{\hat\beta}_{FGLS} = (X'\hat\Omega^{-1}X)^{-1}X'\hat\Omega^{-1}y.
$$

## Conditions for asymptotic equivalence to GLS

FGLS has the same asymptotic properties as true GLS if two conditions hold.

1. The weighted cross-products are asymptotically equivalent: $$\operatorname{plim}\big(X'\hat\Omega^{-1}X/n - X'\Omega^{-1}X/n\big) = 0$$.
2. The weighted error terms are asymptotically equivalent: $$\operatorname{plim}\big(X'\hat\Omega^{-1}\varepsilon/\sqrt n - X'\Omega^{-1}\varepsilon/\sqrt n\big) = 0$$.

Then FGLS is asymptotically efficient even though $$\hat\alpha$$ is merely consistent, not efficient. In finite samples $$\hat\Omega$$ adds sampling noise, so FGLS may perform worse than theory suggests. It is usually more efficient than OLS when heteroskedasticity or autocorrelation is strong, but with mild departures OLS can outperform FGLS in small samples.

## AR(1) errors in detail

Let $$\varepsilon_t = \rho\varepsilon_{t-1} + u_t$$ with $$\vert \rho\vert <1$$ and $$u_t$$ white noise with variance $$\sigma_u^2$$. The index $$t$$ labels the period.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{Var}(\varepsilon_t) = \rho^2\operatorname{Var}(\varepsilon_{t-1}) + \sigma_u^2$$ | $$u_t$$ is uncorrelated with $$\varepsilon_{t-1}$$. |
| $$\operatorname{Var}(\varepsilon_t) = \dfrac{\sigma_u^2}{1-\rho^2}$$ | Stationarity: $$\operatorname{Var}(\varepsilon_t) = \operatorname{Var}(\varepsilon_{t-1})$$; solve. |
| $$\operatorname{Cov}(\varepsilon_t,\varepsilon_{t-h}) = \rho^h\dfrac{\sigma_u^2}{1-\rho^2}$$ | Repeated substitution of $$\varepsilon_{t-1} = \rho\varepsilon_{t-2} + u_{t-1}$$, and so on. |

The transformation (Prais-Winsten) is

$$
(Py)_1 = \sqrt{1-\rho^2}\,y_1, \qquad (Py)_t = y_t - \rho y_{t-1}\ (t\ge2),
$$

with the same transformation applied to every column of $$X$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{Var}(\sqrt{1-\rho^2}\,\varepsilon_1) = (1-\rho^2)\dfrac{\sigma_u^2}{1-\rho^2} = \sigma_u^2$$ | First transformed error. |
| $$\varepsilon_t - \rho\varepsilon_{t-1} = u_t$$ with variance $$\sigma_u^2$$ | Definition of AR(1). Each later transformed error is $$u_t$$. |
| The transformed errors are mutually uncorrelated | $$u_t$$ is uncorrelated with all earlier errors, including $$\varepsilon_1$$. |

So the transformed errors are classical with variance $$\sigma_u^2$$. In practice $$\rho$$ is estimated by regressing OLS residuals on their own lag; this fails if a lagged dependent variable is a regressor (Lecture Note 4, Section 5.4).

## Which estimator to use

| Knowledge about $$\Omega$$ | Estimator | Inference |
|:--------------------------|:--------------------------|:--------------------------|
| Fully known | GLS | Classical $$t$$ and $$F$$ on the transformed model |
| Unknown, structure known | FGLS | Valid asymptotically |
| Completely unknown | OLS (or IV if endogeneity exists) | Robust variance only |

For completely unknown heteroskedasticity the robust variance for OLS is the sandwich with the diagonal middle matrix estimated from residuals:

$$
\widehat{\operatorname{Var}}(b) = (X'X)^{-1}\Big[\sum_ie_i^2x_ix_i'\Big](X'X)^{-1}.
$$

> **Remark.** The robust variance corrects the standard errors but not the efficiency. It is the right tool when no model for $$\Omega$$ is credible. If a model is credible, FGLS gains precision as well.

# Instrumental Variables in the Generalised Model

IV and OLS both stay consistent when $$\Omega$$ is not the identity. For IV in the exactly identified case, $$\operatorname{Var}(Z'\varepsilon/\sqrt n) = \sigma^2Z'\Omega Z/n$$. By the argument of Lecture Note 4, Section 3.4,

$$
V_{IV} = \frac{\sigma^2}nQ_{zx}^{-1}\operatorname{plim}\Big(\frac{Z'\Omega Z}n\Big)Q_{xz}^{-1}, \qquad Q_{zx} = \operatorname{plim}\frac{Z'X}n.
$$

For 2SLS replace $$Q_{zx}^{-1}$$ by the matrix $$G$$ of Lecture Note 4, Section 4.3. This is the asymptotic covariance matrix of the IV estimator in the generalised regression model, and it is the reason heteroskedasticity-robust or cluster-robust IV standard errors differ from the classical ones.

## Does the answer change if heteroskedasticity is replaced by autocorrelation?

The results of Sections 2 to 6 are written in terms of a general $$\Omega$$, so they hold for both. What changes is the structure of $$X'\Omega X/n$$ in (2.2). Under pure heteroskedasticity $$\Omega$$ is diagonal and the double sum reduces to $$\frac1n\sum_i\sigma_i^2x_ix_i'/\sigma^2$$, which is estimated consistently by $$\frac1n\sum_ie_i^2x_ix_i'$$ (White). Under autocorrelation or clustering the off-diagonal terms must be kept, so one needs an estimator that sums the cross-products within clusters (the cluster-robust form of Section 3) or over lags (Newey-West). The efficiency result (GLS is best linear unbiased) holds in both cases.

# Past-Year Questions

## Mid-semester 2021, Question 1: lagged dependent variable and heteroskedasticity

> **Question.** (a) The true model is $$y_t = x_t'\beta + \delta y_{t-1} + \varepsilon_t$$ but $$y_t = x_t'\beta + u_t$$ is estimated. Are the OLS assumptions reasonable? (b) With $$\operatorname{Var}(\varepsilon_i\mid X) = \sigma_i^2 = \sigma^2(X_i)$$, find $$\operatorname{Var}(b\mid X)$$. (c) Show $$b_{GLS}$$ is unbiased. (d) Show $$\operatorname{Var}(b_{GLS}\mid X)\preceq\operatorname{Var}(b\mid X)$$. (e) Show $$b_{GLS}$$ is consistent. (f) Find its asymptotic distribution.

**Solution.**

*(a) Omitting the lagged dependent variable.* The error of the estimated equation is $$u_t = \delta y_{t-1} + \varepsilon_t$$. The OLS assumptions are not reasonable, for three reasons.

1. **Exogeneity fails (A3).** $$y_{t-1}$$ is built from $$x_{t-1}$$ and $$\varepsilon_{t-1}$$, so it is correlated with $$x_t$$ whenever the regressors are persistent over time. Then $$E[u_t\mid X] = \delta E[y_{t-1}\mid X]\ne0$$.
2. **OLS is biased and inconsistent.** This is the omitted-variable problem of Lecture Note 1, Section 3.6. With $$b = (X'X)^{-1}X'y$$,

$$
b = \beta + \delta(X'X)^{-1}X'y_{-1} + (X'X)^{-1}X'\varepsilon, \qquad \operatorname{plim}\,b = \beta + \delta Q^{-1}\operatorname{plim}\frac{X'y_{-1}}n\ne\beta,
$$

unless $$\delta = 0$$ or $$X$$ is asymptotically uncorrelated with the lag.

3. **No autocorrelation (A4) fails.** $$u_t$$ and $$u_{t-1}$$ both contain terms in $$y$$ that are correlated across time ($$u_{t-1}$$ contains $$\delta y_{t-2}$$, and $$y_{t-1}$$ depends on $$y_{t-2}$$), so $$\operatorname{Cov}(u_t,u_{t-1})\ne0$$. Standard errors from $$\sigma^2(X'X)^{-1}$$ are then also wrong.

*Remedy.* Put $$y_{t-1}$$ in the model and estimate $$y_t = x_t'\beta + \delta y_{t-1} + \varepsilon_t$$ by OLS. This is consistent and asymptotically normal if $$\varepsilon_t$$ is serially uncorrelated and $$E[\varepsilon_t\mid x_t,y_{t-1},y_{t-2},\dots] = 0$$ (weak exogeneity). It is biased in finite samples, because strict exogeneity fails: $$\varepsilon_t$$ affects $$y_t$$, which is a regressor at $$t+1$$. If the residuals still show serial correlation (check with a Breusch-Godfrey test), $$y_{t-1}$$ is correlated with $$\varepsilon_t$$ and OLS is inconsistent even with the lag included. The fix is then IV or GMM, using lagged $$x$$ as instruments (Lecture Notes 4 and 5).

*(b) Variance of OLS under heteroskedasticity.* Let $$D = \operatorname{diag}(\sigma_1^2,\dots,\sigma_n^2)$$ with $$\sigma_i^2 = \sigma^2(X_i)$$, errors uncorrelated across observations, so $$E[\varepsilon\varepsilon'\mid X] = D$$.

$$
\operatorname{Var}(b\mid X) = (X'X)^{-1}X'E[\varepsilon\varepsilon'\mid X]X(X'X)^{-1} = (X'X)^{-1}X'DX(X'X)^{-1}.
$$

*(c) Unbiasedness of $$b_{GLS}$$.*

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b_{GLS} = (X'D^{-1}X)^{-1}X'D^{-1}(X\beta + \varepsilon)$$ | Section 4.2 with $$\Omega = D/\sigma^2$$ (the scalar cancels). |
| $$= \beta + (X'D^{-1}X)^{-1}X'D^{-1}\varepsilon$$ | $$(X'D^{-1}X)^{-1}X'D^{-1}X = I$$. |
| $$E[b_{GLS}\mid X] = \beta + (X'D^{-1}X)^{-1}X'D^{-1}E[\varepsilon\mid X] = \beta$$ | $$D$$ is a known function of $$X$$, so the matrix is non-random given $$X$$. |

Hence $$b_{GLS}$$ is unbiased conditionally on $$X$$ and, by iterated expectations, unconditionally.

*(d) $$\operatorname{Var}(b_{GLS}\mid X)\preceq\operatorname{Var}(b\mid X)$$.*

*Transformation route.* Divide each observation by $$\sigma_i$$: $$Y_i/\sigma_i = (x_i/\sigma_i)'\beta + \varepsilon_i/\sigma_i$$. The transformed error has mean 0 and variance $$\sigma_i^2/\sigma_i^2 = 1$$, uncorrelated across $$i$$, so the transformed model satisfies A1 to A4. OLS on the transformed data is exactly

$$
\Big[\sum_i\frac{x_ix_i'}{\sigma_i^2}\Big]^{-1}\sum_i\frac{x_iY_i}{\sigma_i^2} = (X'D^{-1}X)^{-1}X'D^{-1}Y = b_{GLS}.
$$

By the Gauss-Markov theorem applied to the transformed model, it has the smallest variance among linear unbiased estimators of $$\beta$$. The OLS estimator $$b$$ is a linear unbiased estimator of $$\beta$$ (a linear function of $$Y$$ with known weights), so $$\operatorname{Var}(b_{GLS}\mid X)\preceq\operatorname{Var}(b\mid X)$$.

*Direct matrix proof.* Write $$b = CY$$ with $$C = (X'X)^{-1}X'$$ and $$b_{GLS} = AY$$ with $$A = (X'D^{-1}X)^{-1}X'D^{-1}$$. Both are unbiased for all $$\beta$$, so $$CX = AX = I$$. Let $$H = C - A$$, so $$HX = 0$$. Since $$\operatorname{Var}(Y\mid X) = D$$:

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{Var}(b\mid X) = CDC' = (A + H)D(A + H)'$$ | Substitute $$C = A + H$$. |
| $$= ADA' + ADH' + HDA' + HDH'$$ | Expand. |
| $$ADH' = (X'D^{-1}X)^{-1}X'D^{-1}DH' = (X'D^{-1}X)^{-1}X'H'$$ | $$D^{-1}D = I$$. |
| $$= (X'D^{-1}X)^{-1}(HX)' = 0$$ | $$HX = 0$$. |
| $$HDA' = (ADH')' = 0$$ | Transpose of the previous line ($$D$$ symmetric). |
| $$ADA' = (X'D^{-1}X)^{-1}X'D^{-1}DD^{-1}X(X'D^{-1}X)^{-1} = (X'D^{-1}X)^{-1}$$ | $$D^{-1}DD^{-1} = D^{-1}$$ and $$A^{-1}$$-type cancellation. |
| $$\operatorname{Var}(b\mid X) = (X'D^{-1}X)^{-1} + HDH'$$ | Combine. |
| $$\operatorname{Var}(b\mid X)\succeq\operatorname{Var}(b_{GLS}\mid X) = (X'D^{-1}X)^{-1}$$ | $$HDH'$$ is positive semi-definite because $$D$$ is positive definite. |

Equality holds only when $$H = 0$$, that is, when $$D$$ is proportional to $$I$$.

*(e) Consistency of $$b_{GLS}$$.* Assumptions (the minimum): (i) the observations $$(x_i,\varepsilon_i)$$ are i.i.d.; (ii) $$E[\varepsilon_i\mid x_i] = 0$$ and $$\operatorname{Var}(\varepsilon_i\mid x_i) = \sigma_i^2$$ with $$\sigma_i^2$$ bounded away from zero; (iii) $$Q_D = \operatorname{plim}\frac1n\sum_ix_ix_i'/\sigma_i^2 = E[x_ix_i'/\sigma_i^2]$$ is finite and positive definite.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b_{GLS} - \beta = \Big(\dfrac{X'D^{-1}X}n\Big)^{-1}\dfrac{X'D^{-1}\varepsilon}n$$ | Part (c), divided by $$n$$. |
| $$\dfrac{X'D^{-1}\varepsilon}n = \dfrac1n\sum_iw_i$$, $$w_i = \dfrac{x_i\varepsilon_i}{\sigma_i^2}$$ | $$D^{-1}$$ is diagonal. |
| $$E[w_i] = E\big[x_iE[\varepsilon_i\mid x_i]/\sigma_i^2\big] = 0$$ | Iterated expectations and assumption (ii). |
| $$\operatorname{Var}(w_i) = E\big[x_ix_i'\sigma_i^2/\sigma_i^4\big] = E[x_ix_i'/\sigma_i^2] = Q_D$$ | $$E[\varepsilon_i^2\mid x_i] = \sigma_i^2$$. |
| $$\operatorname{Var}(\bar w) = Q_D/n\to0$$ | Independence across $$i$$. |
| $$\operatorname{plim}\bar w = 0$$ | Zero mean and vanishing variance give mean-square convergence. |
| $$\operatorname{plim}\,b_{GLS} = \beta + Q_D^{-1}\cdot0 = \beta$$ | Slutsky. |

*(f) Asymptotic distribution.*

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\sqrt n(b_{GLS} - \beta) = \Big(\dfrac{X'D^{-1}X}n\Big)^{-1}\dfrac1{\sqrt n}\sum_iw_i$$ | Multiply part (e) by $$\sqrt n$$. |
| $$n^{-1/2}\sum_iw_i\xrightarrow{d}N(0,Q_D)$$ | The $$w_i$$ are i.i.d. with mean 0 and variance $$Q_D$$; central limit theorem. |
| The first factor $$\xrightarrow{p}Q_D^{-1}$$ | Weak law, assumption (iii). |
| $$\sqrt n(b_{GLS} - \beta)\xrightarrow{d}N(0,Q_D^{-1}Q_DQ_D^{-1}) = N(0,Q_D^{-1})$$ | Slutsky and the linear-map rule. |

So the mean is $$\beta$$ and the variance is $$Q_D^{-1}/n$$, estimated by $$(X'D^{-1}X)^{-1}$$. If $$D$$ is estimated, the feasible-GLS conditions of Section 5.2 apply.

> **Intuition.** Weighting each observation by the inverse of its variance is the best way to combine observations of unequal quality. The direct proof shows that any other linear unbiased estimator, including OLS, equals GLS plus an orthogonal noise term.

## Mid-semester 2023, Question 1: the weighted estimator

> **Question.** The model is $$y = X\beta + \varepsilon$$ with $$E[\varepsilon\mid X] = 0$$, $$\operatorname{rank}(X) = k$$ and $$\operatorname{Var}(\varepsilon\mid X) = \sigma^2I$$. The matrix $$W$$ is a known symmetric $$n\times n$$ matrix that may depend on $$X$$. The estimator is $$\hat\beta = (X'WX)^{-1}X'Wy$$. (a) Is it unbiased? (b) Is it consistent? (c) Find its asymptotic distribution.

**Solution.**

*(a) Unbiasedness.*

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\hat\beta = \beta + (X'WX)^{-1}X'W\varepsilon$$ | Substitute $$y$$; $$(X'WX)^{-1}X'WX = I$$. |
| $$E[\hat\beta\mid X] = \beta + (X'WX)^{-1}X'WE[\varepsilon\mid X] = \beta$$ | $$W$$ may depend on $$X$$ and is then non-random given $$X$$. |
| $$E[\hat\beta] = \beta$$ | Iterated expectations. |

This requires $$X'WX$$ to be invertible.

*(b) Consistency.* Assume $$\operatorname{plim}X'WX/n = Q_W$$ is finite and invertible. Then $$\hat\beta - \beta = (X'WX/n)^{-1}X'W\varepsilon/n$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$E[X'W\varepsilon/n\mid X] = X'WE[\varepsilon\mid X]/n = 0$$ | Conditional mean. |
| $$\operatorname{Var}\Big[\dfrac{X'W\varepsilon}n\Big\vert X\Big] = \dfrac1{n^2}X'W\,E[\varepsilon\varepsilon'\mid X]\,W'X$$ | $$\operatorname{Var}(Ay) = A\operatorname{Var}(y)A'$$ with $$A = X'W/n$$. |
| $$= \dfrac{\sigma^2}n\cdot\dfrac{X'W^2X}n$$ | $$E[\varepsilon\varepsilon'\mid X] = \sigma^2I$$ and $$W' = W$$. |
| $$\operatorname{Var}\Big[\dfrac{X'W\varepsilon}n\Big] = \dfrac{\sigma^2}nE\Big[\dfrac{X'W^2X}n\Big]\to0$$ | The conditional mean is the constant 0, so the unconditional variance is the average of the conditional one; $$E[X'W^2X/n]$$ is finite. |
| $$\operatorname{plim}X'W\varepsilon/n = 0$$ | Mean zero and variance tending to zero. |
| $$\operatorname{plim}\hat\beta = \beta + Q_W^{-1}\cdot0 = \beta$$ | Slutsky. |

*(c) Asymptotic distribution.*

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\sqrt n(\hat\beta - \beta) = \Big(\dfrac{X'WX}n\Big)^{-1}\dfrac{X'W\varepsilon}{\sqrt n}$$ | Multiply by $$\sqrt n$$. |
| $$X'W\varepsilon$$ has conditional mean 0 and conditional variance $$\sigma^2X'W^2X$$ | Part (b). |
| $$\dfrac{X'W\varepsilon}{\sqrt n}\xrightarrow{d}N(0,\sigma^2Q_{W^2})$$, $$Q_{W^2} = \operatorname{plim}X'W^2X/n$$ | Central limit theorem. |
| $$\sqrt n(\hat\beta - \beta)\xrightarrow{d}N\big(0,\sigma^2Q_W^{-1}Q_{W^2}Q_W^{-1}\big)$$ | Slutsky and the linear-map rule. |

In large samples, $$\hat\beta\overset{a}{\sim}N\big(\beta,\sigma^2(X'WX)^{-1}X'W^2X(X'WX)^{-1}\big)$$.

*Special case: $$W$$ symmetric and idempotent.* Then $$W^2 = W$$, so $$X'WX = X'W'WX = V'V$$ with $$V = WX$$, and $$Q_{W^2} = Q_W$$. The sandwich collapses:

$$
\hat\beta - \beta = (V'V)^{-1}V'\varepsilon, \qquad \sqrt n(\hat\beta - \beta)\xrightarrow{d}N(0,\sigma^2Q_V^{-1}), \quad Q_V = \operatorname{plim}\frac{V'V}n.
$$

This is the distribution of an OLS estimator on the transformed regressors $$V$$. The conditional variance is $$\sigma^2(V'V)^{-1} = \sigma^2(X'WX)^{-1}$$.

> **Intuition.** An arbitrary weighting changes the variance but not the centre. The sandwich form is the general variance of a linear estimator when errors are spherical. It simplifies when the weights are a projection.

## Mid-semester 2023, Question 4: error variance proportional to $$x$$ squared

> **Question.** The model is $$y_i = x_i\beta + \varepsilon_i$$ with $$E[\varepsilon_i] = 0$$, $$\operatorname{Var}(\varepsilon_i\mid x) = \sigma^2x_i^2$$ and errors uncorrelated across $$i$$. Find the variance of OLS and the GLS estimator, and compare.

**Solution.** Here $$E[\varepsilon\varepsilon'\mid X] = \sigma^2M$$ with $$M = \operatorname{diag}(x_1^2,\dots,x_n^2)$$.

*OLS variance.* From the sandwich formula of Section 2.2,

$$
\operatorname{Var}(b\mid X) = \sigma^2(X'X)^{-1}X'MX(X'X)^{-1}, \qquad \operatorname{Var}(b) = \sigma^2E\big[(X'X)^{-1}X'MX(X'X)^{-1}\big].
$$

With a single regressor and no intercept, $$X'X = \sum x_i^2$$ and $$X'MX = \sum x_i^4$$, so $$\operatorname{Var}(b\mid X) = \sigma^2\sum x_i^4/(\sum x_i^2)^2$$. The usual formula $$\sigma^2(X'X)^{-1}$$ would be wrong.

*GLS (weighted least squares).* Divide each equation by $$x_i$$: $$y_i/x_i = \beta + \varepsilon_i/x_i$$, and the new error has variance $$\sigma^2$$, constant. In matrix form $$b_{GLS} = (X'M^{-1}X)^{-1}X'M^{-1}y$$ with variance $$\sigma^2(X'M^{-1}X)^{-1}$$. For one regressor $$X'M^{-1}X = \sum_ix_i^2/x_i^2 = n$$ and $$b_{GLS} = \frac1n\sum_iy_i/x_i$$, the sample mean of $$y_i/x_i$$, with variance $$\sigma^2/n$$.

*Comparison.* By the Cauchy-Schwarz inequality applied to the vectors $$(x_1^2,\dots,x_n^2)$$ and $$(1,\dots,1)$$,

$$
\Big(\sum_ix_i^2\Big)^2\le n\sum_ix_i^4,
$$

so the OLS variance $$\sigma^2\sum x_i^4/(\sum x_i^2)^2\ge\sigma^2/n$$. GLS is at least as precise, as the Gauss-Markov argument of Section 7.1(d) shows.

*Numerical check.* For $$x = (1,2)$$, $$\sum x^4 = 17$$, $$(\sum x^2)^2 = 25$$, so the OLS variance is $$0.68\sigma^2$$, against $$\sigma^2/2 = 0.5\sigma^2$$ for GLS.

> **Intuition.** When larger $$x$$ brings larger noise, OLS gives the noisiest observations the most weight, because they also have the most leverage. GLS reverses this by dividing through by $$x_i$$.

## Mid-semester 2024, Question 4: heteroskedastic errors, OLS and GLS

> **Question.** The model is $$y = X\beta + \varepsilon$$ with $$E[\varepsilon_i\mid x_i] = 0$$, $$E[\varepsilon_i^2\mid x_i] = \sigma_i^2$$, errors uncorrelated, so $$E[\varepsilon\varepsilon'\mid X] = D = \operatorname{diag}(\sigma_1^2,\dots,\sigma_n^2)$$. (i) Find the variance of OLS. (ii) Describe the GLS estimator and its properties.

**Solution.**

*(i) OLS variance.* From $$b - \beta = (X'X)^{-1}X'\varepsilon$$,

$$
\operatorname{Var}(b\mid X) = E\big[(X'X)^{-1}X'\varepsilon\varepsilon'X(X'X)^{-1}\mid X\big] = (X'X)^{-1}X'DX(X'X)^{-1}.
$$

*(ii) GLS.* $$b_{GLS} = (X'D^{-1}X)^{-1}X'D^{-1}y = \beta + (X'D^{-1}X)^{-1}X'D^{-1}\varepsilon$$, so it is unbiased since $$E[\varepsilon\mid X] = 0$$. Under i.i.d. sampling with $$\operatorname{plim}X'D^{-1}X/n = Q_D$$ positive definite it is consistent and asymptotically normal. The derivations are in Section 7.1, parts (c), (e) and (f). The result is

$$
\sqrt n(b_{GLS} - \beta)\xrightarrow{d}N(0,Q_D^{-1}), \qquad b_{GLS}\overset{a}{\sim}N\Big(\beta,\frac1nQ_D^{-1}\Big).
$$

The variance is estimated by $$(X'D^{-1}X)^{-1}$$. It is no larger than that of OLS (Section 7.1(d)).

> **Intuition.** OLS treats all observations as equally informative. When some are noisier than others, weighting by precision gives a smaller variance, and the proof shows OLS is simply GLS plus an uninformative term.

## Final examination 2022, Question 1: heteroskedasticity and spatial correlation

> **Question.** (a) The model is $$y_i = x_i'\beta + \varepsilon_i$$ with $$E[\varepsilon_i\mid x_i] = 0$$ and $$\operatorname{Var}(\varepsilon_i) = \sigma^2x_{1i}^2$$, where $$x_{1i}$$ is the first variable. Find an efficient estimator and its variance. (b) Unobservables in $$\varepsilon_i$$ are correlated across neighbouring villages. Is inference on $$\beta$$ affected?

**Solution.**

*(a) Heteroskedasticity proportional to a regressor squared.* Assume $$x_{1i}$$ is never zero. The method is identical if the variance depends on any other single regressor $$x_{ji}$$.

**Step 1: diagnosis.** $$E[\varepsilon\mid x] = 0$$, so OLS is unbiased and consistent, but $$\operatorname{Var}(\varepsilon\mid X) = \sigma^2\Omega$$ with $$\Omega = \operatorname{diag}(x_{11}^2,\dots,x_{1n}^2)\ne I$$. OLS is not efficient and its usual standard errors are invalid. Because $$\Omega$$ is known up to the scalar $$\sigma^2$$, GLS (here weighted least squares) is the efficient estimator.

**Step 2: the transformation matrix.** $$P = \operatorname{diag}(1/x_{11},\dots,1/x_{1n})$$, so that $$P\Omega P' = I$$ (the sign of $$x_{1i}$$ is irrelevant because it is squared). Divide every term of observation $$i$$ by $$x_{1i}$$:

$$
\frac{y_i}{x_{1i}} = \sum_{j=1}^k\beta_j\frac{x_{ji}}{x_{1i}} + \frac{\varepsilon_i}{x_{1i}}, \qquad \operatorname{Var}\Big(\frac{\varepsilon_i}{x_{1i}}\Big\vert x_i\Big) = \frac{\sigma^2x_{1i}^2}{x_{1i}^2} = \sigma^2.
$$

The transformed error has zero mean and constant variance, and errors remain uncorrelated across $$i$$, so the classical assumptions hold. The coefficient on $$x_{1i}$$ ($$\beta_1$$) becomes the intercept of the transformed regression, because $$x_{1i}/x_{1i} = 1$$.

**Step 3: the estimator.** OLS on the transformed data is

$$
\hat\beta_{GLS} = (X'\Omega^{-1}X)^{-1}X'\Omega^{-1}y = \Big(\sum_{i=1}^n\frac{x_ix_i'}{x_{1i}^2}\Big)^{-1}\sum_{i=1}^n\frac{x_iy_i}{x_{1i}^2}.
$$

**Step 4: variance.**

$$
\operatorname{Var}(\hat\beta_{GLS}\mid X) = \sigma^2(X'\Omega^{-1}X)^{-1} = \sigma^2\Big(\sum_i\frac{x_ix_i'}{x_{1i}^2}\Big)^{-1}, \qquad \hat\sigma^2 = \frac1{n-k}\sum_i\frac{(y_i - x_i'\hat\beta_{GLS})^2}{x_{1i}^2}.
$$

For comparison OLS has $$\operatorname{Var}(b\mid X) = \sigma^2(X'X)^{-1}X'\Omega X(X'X)^{-1}$$, which by the Aitken argument is at least as large.

*(b) Correlated unobservables across neighbouring villages.* The error $$\varepsilon_i$$ contains the unobserved factors, and the factors of neighbouring villages are correlated, so $$\operatorname{Cov}(\varepsilon_i,\varepsilon_j)\ne0$$ for neighbours. This is spatial autocorrelation: $$\operatorname{Var}(\varepsilon\mid X) = \sigma^2\Omega$$ where $$\Omega$$ has non-zero off-diagonal entries for neighbouring pairs. Omitted-variable bias is a different problem; it arises only if the same unobservables are also correlated with $$x$$. The question concerns inference, which is affected by the correlation of errors.

OLS is still unbiased and, under conditions on how fast the correlation dies out with distance, consistent (Section 2.2). But $$\operatorname{Var}(b\mid X) = \sigma^2(X'X)^{-1}X'\Omega X(X'X)^{-1}\ne\sigma^2(X'X)^{-1}$$, and the standard errors printed by OLS use $$s^2(X'X)^{-1}$$, so they estimate the wrong object. For a single regressor in clusters of $$m$$ neighbouring villages with error correlation $$\rho$$ and regressor correlation $$\rho_x$$ within clusters, (3.1) gives $$\operatorname{Var}(b\mid X)\approx\frac{\sigma^2}{\sum x^2}[1 + (m-1)\rho_x\rho]$$. The printed variance omits the bracket. With positive spatial correlation in both the regressor and the errors, the bracket exceeds one, standard errors are understated, $$t$$-statistics are inflated, and $$H_0$$ is rejected too often. So inference about $$\beta$$ is likely to be incorrect. The remedy is cluster-robust or spatial-HAC standard errors, or GLS if the correlation structure can be modelled.

> **Intuition.** Part (a) is about weighting by precision. Part (b) is about the effective number of independent observations. In neither case is the estimator biased; the issue is efficiency in (a) and honesty of the standard errors in (b).

## Final examination 2023, Question 3: spatially correlated unobservables

> **Question.** The model is $$y_i = x_i'\beta + \varepsilon_i$$, where $$i$$ indexes villages. Unobservables in $$\varepsilon_i$$ are correlated across neighbouring villages. Discuss the consequences for OLS inference.

**Solution.** $$\operatorname{Cov}(\varepsilon_i,\varepsilon_j)\ne0$$ for neighbours, so $$\operatorname{Var}(\varepsilon\mid X) = \sigma^2\Omega$$ has non-zero off-diagonal entries.

**Step 1: OLS remains unbiased and consistent for $$\beta$$** (if the unobservables are uncorrelated with $$x$$): $$b - \beta = (X'X)^{-1}X'\varepsilon$$ and $$E[\varepsilon\mid X] = 0$$.

**Step 2: the true variance.** $$\operatorname{Var}(b\mid X) = (X'X)^{-1}X'(\sigma^2\Omega)X(X'X)^{-1}\ne\sigma^2(X'X)^{-1}$$, because the middle matrix contains the cross-terms $$\omega_{ij}x_ix_j'$$ that vanish only if $$\Omega = I$$.

**Step 3: what OLS reports.** The software reports $$s^2(X'X)^{-1}$$, and $$s^2\approx\sigma^2$$ in a large sample. It therefore ignores the cross-terms.

**Step 4: direction and size.** For one demeaned regressor and clusters of $$m$$ neighbouring villages with error correlation $$\rho$$ and regressor correlation $$\rho_x$$ within a cluster, (3.1) gives

$$
\operatorname{Var}(b\mid X)\approx\frac{\sigma^2}{\sum x^2}\big[1 + (m-1)\rho_x\rho\big].
$$

The reported variance is the first factor only. Spatial clustering means $$\rho>0$$ and, because neighbouring villages resemble each other in $$x$$, $$\rho_x>0$$, so the bracket exceeds one. For $$m = 20$$, $$\rho_x = 0.5$$ and $$\rho = 0.2$$ the factor is $$2.9$$ and the true standard error is about $$\sqrt{2.9}\approx1.7$$ times the reported one.

**Conclusion.** Standard errors are too small, $$t$$-statistics too large, confidence intervals too narrow, and $$H_0$$ is rejected more often than the nominal level. Inference on $$\beta$$ is therefore likely to be wrong, even though the point estimate is fine. The fix is cluster-robust or spatial-HAC standard errors, or GLS if $$\Omega$$ can be modelled (Sections 3 and 5).

> **Intuition.** Neighbouring villages carry overlapping information, so 100 villages may be worth far fewer than 100 independent observations. A standard error that counts them as independent overstates the precision.

# Summary {-}

In the generalised regression model $$\operatorname{Var}(\varepsilon\mid X) = \sigma^2\Omega$$ with $$\Omega\ne I$$. OLS stays unbiased (only $$E[\varepsilon\mid X] = 0$$ is needed) and is consistent when $$X'\Omega X/n$$ has a finite limit, but its variance is $$\sigma^2(X'X)^{-1}X'\Omega X(X'X)^{-1}$$, so the usual standard errors are wrong and OLS is no longer efficient. With clusters of size $$m$$, error correlation $$\rho$$ and regressor correlation $$\rho_x$$, the true variance exceeds the reported one by the factor $$1 + (m-1)\rho_x\rho$$, so $$t$$-statistics are inflated.

GLS premultiplies the model by $$P = \Lambda^{-1/2}C'$$, where $$\Omega = C\Lambda C'$$, so that $$P\Omega P' = I$$ and the transformed errors are classical. This gives $$\hat\beta_{GLS} = (X'\Omega^{-1}X)^{-1}X'\Omega^{-1}y$$ with variance $$\sigma^2(X'\Omega^{-1}X)^{-1}$$. It is unbiased and, by the Gauss-Markov theorem for the transformed model (or by the direct matrix argument $$\operatorname{Var}(b) = \operatorname{Var}(b_{GLS}) + HDH'$$), no linear unbiased estimator has smaller variance. When $$\Omega$$ is diagonal GLS is weighted least squares. When $$\Omega$$ is known only up to a few parameters, FGLS replaces $$\Omega$$ by an estimate and has the same asymptotic properties as GLS under two equivalence conditions; for AR(1) errors the Prais-Winsten transformation uses $$\sqrt{1-\rho^2}\,y_1$$ and $$y_t - \rho y_{t-1}$$. When the structure of $$\Omega$$ is unknown, OLS with a robust (heteroskedasticity-robust or cluster-robust) variance is the only feasible option. IV and 2SLS remain consistent under a general $$\Omega$$ but need robust variances.
