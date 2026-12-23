---
layout: single
title: "Note 4 Endogeneity Instrumental Variables and 2SLS"
date: 2026-12-06
subject: "Econometrics I"
toc: true
wide: true
order: 4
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

This section lists the results used later without derivation. Notation: the model is $$y_i = x_i'\beta + \varepsilon_i$$ for $$i = 1,\dots,n$$, where $$i$$ labels the observation, $$x_i$$ is the $$k\times 1$$ vector of regressors and $$\varepsilon_i$$ is the error. The instrument vector is $$z_i$$, of dimension $$l\times 1$$. In matrix form $$y = X\beta + \varepsilon$$, with $$X$$ of size $$n\times k$$ and $$Z$$ of size $$n\times l$$. Sums run over $$i = 1,\dots,n$$.

| Result | Meaning | Used in |
|:--------------------------|:-----------------------------------|:------------|
| $$X'Z = \sum_i x_iz_i'$$, $$Z'Z = \sum_i z_iz_i'$$, $$Z'\varepsilon = \sum_i z_i\varepsilon_i$$, $$Z'y = \sum_i z_iy_i$$ | A matrix product of data matrices is a sum of cross-products of rows. | 3, 4 |
| Weak law of large numbers: $$\frac1n\sum_i z_ix_i' \xrightarrow{p} E[z_ix_i']$$ | Sample averages converge to expectations (Lecture Note 2, Section 2.4). | 2, 3, 4 |
| Slutsky and continuous mapping: $$A_n\xrightarrow{p}A$$ implies $$A_n^{-1}\xrightarrow{p}A^{-1}$$ and $$A_nB_n\xrightarrow{p}AB$$ | Limits pass through sums, products and inverses (Lecture Note 2, Section 2.3). | 2, 3, 4 |
| Central limit theorem: $$\frac1{\sqrt n}\sum_iz_i\varepsilon_i \xrightarrow{d} N(0,\Omega)$$ with $$\Omega = E[\varepsilon_i^2z_iz_i']$$ | The mean is zero because $$E[z_i\varepsilon_i] = 0$$; the variance is $$\Omega$$ because $$\operatorname{Var}(z\varepsilon) = E[\varepsilon^2zz'] - 0$$. | 3.4, 4.3 |
| If $$A_n\xrightarrow{p}A$$ and $$w_n\xrightarrow{d}N(0,\Omega)$$ then $$A_nw_n\xrightarrow{d}N(0,A\Omega A')$$ | The sandwich form arises from a constant matrix applied to a normal vector. | 3.4, 4.3 |
| Projection matrix $$P_Z = Z(Z'Z)^{-1}Z'$$ and $$M_Z = I - P_Z$$: symmetric, idempotent, $$P_ZZ = Z$$, $$M_ZZ = 0$$ | $$P_Zy$$ is the fitted value from regressing $$y$$ on $$Z$$ (Lecture Note 1, Section 2.3). | 4 |
| $$A\succeq B$$ means $$A - B$$ is positive semi-definite; if $$A\succeq B\succ 0$$ then $$B^{-1}\succeq A^{-1}$$ | Inverting reverses the matrix ordering. Proof below. | 4.6 |
| $$\operatorname{Cov}(a, b) = E[ab] - E[a]E[b]$$; $$\operatorname{Cov}(a, c_1b_1 + c_2b_2) = c_1\operatorname{Cov}(a,b_1) + c_2\operatorname{Cov}(a,b_2)$$ | Covariance is bilinear. | 2.1, 2.4, 3.6 |
| $$\sum_i(z_i - \bar z)y_i = \sum_iz_iy_i - \bar z\sum_iy_i$$ | Centring identity used for sample covariances. | 3.7 |
| Frisch-Waugh-Lovell theorem | Lecture Note 1, Section 2.4. | 5.7 |

**Proof of the inverse-ordering rule.** Let $$A\succeq B\succ 0$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$A - B \succeq 0$$ | Hypothesis. |
| $$B^{-1/2}AB^{-1/2} - I \succeq 0$$ | Pre- and post-multiply by the symmetric matrix $$B^{-1/2}$$; this preserves positive semi-definiteness because $$q'B^{-1/2}(A-B)B^{-1/2}q = (B^{-1/2}q)'(A-B)(B^{-1/2}q) \ge 0$$. |
| All eigenvalues of $$B^{-1/2}AB^{-1/2}$$ are at least 1 | A symmetric matrix minus $$I$$ is positive semi-definite exactly when every eigenvalue is at least 1. |
| All eigenvalues of $$B^{1/2}A^{-1}B^{1/2}$$ are at most 1 | This matrix is the inverse of the previous one, and eigenvalues of an inverse are reciprocals. |
| $$I - B^{1/2}A^{-1}B^{1/2} \succeq 0$$ | Eigenvalues of $$I$$ minus the matrix are non-negative. |
| $$B^{-1} - A^{-1} \succeq 0$$ | Pre- and post-multiply by $$B^{-1/2}$$. |

## Asymptotic variance and finite-sample variance

If $$\sqrt n(\hat\theta - \theta)\xrightarrow{d}N(0,V)$$, then in large samples $$\hat\theta$$ is approximately $$N(\theta, V/n)$$. Some derivations write the variance with a factor $$1/n$$ and some without it, because sums are not divided by $$n$$. The two are the same quantity expressed with and without the $$1/n$$ scaling, so check which one a question asks for.

# Endogeneity

A regressor is **endogenous** when it is correlated with the error term. OLS then converges to the wrong number however large the sample. The model is $$y_i = x_i'\beta + \varepsilon_i$$. OLS needs the exogeneity condition $$E[x_i\varepsilon_i] = 0$$, and endogeneity means $$E[x_i\varepsilon_i] \ne 0$$.

Split the regressors as $$x_i = (x_{1i}, x_{2i})$$, where $$x_{1i}$$ are exogenous ($$E[x_{1i}\varepsilon_i] = 0$$) and $$x_{2i}$$ are endogenous ($$E[x_{2i}\varepsilon_i] \ne 0$$).

## Four sources of endogeneity

**Omitted variables.** Suppose the true model is $$y = bx + gw + u$$ and $$w$$ (for example ability) is left out and is correlated with $$x$$. The error of the estimated model is $$\varepsilon = gw + u$$, so $$\operatorname{Cov}(x,\varepsilon) = g\operatorname{Cov}(x,w) + \operatorname{Cov}(x,u) = g\operatorname{Cov}(x,w)$$, which is not zero if $$g \ne 0$$ and $$\operatorname{Cov}(x,w) \ne 0$$.

**Measurement error.** The regressor is observed with noise. This is derived in Section 2.5.

**Simultaneity or reverse causality.** The dependent variable also affects the regressor. Quantity demanded and price are determined together. Let demand be $$Q = a_0 + a_1P + a_2\,\text{Income} + e_D$$ and supply be $$Q = b_0 + b_1P + b_2\,\text{InputPrice} + e_S$$. Here $$P$$ is price, $$Q$$ is quantity, and $$e_D$$ and $$e_S$$ are demand and supply shocks.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$a_0 + a_1P + a_2\,\text{Income} + e_D = b_0 + b_1P + b_2\,\text{InputPrice} + e_S$$ | Market clearing: demand equals supply. |
| $$(a_1 - b_1)P = (b_0 - a_0) + b_2\,\text{InputPrice} - a_2\,\text{Income} + e_S - e_D$$ | Collect terms in $$P$$ on the left. |
| $$P = \dfrac{(b_0 - a_0) + b_2\,\text{InputPrice} - a_2\,\text{Income} + e_S - e_D}{a_1 - b_1}$$ | Divide by $$a_1 - b_1 \ne 0$$. |
| $$\operatorname{Cov}(P, e_D) = \dfrac{\operatorname{Cov}(e_S - e_D,\, e_D)}{a_1 - b_1} = \dfrac{-\operatorname{Var}(e_D)}{a_1 - b_1}$$ | Income and input price are exogenous; assume $$\operatorname{Cov}(e_S, e_D) = 0$$. |

Price is therefore correlated with the demand error, and OLS on the demand equation is inconsistent. In this example Income is exogenous and Price is endogenous.

**Expectations or dynamics.** Future expectations influence current behaviour, or a lagged dependent variable appears together with serially correlated errors. In the second case $$Y_{t-1}$$ is correlated with $$\varepsilon_t$$ because both contain $$\varepsilon_{t-1}$$. This is worked through in Section 5.4.

## OLS is biased and inconsistent

Replace the exogeneity assumption by $$E[\varepsilon_i\mid x_i] = \eta_i \ne 0$$. This implies $$E[x_i\varepsilon_i] = \gamma$$, a non-zero vector.

**Step 1: bias.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b = (X'X)^{-1}X'y = (X'X)^{-1}X'(X\beta + \varepsilon)$$ | Substitute the model. |
| $$= \beta + (X'X)^{-1}X'\varepsilon$$ | $$(X'X)^{-1}X'X = I$$. |
| $$E[b\mid X] = \beta + (X'X)^{-1}X'\eta \ne \beta$$ | $$E[\varepsilon\mid X] = \eta \ne 0$$. |

**Step 2: inconsistency.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b = \beta + \Big(\dfrac{X'X}{n}\Big)^{-1}\Big(\dfrac{X'\varepsilon}{n}\Big)$$ | Divide numerator and denominator by $$n$$. |
| $$\dfrac{X'X}{n}\xrightarrow{p}Q_{xx} = E[x_ix_i']$$ and $$\dfrac{X'\varepsilon}{n}\xrightarrow{p}\gamma = E[x_i\varepsilon_i]$$ | Weak law of large numbers; $$Q_{xx}$$ is assumed finite and positive definite. |
| $$\operatorname{plim}\,b = \beta + Q_{xx}^{-1}\gamma$$ | Slutsky. |

Since $$\gamma \ne 0$$ and $$Q_{xx}^{-1}$$ is invertible, $$Q_{xx}^{-1}\gamma \ne 0$$. OLS converges to $$\beta$$ plus a bias term. More data does not fix this.

## Smearing: every coefficient is inconsistent

Suppose only the last regressor $$x_k$$ is endogenous, so $$\gamma = (0,\dots,0,\gamma_k)'$$. Then

$$
\operatorname{plim}\,b = \beta + \gamma_k\times(\text{last column of }Q_{xx}^{-1}).
$$

The asymptotic bias of $$b_j$$ is $$\gamma_k[Q_{xx}^{-1}]_{jk}$$, the $$(j,k)$$ element of $$Q_{xx}^{-1}$$. This is zero only if the $$j$$-th regressor is uncorrelated with the $$k$$-th in the sense that $$[Q_{xx}^{-1}]_{jk} = 0$$. In general regressors are correlated, so the error of the endogenous variable spreads onto every coefficient. This is called **smearing**.

*Two-regressor check.* Let $$Q = \begin{pmatrix}q_{11} & q_{12}\\ q_{12} & q_{22}\end{pmatrix}$$, so $$Q^{-1} = \frac1{\det Q}\begin{pmatrix}q_{22} & -q_{12}\\ -q_{12} & q_{11}\end{pmatrix}$$. If only $$x_2$$ is endogenous with $$E[x_2\varepsilon] = c$$, the bias of $$b_1$$ is $$-c\,q_{12}/\det Q$$, which is zero only when $$q_{12} = 0$$.

## The simple-regression case

With one regressor and an intercept the bias reduces to

$$
\operatorname{plim}\,b_1 = \beta_1 + \frac{\operatorname{Cov}(x,\varepsilon)}{\operatorname{Var}(x)}.
$$

If omitted ability is positively correlated with schooling and positively affects wages, $$\operatorname{Cov}(x,\varepsilon) > 0$$ and the OLS return to schooling is too high (upward bias).

> **Intuition.** OLS attributes to $$x$$ everything that moves with $$x$$, including the effects of unobserved factors that move with $$x$$. The bias is the share of the variation in $$x$$ that is really variation in the error.

## Measurement error

The true model is $$y = X^*\beta + u$$, but the observed regressor is $$X = X^* + V$$, where $$V$$ is measurement error. The assumptions, in population terms, are $$E[u\mid X^*,V] = 0$$, $$E[V] = 0$$, $$E[V'X^*] = 0$$ and $$E[V'u] = 0$$.

**Step 1: rewrite the model in terms of the observed regressor.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$X^* = X - V$$ | Definition of $$V$$. |
| $$y = (X - V)\beta + u = X\beta + w$$ | Substitute. |
| $$w = u - V\beta$$ | Composite error. |

The error $$w$$ contains $$V$$, and $$X = X^* + V$$ also contains $$V$$, so $$X$$ and $$w$$ are correlated.

**Step 2: the two probability limits.** Let $$\Sigma_* = \operatorname{plim}X^{*\prime}X^*/n$$ and $$\Sigma_V = \operatorname{plim}V'V/n$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{plim}\dfrac{X'X}{n} = \operatorname{plim}\dfrac{(X^*+V)'(X^*+V)}{n}$$ | $$X = X^* + V$$. |
| $$= \Sigma_* + \operatorname{plim}\dfrac{X^{*\prime}V + V'X^*}{n} + \Sigma_V = \Sigma_* + \Sigma_V$$ | Expand; the cross terms have limit zero because $$E[V'X^*] = 0$$. |
| $$\operatorname{plim}\dfrac{X'w}{n} = \operatorname{plim}\dfrac{(X^*+V)'(u - V\beta)}{n}$$ | $$X = X^* + V$$ and the definition of $$w$$. |
| $$= \operatorname{plim}\tfrac{X^{*\prime}u}{n} - \operatorname{plim}\tfrac{X^{*\prime}V}{n}\beta + \operatorname{plim}\tfrac{V'u}{n} - \operatorname{plim}\tfrac{V'V}{n}\beta$$ | Expand into four terms. |
| $$= 0 - 0 + 0 - \Sigma_V\beta = -\Sigma_V\beta$$ | The first three limits are zero by the assumptions; the last is $$\Sigma_V$$. |

**Step 3: combine.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{plim}\,b = \beta + (\Sigma_* + \Sigma_V)^{-1}(-\Sigma_V\beta)$$ | $$b = \beta + (X'X/n)^{-1}(X'w/n)$$. |
| $$= \big[I - (\Sigma_* + \Sigma_V)^{-1}\Sigma_V\big]\beta$$ | Factor out $$\beta$$. |
| $$= (\Sigma_* + \Sigma_V)^{-1}\big[(\Sigma_* + \Sigma_V) - \Sigma_V\big]\beta$$ | Write $$I = (\Sigma_*+\Sigma_V)^{-1}(\Sigma_*+\Sigma_V)$$. |
| $$= (\Sigma_* + \Sigma_V)^{-1}\Sigma_*\,\beta$$ | Simplify. |

This differs from $$\beta$$ whenever $$\Sigma_V\beta \ne 0$$.

**One regressor.** With scalar variances $$\sigma_*^2$$ and $$\sigma_v^2$$,

$$
\operatorname{plim}\,b = \frac{\sigma_*^2}{\sigma_*^2 + \sigma_v^2}\,\beta = \lambda\beta, \qquad 0 < \lambda < 1.
$$

The factor $$\lambda$$ is the **reliability ratio**. OLS is biased towards zero (**attenuation bias**): the more noise, the smaller $$\lambda$$ and the closer the estimate is to zero. With several regressors and only one mismeasured, the other coefficients are also biased.

*Numerical check.* If the true regressor has variance 4 and the noise has variance 1, then $$\lambda = 4/5 = 0.8$$, so OLS recovers only 80 percent of the true coefficient however large the sample.

> **Intuition.** Noise in the regressor adds variation to $$x$$ that has no relation to $$y$$. OLS reads that variation as evidence that $$x$$ has a weak effect, which pulls the slope towards zero.

## The idea of the fix

Write the endogenous regressor $$x$$ as the part explained by an instrument $$z$$ plus a remainder. The remainder contains the part correlated with $$\varepsilon$$. OLS uses all of $$x$$ and so uses the contaminated part. Instrumental variables uses only the part explained by $$z$$, which is uncorrelated with $$\varepsilon$$.

# Instrumental Variables: the Exactly Identified Case

When the number of instruments equals the number of regressors ($$l = k$$), the IV estimator is the unique solution of the sample version of the moment condition $$E[z_i\varepsilon_i] = 0$$.

## What makes an instrument valid

An instrument $$z$$ for an endogenous regressor $$x$$ must satisfy two conditions.

**Relevance.** $$z$$ is correlated with $$x$$ after controlling for the exogenous regressors already in the model. In regression form, $$x_2 = \pi_0 + \pi_1x_1 + \pi_2z + v$$, and relevance means $$\pi_2 \ne 0$$. In matrix form, $$\operatorname{plim}Z'X/n = Q_{zx}$$ exists, is finite and has full rank $$k$$. The condition must hold conditionally: $$z$$ must explain variation in $$x_2$$ that $$x_1$$ does not already explain.

**Exogeneity.** $$z$$ is uncorrelated with the error: $$E[\varepsilon_i\mid z_i] = 0$$, which gives $$\operatorname{plim}Z'\varepsilon/n = 0$$. This has two parts that should be named separately.

1. $$z$$ is as good as randomly assigned, so it is independent of omitted factors such as ability.
2. The **exclusion restriction**: $$z$$ affects $$y$$ only through $$x$$, and does not belong in the structural equation itself.

The regularity assumptions are as follows.

1. The data $$(x_i, z_i, \varepsilon_i)$$ are i.i.d.
2. $$\operatorname{plim}Z'Z/n = Q_{zz}$$ is finite and positive definite.
3. &#8203;$$\operatorname{plim}Z'X/n = Q_{zx}$$ is finite with rank $$k$$ (relevance).
4. $$\operatorname{plim}Z'\varepsilon/n = 0$$ (exogeneity).

The instrument matrix $$Z$$ contains the exogenous regressors themselves, because each exogenous regressor is its own instrument. In the demand example, $$X = (1, \text{Price}, \text{Income})$$ and $$Z = (1, \text{Income}, \text{InputPrice})$$. The constant and Income instrument themselves, and InputPrice instruments Price. Relevance of InputPrice holds because it shifts supply and therefore moves price. Exogeneity holds only if input prices affect demand through price alone and are not correlated with demand shocks.

## Deriving the estimator by the method of moments

The exogeneity assumption says $$E[z_i(y_i - x_i'\beta)] = 0$$. Replace the population expectation by the sample average and solve for $$b$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\dfrac1n\sum_iz_i(y_i - x_i'b) = 0$$ | Sample analogue of the moment condition. |
| $$Z'y - Z'Xb = 0$$ | $$\sum_iz_iy_i = Z'y$$ and $$\sum_iz_ix_i' = Z'X$$. |
| $$b_{IV} = (Z'X)^{-1}Z'y$$ | $$Z'X$$ is $$k\times k$$ with rank $$k$$, so it is invertible. |

The same formula follows from the population side. Since $$\operatorname{plim}Z'\varepsilon/n = 0$$,

$$
\operatorname{plim}\frac{Z'y}{n} = \Big[\operatorname{plim}\frac{Z'X}{n}\Big]\beta + \operatorname{plim}\frac{Z'\varepsilon}{n} = \Big[\operatorname{plim}\frac{Z'X}{n}\Big]\beta,
$$

and because the square matrix $$\operatorname{plim}Z'X/n$$ has rank $$k$$, $$\beta = [\operatorname{plim}Z'X/n]^{-1}\operatorname{plim}Z'y/n$$. Replacing the limits with sample quantities gives $$b_{IV}$$.

## Consistency

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b_{IV} = (Z'X)^{-1}Z'(X\beta + \varepsilon)$$ | Substitute the model. |
| $$= \beta + (Z'X)^{-1}Z'\varepsilon = \beta + \Big(\dfrac{Z'X}{n}\Big)^{-1}\dfrac{Z'\varepsilon}{n}$$ | $$(Z'X)^{-1}Z'X = I$$; divide numerator and denominator by $$n$$. |
| $$\Big(\dfrac{Z'X}{n}\Big)^{-1}\xrightarrow{p}Q_{zx}^{-1}$$ and $$\dfrac{Z'\varepsilon}{n}\xrightarrow{p}0$$ | Weak law of large numbers, Slutsky, relevance and exogeneity. |
| $$\operatorname{plim}\,b_{IV} = \beta + Q_{zx}^{-1}\cdot 0 = \beta$$ | Combine. |

The estimator is consistent even though OLS is not. It is biased in finite samples, however, because $$E[(Z'X)^{-1}Z'\varepsilon]$$ cannot be simplified when $$X$$ is random and endogenous.

> **Intuition.** IV replaces the condition "$$x$$ is uncorrelated with the error", which fails, by "$$z$$ is uncorrelated with the error", which holds, and uses the correlation between $$z$$ and $$x$$ to pass the information across.

## Asymptotic distribution

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\sqrt n(b_{IV} - \beta) = \Big(\dfrac{Z'X}{n}\Big)^{-1}\dfrac1{\sqrt n}Z'\varepsilon$$ | Multiply the expression of Section 3.3 by $$\sqrt n$$. |
| $$\Big(\dfrac{Z'X}{n}\Big)^{-1}\xrightarrow{p}Q_{zx}^{-1}$$ | Weak law and Slutsky. |
| $$\operatorname{Var}(z_i\varepsilon_i) = E[\varepsilon_i^2z_iz_i'] = \sigma^2E[z_iz_i']$$ | Homoskedasticity: $$E[\varepsilon_i^2\mid z_i] = \sigma^2$$. |
| $$\dfrac1{\sqrt n}Z'\varepsilon\xrightarrow{d}N(0, \sigma^2Q_{zz})$$ | Central limit theorem. |
| $$\sqrt n(b_{IV} - \beta)\xrightarrow{d}N\big(0,\,\sigma^2Q_{zx}^{-1}Q_{zz}Q_{xz}^{-1}\big)$$ | Linear-map rule, with $$Q_{xz} = Q_{zx}'$$ and $$(Q_{zx}^{-1})' = Q_{xz}^{-1}$$. |

So $$b_{IV}$$ is approximately $$N\big(\beta, \tfrac{\sigma^2}n Q_{zx}^{-1}Q_{zz}Q_{xz}^{-1}\big)$$. Under heteroskedasticity replace $$\sigma^2Q_{zz}$$ by $$\Omega = E[\varepsilon_i^2z_iz_i']$$.

## Estimating the variance

The estimator of $$\sigma^2$$ uses the IV residuals computed with the original $$X$$:

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$e = y - Xb_{IV} = \varepsilon - X(b_{IV} - \beta)$$ | Substitute the model. |
| $$\hat\sigma^2 = \dfrac{e'e}{n}$$ | Definition. |
| $$= \dfrac{\varepsilon'\varepsilon}{n} - 2(b_{IV} - \beta)'\dfrac{X'\varepsilon}{n} + (b_{IV} - \beta)'\dfrac{X'X}{n}(b_{IV} - \beta)$$ | Expand the square. |
| $$\dfrac{\varepsilon'\varepsilon}{n}\xrightarrow{p}\sigma^2$$ | Weak law of large numbers. |
| The second and third terms $$\xrightarrow{p}0$$ | $$b_{IV} - \beta\xrightarrow{p}0$$ while $$X'\varepsilon/n\xrightarrow{p}\gamma$$ (finite) and $$X'X/n\xrightarrow{p}Q_{xx}$$. |
| $$\hat\sigma^2\xrightarrow{p}\sigma^2$$ | Combine. |

Dividing by $$n - k$$ instead of $$n$$ changes nothing asymptotically. The estimated asymptotic variance is

$$
\widehat{\operatorname{Asy.Var}}(b_{IV}) = \frac{\hat\sigma^2}{n}\Big(\frac{Z'X}{n}\Big)^{-1}\Big(\frac{Z'Z}{n}\Big)\Big(\frac{X'Z}{n}\Big)^{-1} = \hat\sigma^2(Z'X)^{-1}(Z'Z)(X'Z)^{-1}.
$$

Inference uses the Wald statistic $$(b_j - \beta_{j0})/\mathrm{se}(b_j)$$, approximately $$N(0,1)$$ in large samples.

## Efficiency: why IV is a price paid

If $$X$$ is actually exogenous, OLS is consistent and more precise. For one demeaned regressor $$x$$ and one instrument $$z$$, let $$\rho$$ be the correlation between $$x$$ and $$z$$, and $$\sigma_x^2$$, $$\sigma_z^2$$ their variances.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{Avar}(b_{IV}) = \dfrac{\sigma^2}{n}\dfrac{\sigma_z^2}{\operatorname{Cov}(z,x)^2}$$ | Section 3.4 with scalars: $$Q_{zx}^{-1}Q_{zz}Q_{xz}^{-1} = \sigma_z^2/\operatorname{Cov}(z,x)^2$$. |
| $$\operatorname{Cov}(z,x)^2 = \rho^2\sigma_z^2\sigma_x^2$$ | Definition of the correlation coefficient. |
| $$\operatorname{Avar}(b_{IV}) = \dfrac{\sigma^2}{n\sigma_x^2\rho^2}$$ | Substitute. |
| $$\operatorname{Avar}(b_{OLS}) = \dfrac{\sigma^2}{n\sigma_x^2}$$ | Lecture Note 2, Section 3.2 with $$Q = \sigma_x^2$$. |

The IV variance is the OLS variance divided by $$\rho^2$$, which is at least as large because $$\rho^2 \le 1$$. IV trades efficiency for robustness. When the instrument is only weakly correlated with $$x$$ ($$\rho$$ near zero), three problems arise: the variance explodes, the finite-sample bias becomes large (towards OLS), and the normal approximation gives misleading confidence intervals.

> **Remark.** The more strongly an instrument predicts $$x$$, the more precise IV is, but the more one should ask whether the instrument is itself related to omitted shocks. Instrument choice needs an argument, not only a statistic.

## Binary instrument: the Wald estimator

With one endogenous regressor $$x$$, an intercept and a binary instrument $$z$$ (for example 1 if randomly given a scholarship), the IV formula reduces to a ratio of differences in group means. Let $$n_1$$ and $$n_0$$ be the numbers of observations with $$z = 1$$ and $$z = 0$$, so $$n = n_1 + n_0$$, and let $$\bar y_1$$, $$\bar y_0$$ be the group means of $$y$$. Then $$\bar z = n_1/n$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\sum_i(z_i - \bar z)y_i = \sum_iz_iy_i - \bar z\sum_iy_i$$ | Centring identity. |
| $$= n_1\bar y_1 - \dfrac{n_1}{n}(n_1\bar y_1 + n_0\bar y_0)$$ | Only observations with $$z_i = 1$$ contribute to $$\sum z_iy_i$$; $$\sum_iy_i = n_1\bar y_1 + n_0\bar y_0$$. |
| $$= n_1\Big(1 - \dfrac{n_1}{n}\Big)\bar y_1 - \dfrac{n_1n_0}{n}\bar y_0$$ | Collect the $$\bar y_1$$ terms. |
| $$= \dfrac{n_1n_0}{n}(\bar y_1 - \bar y_0)$$ | $$1 - n_1/n = n_0/n$$. |

The same algebra holds for $$x$$. Dividing the two:

$$
b_{IV} = \frac{\operatorname{Cov}(z,y)}{\operatorname{Cov}(z,x)} = \frac{\bar y_1 - \bar y_0}{\bar x_1 - \bar x_0} = \frac{\text{effect of }z\text{ on }y\ (\text{reduced form})}{\text{effect of }z\text{ on }x\ (\text{first stage})}.
$$

The numerator is the effect of being offered the treatment on the outcome. The denominator is the share of people whose treatment status the offer actually changed. The ratio rescales the first into the effect of the treatment itself. With random assignment the estimate is the average effect for the people whose treatment status responds to the instrument (the compliers).

*Numerical check.* If scholarship winners earn on average 0.30 log points more than non-winners, and winners are 0.60 more likely to attend, the IV estimate is $$0.30/0.60 = 0.50$$.

# Two-Stage Least Squares: the Overidentified Case

When there are more instruments than regressors ($$l > k$$), $$Z'X$$ is $$l\times k$$ and cannot be inverted, so $$b = (Z'X)^{-1}Z'y$$ fails. Two-stage least squares (2SLS) compresses the $$l$$ instruments into $$k$$ linear combinations, using the fitted value of $$X$$ from a regression on $$Z$$.

## Why the fitted values $$\hat X$$

Every column of $$Z$$ is asymptotically uncorrelated with $$\varepsilon$$, so any linear combination of the columns of $$Z$$ is also a valid instrument. We need $$k$$ combinations, one per regressor. The choice is

$$
\hat X = P_ZX = Z(Z'Z)^{-1}Z'X.
$$

This is the matrix of fitted values from regressing each column of $$X$$ on $$Z$$, the projection of $$X$$ onto the column space of $$Z$$. Two reasons support the choice. It gives a simple two-step algorithm. And among all choices of $$k$$ linear combinations of $$Z$$, $$\hat X$$ gives the smallest asymptotic variance under homoskedasticity, which follows from the efficiency theorem of Lecture Note 5, because with homoskedastic errors the optimal weighting matrix is proportional to $$(Z'Z)^{-1}$$.

## Deriving the estimator

Use $$\hat X$$ as the instrument matrix in the exactly identified formula $$(\hat X'X)^{-1}\hat X'y$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b_{2SLS} = (\hat X'X)^{-1}\hat X'y$$ | Exactly identified formula with instruments $$\hat X$$. |
| $$= \big[X'Z(Z'Z)^{-1}Z'X\big]^{-1}X'Z(Z'Z)^{-1}Z'y$$ | Substitute $$\hat X = Z(Z'Z)^{-1}Z'X$$ and $$\hat X' = X'Z(Z'Z)^{-1}Z'$$. |
| $$= (X'P_ZX)^{-1}X'P_Zy$$ | Definition of $$P_Z$$. |
| $$X'P_ZX = X'P_ZP_ZX = \hat X'\hat X$$ and $$X'P_Zy = \hat X'y$$ | $$P_Z$$ is symmetric and idempotent. |
| $$b_{2SLS} = (\hat X'\hat X)^{-1}\hat X'y$$ | Substitute. |

The last line is the OLS regression of $$y$$ on $$\hat X$$. This gives the two-stage algorithm that names the estimator.

1. **First stage.** Regress each column of $$X$$ on $$Z$$ and save the fitted values $$\hat X$$. Exogenous columns of $$X$$ reproduce themselves because they are in $$Z$$.
2. **Second stage.** Regress $$y$$ on $$\hat X$$ by OLS. The coefficient vector equals the 2SLS estimator.

## Consistency and asymptotic distribution

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b_{2SLS} - \beta = (X'P_ZX)^{-1}X'P_Z\varepsilon$$ | Substitute $$y = X\beta + \varepsilon$$. |
| $$= \Big[\tfrac{X'Z}{n}\big(\tfrac{Z'Z}{n}\big)^{-1}\tfrac{Z'X}{n}\Big]^{-1}\tfrac{X'Z}{n}\big(\tfrac{Z'Z}{n}\big)^{-1}\tfrac{Z'\varepsilon}{n}$$ | Divide each sum by $$n$$; the factors cancel. |
| The sample moments converge to $$Q_{xz}$$, $$Q_{zz}$$, $$Q_{zx}$$ and $$Z'\varepsilon/n\xrightarrow{p}0$$ | Weak law and exogeneity. |
| $$G = \big[Q_{xz}Q_{zz}^{-1}Q_{zx}\big]^{-1}Q_{xz}Q_{zz}^{-1}$$ | Limit of the matrix multiplying $$Z'\varepsilon/n$$. |
| $$\operatorname{plim}\,b_{2SLS} = \beta + G\cdot 0 = \beta$$ | Slutsky. |

For the distribution, multiply by $$\sqrt n$$. Then $$\sqrt n(b_{2SLS} - \beta) = G_n\,Z'\varepsilon/\sqrt n$$ with $$G_n\xrightarrow{p}G$$, so under homoskedasticity

$$
\sqrt n(b_{2SLS} - \beta)\xrightarrow{d}N\big(0,\,G(\sigma^2Q_{zz})G'\big) = N\big(0,\,\sigma^2[Q_{xz}Q_{zz}^{-1}Q_{zx}]^{-1}\big).
$$

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$GQ_{zz}G' = [Q_{xz}Q_{zz}^{-1}Q_{zx}]^{-1}Q_{xz}Q_{zz}^{-1}\,Q_{zz}\,Q_{zz}^{-1}Q_{zx}[Q_{xz}Q_{zz}^{-1}Q_{zx}]^{-1}$$ | Substitute $$G$$ and $$G' = Q_{zz}^{-1}Q_{zx}[Q_{xz}Q_{zz}^{-1}Q_{zx}]^{-1}$$ (all factors symmetric). |
| $$= [Q_{xz}Q_{zz}^{-1}Q_{zx}]^{-1}\,\big(Q_{xz}Q_{zz}^{-1}Q_{zx}\big)\,[Q_{xz}Q_{zz}^{-1}Q_{zx}]^{-1}$$ | $$Q_{zz}^{-1}Q_{zz}Q_{zz}^{-1} = Q_{zz}^{-1}$$. |
| $$= [Q_{xz}Q_{zz}^{-1}Q_{zx}]^{-1}$$ | $$A^{-1}AA^{-1} = A^{-1}$$. |

In practice

$$
\widehat{\operatorname{Var}}(b_{2SLS}) = \hat\sigma^2\big[X'Z(Z'Z)^{-1}Z'X\big]^{-1} = \hat\sigma^2(X'P_ZX)^{-1}, \qquad \hat\sigma^2 = \frac1n\sum_i\big(y_i - x_i'b_{2SLS}\big)^2.
$$

> **Remark.** Compute $$\hat\sigma^2$$ from the residuals $$y - Xb$$ that use the original $$X$$. Do not take the residual variance from the second-stage regression of $$y$$ on $$\hat X$$. Those residuals are $$y - \hat Xb = (y - Xb) + (X - \hat X)b$$, which adds the first-stage residuals times $$b$$ to the true error, and their variance does not converge to $$\sigma^2$$. Standard errors printed by a manual second-stage regression are therefore wrong.

## Exactly identified case: 2SLS collapses to IV

If $$l = k$$, then $$Z'X$$ is square and invertible, so the inverse of the product splits.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b_{2SLS} = \big[X'Z(Z'Z)^{-1}Z'X\big]^{-1}X'Z(Z'Z)^{-1}Z'y$$ | Section 4.2. |
| $$= (Z'X)^{-1}(Z'Z)(X'Z)^{-1}\,X'Z(Z'Z)^{-1}Z'y$$ | $$(ABC)^{-1} = C^{-1}B^{-1}A^{-1}$$ for square invertible $$X'Z$$, $$(Z'Z)^{-1}$$, $$Z'X$$. |
| $$= (Z'X)^{-1}Z'y = b_{IV}$$ | $$(X'Z)^{-1}X'Z = I$$ and $$(Z'Z)(Z'Z)^{-1} = I$$. |

## Why overidentification is useful

Using all valid instruments is asymptotically better than discarding some, because more information lowers the asymptotic variance. Overidentification also allows a test of whether the instruments are jointly valid (the $$J$$-test of Lecture Note 5). The cost is that every added instrument must itself satisfy exogeneity, and instruments only weakly correlated with $$X$$ inflate the variance and cause finite-sample bias. In the supply-and-demand example, $$Z = (1, \text{Income}, \text{InputPrice}, \text{Rainfall})$$ is better than choosing one supply shifter, provided both input price and rainfall affect demand only through price.

## OLS versus 2SLS when $$X$$ is exogenous

If $$X$$ is exogenous, both OLS and 2SLS are consistent, but OLS has the smaller variance. Under $$\operatorname{Var}(\varepsilon\mid X,Z) = \sigma^2I$$:

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{Var}(b\mid X) = \sigma^2(X'X)^{-1}$$ | Lecture Note 1, Section 3.2. |
| $$\operatorname{Var}(b_{2SLS}\mid X,Z) = (X'P_ZX)^{-1}X'P_Z(\sigma^2I)P_ZX(X'P_ZX)^{-1} = \sigma^2(X'P_ZX)^{-1}$$ | $$P_ZP_Z = P_Z$$. |
| $$X'X - X'P_ZX = X'M_ZX = (M_ZX)'(M_ZX) \succeq 0$$ | $$M_Z = I - P_Z$$ is symmetric and idempotent. |
| $$(X'P_ZX)^{-1} \succeq (X'X)^{-1}$$ | Inverse-ordering rule of Section 1. |
| $$\operatorname{Var}(b_{2SLS}\mid X,Z) \succeq \operatorname{Var}(b\mid X)$$ | Multiply the last line by $$\sigma^2$$. |

Equality holds only if $$M_ZX = 0$$, that is, $$X$$ lies in the column space of $$Z$$. The result is derived again as Question 5.5.

> **Intuition.** $$\hat X = P_ZX$$ keeps only the part of $$X$$ that $$Z$$ can explain, which is smaller than all of $$X$$. Less variation in the regressor means a noisier estimate. When the regressor is already exogenous, nothing is gained from throwing the extra variation away.

## Does the answer change if the data are heteroskedastic?

The consistency results of Sections 3.3 and 4.3 do not use homoskedasticity, so they are unchanged. What changes is the asymptotic variance. The central limit theorem gives $$Z'\varepsilon/\sqrt n\xrightarrow{d}N(0,\Omega)$$ with $$\Omega = E[\varepsilon_i^2z_iz_i']$$, and the variance of $$b_{IV}$$ becomes $$Q_{zx}^{-1}\Omega Q_{xz}^{-1}$$. For 2SLS it becomes $$G\Omega G'$$, which no longer simplifies to $$[Q_{xz}Q_{zz}^{-1}Q_{zx}]^{-1}$$. A consistent estimator replaces $$\Omega$$ by $$\frac1n\sum_i\hat\varepsilon_i^2z_iz_i'$$. 2SLS is then no longer the efficient estimator that uses these instruments; efficiency requires the generalised method of moments (Lecture Note 5).

# Past-Year Questions

## Mid-semester 2022, Question 1: smearing, and OLS versus 2SLS

> **Question.** (1) If the $$k$$-th regressor is endogenous, show that the other $$k-1$$ OLS coefficients are also inconsistent. (2) Let $$b$$ be the OLS estimator and $$\tilde\beta = (W'X)^{-1}W'Y$$ with $$W = Z(Z'Z)^{-1}Z'X$$, where $$Z$$ is $$n\times l$$ with $$l\ge k$$. Assume (a) $$E[\varepsilon\mid X,Z] = 0$$, (b) $$\operatorname{Var}(\varepsilon\mid X,Z) = \sigma^2I$$, (c) $$X$$ has rank $$k$$, $$Z$$ has rank $$l$$ and $$X'Z$$ has rank $$k$$. Discuss the consistency and variances of both estimators and say which to prefer.

**Solution.**

*Part 1.* Assume $$\operatorname{plim}X'X/n = Q$$ is finite and positive definite. Endogeneity of $$x_k$$ means $$\operatorname{plim}X'\varepsilon/n\ne0$$. The first $$k-1$$ regressors are exogenous, so only the last element is non-zero: $$\operatorname{plim}X'\varepsilon/n = (0,\dots,0,c)'$$ with $$c = \operatorname{plim}x_k'\varepsilon/n\ne0$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b = \beta + (X'X/n)^{-1}(X'\varepsilon/n)$$ | Section 2.2. |
| $$\operatorname{plim}\,b = \beta + Q^{-1}(0,\dots,0,c)'$$ | Slutsky. |
| $$= \beta + c\cdot(\text{last column of }Q^{-1})$$ | Multiplying $$Q^{-1}$$ by a vector with a single non-zero last entry picks the last column. |

So the asymptotic bias of $$b_j$$ is $$c[Q^{-1}]_{jk}$$, not zero unless the $$(j,k)$$ element of $$Q^{-1}$$ is zero. The two-regressor case in Section 2.3 shows the bias on $$b_1$$ is $$-cq_{12}/\det Q$$, zero only when $$q_{12} = 0$$. Regressors are generally correlated, so the error of the endogenous variable spreads onto every coefficient.

*Part 2: simplify the second estimator.* Let $$P_Z = Z(Z'Z)^{-1}Z'$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$W = P_ZX$$ | Definition. |
| $$W'X = X'P_ZX$$ and $$W'Y = X'P_ZY$$ | $$P_Z$$ is symmetric. |
| $$\tilde\beta = (X'P_ZX)^{-1}X'P_ZY$$ | This is the 2SLS estimator (Section 4.2). |
| $$\tilde\beta = \beta + (X'P_ZX)^{-1}X'P_Z\varepsilon$$ | Substitute $$Y = X\beta + \varepsilon$$. |

*Consistency of OLS.* Assumption (a) implies $$\operatorname{plim}X'\varepsilon/n = 0$$ (Lecture Note 2, Section 3.1), so $$\operatorname{plim}\,b = \beta$$.

*Consistency of $$\tilde\beta$$.*

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\tilde\beta - \beta = \Big(\dfrac{X'P_ZX}{n}\Big)^{-1}\dfrac{X'P_Z\varepsilon}{n}$$ | Divide by $$n$$. |
| $$\dfrac{X'P_Z\varepsilon}{n} = \dfrac{X'Z}{n}\Big(\dfrac{Z'Z}{n}\Big)^{-1}\dfrac{Z'\varepsilon}{n}$$ | Expand $$P_Z$$. |
| $$E[Z'\varepsilon/n\mid Z] = Z'E[\varepsilon\mid Z]/n = 0$$ | Assumption (a). |
| $$\operatorname{Var}[Z'\varepsilon/n\mid Z] = (\sigma^2/n)(Z'Z/n)$$, with expectation tending to 0 | Assumption (b), and $$E[Z'Z/n]$$ is finite. |
| $$\operatorname{plim}Z'\varepsilon/n = 0$$ | Mean zero and variance tending to zero imply mean-square convergence. |
| $$X'Z/n\to Q_{xz}$$, $$Z'Z/n\to Q_{zz}$$, so $$X'P_ZX/n\to Q_{xz}Q_{zz}^{-1}Q_{zx}$$, positive definite | Weak law; rank assumption (c). |
| $$\operatorname{plim}\,\tilde\beta = \beta + (Q_{xz}Q_{zz}^{-1}Q_{zx})^{-1}Q_{xz}Q_{zz}^{-1}\cdot0 = \beta$$ | Slutsky. |

**Both estimators are consistent.**

*Variances.* $$\operatorname{Var}(b\mid X,Z) = \sigma^2(X'X)^{-1}$$ (Lecture Note 1, Section 3.2), and

$$
\operatorname{Var}(\tilde\beta\mid X,Z) = (X'P_ZX)^{-1}X'P_Z\,\sigma^2I\,P_ZX(X'P_ZX)^{-1} = \sigma^2(X'P_ZX)^{-1}X'P_ZP_ZX(X'P_ZX)^{-1} = \sigma^2(X'P_ZX)^{-1}.
$$

*Efficiency.* For any vector $$v$$, $$v'X'P_ZXv = (P_ZXv)'(P_ZXv)$$ is the squared length of the projection of $$Xv$$, which cannot exceed the squared length of $$Xv$$ itself, so $$v'X'P_ZXv \le v'X'Xv$$. Hence $$X'X - X'P_ZX\succeq0$$, and by the inverse-ordering rule $$(X'P_ZX)^{-1}\succeq(X'X)^{-1}$$. Therefore $$\operatorname{Var}(\tilde\beta\mid X,Z)\succeq\operatorname{Var}(b\mid X,Z)$$.

**Which to prefer: OLS.** Under assumption (a) $$X$$ is exogenous, so OLS is consistent and efficient (it is the best linear unbiased estimator by the Gauss-Markov theorem), and 2SLS adds variance without removing any bias. Instruments help only when $$X$$ is endogenous (Part 1).

> **Intuition.** Endogeneity is a problem of which variation in $$x$$ is used. When the regressor is already clean, using all its variation (OLS) beats using only part of it (2SLS). When the regressor is contaminated, the variance cost of IV is the price of removing the bias.

## Mid-semester 2024, Question 1: an estimator built from $$Z$$

> **Question.** The model is $$y = X\beta + \varepsilon$$. The matrix $$Z$$ is $$n\times k$$ with $$E[\varepsilon\mid X,Z] = 0$$, $$\operatorname{rank}(Z'X) = k$$ and $$\operatorname{Var}(\varepsilon\mid X,Z) = \sigma^2I$$. The estimator is $$\tilde\beta = (Z'X)^{-1}Z'y$$. (i) Is it unbiased? (ii) Is it consistent? (iii) Find its variance. (iv) Compare it with OLS.

**Solution.** This is the exactly identified IV estimator of Section 3.2.

*(i) Unbiasedness.*

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\tilde\beta = (Z'X)^{-1}Z'(X\beta + \varepsilon) = \beta + (Z'X)^{-1}Z'\varepsilon$$ | Substitute the model. |
| $$E[\tilde\beta\mid X,Z] = \beta + (Z'X)^{-1}Z'E[\varepsilon\mid X,Z] = \beta$$ | $$(Z'X)^{-1}Z'$$ is a function of $$X$$ and $$Z$$; $$E[\varepsilon\mid X,Z] = 0$$. |
| $$E[\tilde\beta] = E_{X,Z}\big[E[\tilde\beta\mid X,Z]\big] = \beta$$ | Law of iterated expectations. |

*(ii) Consistency.* Assume $$\operatorname{plim}Z'X/n = Q_{zx}$$ is invertible.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{plim}\tilde\beta = \beta + [\operatorname{plim}Z'X/n]^{-1}\operatorname{plim}Z'\varepsilon/n = \beta + Q_{zx}^{-1}\operatorname{plim}\bar w$$ | Slutsky; $$\bar w = \frac1n\sum_iz_i\varepsilon_i$$. |
| $$E[w_i] = E_z\big[z_iE[\varepsilon_i\mid z_i]\big] = 0$$ | Weak exogeneity. |
| $$\operatorname{Var}[\bar w\mid Z] = \dfrac1{n^2}Z'E[\varepsilon\varepsilon'\mid Z]Z = \dfrac{\sigma^2}n\cdot\dfrac{Z'Z}n$$ | Homoskedastic, uncorrelated errors. |
| $$\operatorname{Var}[\bar w] = \dfrac{\sigma^2}nE\Big[\dfrac{Z'Z}n\Big]\to0$$ | $$E[Z'Z/n]$$ is finite. |
| $$\operatorname{plim}\bar w = 0$$ and $$\operatorname{plim}\tilde\beta = \beta$$ | Zero mean and vanishing variance give mean-square convergence. |

*(iii) Variance.*

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\tilde\beta - \beta = (Z'X)^{-1}Z'\varepsilon$$ | Part (i). |
| $$\operatorname{Var}(\tilde\beta\mid X,Z) = (Z'X)^{-1}Z'E[\varepsilon\varepsilon'\mid X,Z]Z(X'Z)^{-1}$$ | $$[(Z'X)^{-1}Z']' = Z(X'Z)^{-1}$$. |
| $$= \sigma^2(Z'X)^{-1}Z'Z(X'Z)^{-1}$$ | Homoskedasticity. |

The unconditional variance is $$\sigma^2E[(Z'X)^{-1}Z'Z(X'Z)^{-1}]$$, because $$E[\tilde\beta\mid X,Z] = \beta$$ is constant.

*(iv) Comparison with OLS.* Write $$b = Cy$$ with $$C = (X'X)^{-1}X'$$ and $$\tilde\beta = Ay$$ with $$A = (Z'X)^{-1}Z'$$. Both are unbiased for every $$\beta$$, so $$CX = I$$ and $$AX = I$$. Let $$D = A - C$$, so $$DX = AX - CX = 0$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{Var}(\tilde\beta\mid X,Z) - \operatorname{Var}(b\mid X,Z) = \sigma^2(AA' - CC')$$ | Both have the form $$\sigma^2(\text{matrix})(\text{matrix})'$$. |
| $$= \sigma^2\big[(C+D)(C+D)' - CC'\big] = \sigma^2[CD' + DC' + DD']$$ | Substitute $$A = C + D$$ and expand. |
| $$CD' = (X'X)^{-1}X'D' = (X'X)^{-1}(DX)' = 0$$ and $$DC' = 0$$ | $$DX = 0$$. |
| $$= \sigma^2DD'\succeq0$$ | $$q'DD'q = (D'q)'(D'q)\ge0$$. |

So $$\operatorname{Var}(\tilde\beta\mid X,Z)\succeq\operatorname{Var}(b\mid X,Z)$$, with equality only if $$D = 0$$, that is, $$Z = X$$. When $$X$$ is exogenous, OLS is more efficient than any estimator of this form. IV is used only when OLS is inconsistent, and the price is a larger variance.

> **Intuition.** The argument is the Gauss-Markov proof applied to a competing linear unbiased estimator: any such estimator equals OLS plus a term orthogonal to $$X$$, and the extra term adds only noise.

## Final examination 2021, Question 1: personal computer ownership and grades

> **Question.** The model is $$\mathrm{GPA}_i = \alpha + \beta\,\mathrm{PC}_i + U_i$$, where $$\mathrm{PC}_i = 1$$ if student $$i$$ owns a personal computer. (a) Why may $$\mathrm{PC}_i$$ be correlated with $$U_i$$? (b) Is parental income a valid instrument? (c) Can randomly assigned grants for computers be used as an instrument, and how?

**Solution.**

*(a) Sources of correlation.*

1. **Omitted ability and motivation.** More able or motivated students may be more likely to buy a computer and also score higher for reasons unrelated to the computer. These sit in $$U_i$$.
2. **Omitted family background.** Wealth, parental education and earlier schooling raise both the chance of owning a PC and GPA.
3. **Field of study.** Programmes that need computers (engineering, statistics) have students who own PCs and who may be graded on a different scale.
4. **Reverse causality.** Struggling students might buy a PC to catch up, or high performers might be given one as a reward, so GPA affects $$\mathrm{PC}_i$$.
5. **Measurement error.** Owning a PC does not measure how much it is used for study.

In each case $$\operatorname{Cov}(PC, U)\ne0$$, and (Section 2.4) $$\operatorname{plim}\hat\beta_{OLS} = \beta + \operatorname{Cov}(PC,U)/\operatorname{Var}(PC)$$. If ability, wealth and motivation are positively correlated with both PC ownership and GPA, OLS overstates the effect of a computer.

*(b) Parental income.*

Relevance. Parental income is likely to be positively related to $$\mathrm{PC}_i$$, since richer families can afford a computer more easily. This is checked by regressing $$\mathrm{PC}_i$$ on income and examining the coefficient and the $$F$$-statistic.

Exogeneity fails. Parental income affects GPA directly through other channels: better schools and tutoring, books, a quiet place to study, not working during term, and correlated parental education. These are in $$U_i$$, so $$\operatorname{Cov}(\text{income}, U)\ne0$$. The IV estimator then satisfies

$$
\operatorname{plim}\hat\beta_{IV} = \beta + \frac{\operatorname{Cov}(\text{income},U)}{\operatorname{Cov}(\text{income},PC)},
$$

which follows from Section 3.3 in the scalar case. If income is only moderately correlated with PC but strongly correlated with $$U$$, this bias can exceed the OLS bias. A better use of parental income is as a control: adding it removes the part of the omitted-variable bias that runs through it.

*(c) Randomly assigned grants.* Define $$Z_i = 1$$ if student $$i$$ was randomly given a grant to buy a computer.

- **Relevance.** A grant lowers the cost of a computer, so it raises the probability of owning one. Check with the first stage $$\mathrm{PC}_i = \pi_0 + \pi_1Z_i + v_i$$ and test $$\pi_1\ne0$$.
- **Exogeneity.** Grants were assigned at random, so $$Z_i$$ is independent of ability, family background and everything else in $$U_i$$: $$\operatorname{Cov}(Z,U) = 0$$.
- **Exclusion restriction.** The grant must affect GPA only through computer ownership. This holds if it could be spent only on a computer and carries no other benefit, signal or cash.

Because $$Z_i$$ is binary and there is one endogenous regressor, the IV estimator is the Wald estimator of Section 3.7:

$$
\hat\beta_{IV} = \frac{\overline{GPA}_{Z=1} - \overline{GPA}_{Z=0}}{\overline{PC}_{Z=1} - \overline{PC}_{Z=0}}.
$$

Equivalently, run 2SLS: first stage $$\mathrm{PC}_i$$ on $$Z_i$$, second stage $$\mathrm{GPA}_i$$ on the fitted $$\widehat{\mathrm{PC}}_i$$. The numerator is the effect of being offered a grant on GPA, and the denominator is the share of students whose ownership changed because of the grant. Dividing rescales the effect of the offer into the effect of owning a computer. This is the average effect for students whose ownership responds to the grant. A plain comparison of grant and non-grant students would understate $$\beta$$, because some winners might have bought a PC anyway and some non-winners also bought one.

> **Intuition.** A random grant moves ownership for reasons unrelated to ability. The effect of the grant on GPA, scaled by how much the grant moved ownership, isolates the effect of the computer itself.

## Final examination 2021, Question 2: lagged dependent variable with AR(1) errors

> **Question.** The model is $$Y_t = \alpha Y_{t-1} + \varepsilon_t$$ with $$\varepsilon_t = \rho\varepsilon_{t-1} + u_t$$, where $$u_t$$ is white noise with variance $$\sigma_u^2$$, $$\vert \rho\vert  < 1$$ and $$\vert \alpha\vert  < 1$$. Show that the estimate of $$\rho$$ obtained from the OLS residuals does not converge to $$\rho$$.

**Solution.** The index $$t$$ labels the period. Let $$s = \operatorname{Var}(\varepsilon_t) = \sigma_u^2/(1 - \rho^2)$$. Then $$\operatorname{Cov}(\varepsilon_t, \varepsilon_{t-h}) = \rho^hs$$ for $$h\ge0$$. Because $$\vert \alpha\vert  < 1$$, $$Y_{t-1} = \sum_{j\ge0}\alpha^j\varepsilon_{t-1-j}$$.

**Step 1: the covariance $$c = \operatorname{Cov}(Y_{t-1},\varepsilon_t)$$.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$c = \sum_{j\ge0}\alpha^j\operatorname{Cov}(\varepsilon_{t-1-j},\varepsilon_t)$$ | Expand $$Y_{t-1}$$. |
| $$= \sum_{j\ge0}\alpha^j\rho^{j+1}s$$ | The lag between $$\varepsilon_{t-1-j}$$ and $$\varepsilon_t$$ is $$j+1$$. |
| $$= \dfrac{\rho s}{1 - \alpha\rho}$$ | Geometric series with ratio $$\alpha\rho$$. |

So $$c\ne0$$ if $$\rho\ne0$$: $$Y_{t-1}$$ is correlated with $$\varepsilon_t$$ because both contain $$\varepsilon_{t-1}$$.

**Step 2: the variance $$\gamma_0 = \operatorname{Var}(Y_t)$$.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\gamma_0 = \alpha^2\gamma_0 + s + 2\alpha c$$ | $$Y_t = \alpha Y_{t-1} + \varepsilon_t$$ and stationarity. |
| $$\gamma_0 = \dfrac{s + 2\alpha c}{1 - \alpha^2}$$ | Solve. |
| $$= \dfrac{s}{1-\alpha^2}\cdot\dfrac{(1 - \alpha\rho) + 2\alpha\rho}{1 - \alpha\rho}$$ | Substitute $$c$$ and write $$s = s(1-\alpha\rho)/(1-\alpha\rho)$$. |
| $$= \dfrac{s(1 + \alpha\rho)}{(1 - \alpha^2)(1 - \alpha\rho)}$$ | Simplify. |

**Step 3: inconsistency of OLS.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\hat\alpha = \alpha + \dfrac{\sum_tY_{t-1}\varepsilon_t}{\sum_tY_{t-1}^2}$$ | OLS of $$Y_t$$ on $$Y_{t-1}$$. |
| $$\hat\alpha - \alpha\xrightarrow{p}\delta = \dfrac{c}{\gamma_0}$$ | Weak law of large numbers. |
| $$\delta = \dfrac{\rho s}{1-\alpha\rho}\cdot\dfrac{(1-\alpha^2)(1-\alpha\rho)}{s(1+\alpha\rho)} = \dfrac{\rho(1-\alpha^2)}{1 + \alpha\rho}$$ | Substitute $$c$$ and $$\gamma_0$$. |

So $$\hat\alpha$$ is inconsistent unless $$\rho = 0$$.

**Step 4: the residuals do not estimate $$\varepsilon_t$$.** The residual is $$e_t = Y_t - \hat\alpha Y_{t-1} = \varepsilon_t - (\hat\alpha - \alpha)Y_{t-1}$$, and for large $$n$$, $$e_t\approx\varepsilon_t - \delta Y_{t-1}$$.

**Step 5: the residual-based estimator of $$\rho$$.** Regressing $$e_t$$ on $$e_{t-1}$$ gives $$\hat\rho = \sum e_te_{t-1}/\sum e_{t-1}^2\xrightarrow{p}E[e_te_{t-1}]/E[e_t^2]$$. The needed moments are as follows.

| Moment | Value | Derivation |
|:--------------------------|:--------------------------|:----------------------------------|
| $$E[\varepsilon_t\varepsilon_{t-1}]$$ | $$\rho s$$ | Autocovariance at lag one. |
| $$E[\varepsilon_tY_{t-2}]$$ | $$\rho c$$ | $$\sum_j\alpha^j\rho^{j+2}s = \rho^2s/(1-\alpha\rho) = \rho c$$. |
| $$E[Y_{t-1}\varepsilon_{t-1}]$$ | $$s/(1-\alpha\rho)$$ | $$\sum_j\alpha^j\rho^js$$. |
| $$E[Y_{t-1}Y_{t-2}]$$ | $$\alpha\gamma_0 + c$$ | $$Y_{t-1} = \alpha Y_{t-2} + \varepsilon_{t-1}$$ and $$E[\varepsilon_{t-1}Y_{t-2}] = c$$. |

*Denominator.*

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$E[e_t^2] = s - 2\delta c + \delta^2\gamma_0$$ | Expand $$(\varepsilon_t - \delta Y_{t-1})^2$$. |
| $$= s - \delta c$$ | $$\delta\gamma_0 = c$$. |
| $$= s\cdot\dfrac{(1 - \alpha^2\rho^2) - \rho^2(1 - \alpha^2)}{1 - \alpha^2\rho^2}$$ | $$\delta c = \dfrac{\rho^2s(1-\alpha^2)}{(1+\alpha\rho)(1-\alpha\rho)}$$ and $$(1+\alpha\rho)(1-\alpha\rho) = 1-\alpha^2\rho^2$$. |
| $$= \dfrac{s(1 - \rho^2)}{1 - \alpha^2\rho^2}$$ | Simplify the numerator. |

*Numerator.*

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$E[e_te_{t-1}] = E[(\varepsilon_t - \delta Y_{t-1})(\varepsilon_{t-1} - \delta Y_{t-2})]$$ | Definition of $$e_t$$. |
| $$= \rho s - \delta\rho c - \dfrac{\delta s}{1 - \alpha\rho} + \delta^2(\alpha\gamma_0 + c)$$ | Expand and insert the four moments. |
| $$= \Big[\rho s - \dfrac{\delta s}{1-\alpha\rho}\Big] + c\,\delta\,\big(\alpha - \rho + \delta\big)$$ | $$\delta^2\alpha\gamma_0 = \alpha\delta c$$; collect the terms in $$c\delta$$. |
| First bracket $$= \dfrac{\alpha^2\rho s(1 - \rho^2)}{1 - \alpha^2\rho^2}$$ | Substitute $$\delta$$ and combine over $$(1+\alpha\rho)(1-\alpha\rho)$$. |
| $$\alpha - \rho + \delta = \dfrac{\alpha(1 - \rho^2)}{1 + \alpha\rho}$$ | Common denominator $$1 + \alpha\rho$$: $$(\alpha-\rho)(1+\alpha\rho) + \rho(1-\alpha^2) = \alpha(1-\rho^2)$$. |
| Second term $$= \dfrac{\alpha\rho^2s(1-\alpha^2)(1-\rho^2)}{(1-\alpha\rho)(1+\alpha\rho)^2}$$ | Substitute $$c$$, $$\delta$$ and the last line. |
| $$E[e_te_{t-1}] = \dfrac{s\alpha\rho(\alpha + \rho)(1 - \rho^2)}{(1-\alpha\rho)(1+\alpha\rho)^2}$$ | Add the two terms over a common denominator; the numerator in brackets reduces to $$\alpha(1+\alpha\rho) + \rho(1-\alpha^2) = \alpha + \rho$$. |

*Ratio.*

$$
\operatorname{plim}\hat\rho = \frac{E[e_te_{t-1}]}{E[e_t^2]} = \frac{\alpha\rho(\alpha+\rho)}{1 + \alpha\rho}.
$$

This equals $$\rho$$ only if $$\alpha(\alpha + \rho) = 1 + \alpha\rho$$, that is $$\alpha^2 = 1$$, which is excluded, or $$\rho = 0$$. *Numerical check.* For $$\alpha = 0.5$$ and $$\rho = 0.5$$: $$\delta = 0.3$$, $$E[e_te_{t-1}]/s = 0.16$$, $$E[e_t^2]/s = 0.8$$, so $$\operatorname{plim}\hat\rho = 0.2$$, against the formula $$0.25\times1.0/1.25 = 0.2$$. A simulation with two million observations gave 0.199 for $$\hat\rho$$ and 0.800 for $$\hat\alpha$$ (formula: $$\alpha + \delta = 0.8$$).

*Quick case $$\alpha = 0$$.* Then $$Y_t = \varepsilon_t$$, $$\delta = \rho$$, and $$e_t = Y_t - \rho Y_{t-1} = u_t$$ is white noise, so $$E[e_te_{t-1}] = 0$$ and $$\operatorname{plim}\hat\rho = 0$$, which differs from $$\rho$$ whenever $$\rho\ne0$$.

**Conclusion and remedy.** The residual-based estimate of $$\rho$$ is inconsistent (here biased towards zero), so tests and corrections for autocorrelation based on it are unreliable when a lagged dependent variable is present. A consistent route removes the serial correlation by quasi-differencing:

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$Y_t - \rho Y_{t-1} = \alpha(Y_{t-1} - \rho Y_{t-2}) + u_t$$ | Subtract $$\rho$$ times the lagged equation from the equation. |
| $$Y_t = (\alpha + \rho)Y_{t-1} - \alpha\rho Y_{t-2} + u_t$$ | Rearrange. |

The error $$u_t$$ is white noise, so OLS on this equation is consistent, and $$\alpha$$ and $$\rho$$ are recovered from its coefficients (or by non-linear least squares). Using $$Y_{t-2}$$ as an instrument for $$Y_{t-1}$$ does not work here, because $$Y_{t-2}$$ is correlated with $$\varepsilon_{t-1}$$ and hence with $$\varepsilon_t$$.

> **Intuition.** The lagged dependent variable carries the previous error with it. When errors are serially correlated, the regressor and the current error share a common component, so OLS is inconsistent, and the residuals inherit a distorted version of the error's serial correlation.

## Final examination 2021, Question 3: OLS versus 2SLS

> **Question.** The model is $$Y = X\beta + U$$. Assume (1) $$X$$ and $$Z$$ are strongly exogenous, $$E[U\mid X,Z] = 0$$; (2) $$\operatorname{Var}(U\mid X,Z) = \sigma^2I$$; (3) $$X$$ has rank $$k$$, $$Z$$ has rank $$l$$ and $$X'Z$$ has rank $$k$$. Compare the OLS estimator $$\hat\beta = (X'X)^{-1}X'Y$$ and the 2SLS estimator $$\beta^0 = (X'P_ZX)^{-1}X'P_ZY$$: (a) show both are unbiased, (b) derive their variances, (c) state which to use.

**Solution.**

*(a) Existence and unbiasedness.* The inverse in $$\beta^0$$ exists: $$P_ZX = Z(Z'Z)^{-1}Z'X$$ has rank $$k$$ (because $$Z'X$$ has rank $$k$$ and $$Z$$ has full column rank), so $$X'P_ZX = (P_ZX)'(P_ZX)$$ is positive definite.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\hat\beta - \beta = (X'X)^{-1}X'U$$ | Substitute $$Y = X\beta + U$$. |
| $$\beta^0 - \beta = (X'P_ZX)^{-1}X'P_ZU$$ | Same, with $$P_ZX$$. |
| $$E[\hat\beta\mid X,Z] = \beta + (X'X)^{-1}X'E[U\mid X,Z] = \beta$$ | Assumption (1). |
| $$E[\beta^0\mid X,Z] = \beta + (X'P_ZX)^{-1}X'P_ZE[U\mid X,Z] = \beta$$ | Assumption (1). |

Both are unbiased, conditionally and (by iterated expectations, when the expectations exist) unconditionally.

*(b) Variances.*

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{Var}(\hat\beta\mid X) = (X'X)^{-1}X'(\sigma^2I)X(X'X)^{-1} = \sigma^2(X'X)^{-1}$$ | Assumption (2). |
| $$\operatorname{Var}(\beta^0\mid X,Z) = (X'P_ZX)^{-1}X'P_Z(\sigma^2I)P_ZX(X'P_ZX)^{-1}$$ | Assumption (2). |
| $$= \sigma^2(X'P_ZX)^{-1}$$ | $$P_ZP_Z = P_Z$$. |

The variance of OLS is the same whether one conditions on $$X$$ or on $$(X,Z)$$, because $$E[UU'\mid X,Z] = \sigma^2I$$.

*(c) Which estimator.* The difference of the inverse variances is $$X'X - X'P_ZX = X'M_ZX = (M_ZX)'(M_ZX)\succeq0$$. By the inverse-ordering rule of Section 1, $$(X'P_ZX)^{-1} - (X'X)^{-1}\succeq0$$, hence $$\operatorname{Var}(\beta^0\mid X,Z) - \operatorname{Var}(\hat\beta\mid X)\succeq0$$. Both estimators are unbiased and OLS has the smaller variance (equal only if $$M_ZX = 0$$). Since the assumptions say $$X$$ is exogenous, there is no endogeneity for 2SLS to correct, so **use OLS**: it is the best linear unbiased estimator by the Gauss-Markov theorem, and 2SLS only adds variance. The same conclusion holds in asymptotic form in Section 3.6.

> **Intuition.** An instrument is a remedy for endogeneity. If the regressor is already exogenous, the remedy has a cost and no benefit.

## Final examination 2023, Question 1: elite institutions and earnings

> **Question.** The model is $$\ln(\text{earnings}_i) = \alpha + \beta\,\text{Elite}_i + \gamma'X_i + \varepsilon_i$$, where $$\text{Elite}_i = 1$$ if person $$i$$ attended an elite institution and $$X_i$$ are observed controls. (a) Is $$\text{Elite}_i$$ exogenous? (b) A random sample of students was offered scholarships at random. How can this be used?

**Solution.**

*(a) Exogeneity.* $$\text{Elite}_i$$ is **not exogenous**. Admission and attendance are selective: students who attend elite institutions differ in ability, motivation, family wealth, parental education and social networks. Most of these are unobserved, so they sit in $$\varepsilon_i$$ and are correlated with $$\text{Elite}_i$$. There is also an element of reverse causality, since people choose institutions in view of the earnings they expect. If these factors are positively related to both attendance and earnings, by Section 2.4,

$$
\operatorname{plim}\hat\beta_{OLS} = \beta + \frac{\operatorname{Cov}(\text{Elite},\varepsilon)}{\operatorname{Var}(\text{Elite})} > \beta,
$$

so OLS overstates the causal effect of the institution by mixing it with the effect of who attends.

*(b) Using the random scholarships.* Let $$Z_i = 1$$ if student $$i$$ was randomly chosen to receive a scholarship to enter an elite college. $$Z_i$$ is an instrument for $$\text{Elite}_i$$.

- **Relevance.** A scholarship makes attendance cheaper and so raises the probability of attending. In the first stage $$\text{Elite}_i = \pi_0 + \pi_1Z_i + \pi_2'X_i + v_i$$, $$\pi_1\ne0$$. Check the first-stage coefficient and its $$F$$-statistic.
- **Exogeneity.** Selection was random, so $$Z_i$$ is independent of ability, family background and every other component of $$\varepsilon_i$$: $$\operatorname{Cov}(Z,\varepsilon) = 0$$.
- **Exclusion restriction.** The scholarship must affect earnings only by changing attendance. Check for direct channels: the money might reduce debt or term-time work, or the award might be a signal to employers. If such channels are small, the restriction is plausible.

**Estimator.** Use 2SLS: regress $$\text{Elite}_i$$ on $$Z_i$$ and $$X_i$$ to get fitted values $$\widehat{\text{Elite}}_i$$, then regress log earnings on $$\widehat{\text{Elite}}_i$$ and $$X_i$$. The coefficient is consistent in a large random sample. With only a binary instrument and no controls it reduces to the Wald estimator

$$
\hat\beta_{IV} = \frac{\overline{\ln w}_{Z=1} - \overline{\ln w}_{Z=0}}{\overline{\text{Elite}}_{Z=1} - \overline{\text{Elite}}_{Z=0}},
$$

the earnings difference between scholarship winners and others, divided by the difference in the share attending elite institutions. This estimates the average effect for students whose attendance was changed by the scholarship. Standard errors should be those of Section 3.5, made robust to heteroskedasticity.

> **Intuition.** The scholarship creates a comparison that selection cannot contaminate: winners and losers differ in access to elite colleges but not, on average, in ability.

## Final examination 2024, Question 2: returns to education with an instrument

> **Question.** The model is $$W_i = \alpha + \beta E_i + \gamma'X_i + \varepsilon_i$$, with $$E_i$$ (education) endogenous. (a) Derive the 2SLS estimator of $$\beta$$. (b) Are parents' educational attainment and quarter of birth plausible instruments? (c) What happens if unobservables are correlated within districts?

**Solution.**

*(a) Derivation of 2SLS for $$\beta$$.*

**Step 1: set up.** Let $$R = [\iota, E, X]$$ be the $$n\times(2+p)$$ matrix of all regressors and $$\theta = (\alpha,\beta,\gamma')'$$. Let $$C = [\iota, X]$$ be the exogenous regressors and $$Q$$ the matrix of excluded instruments for $$E$$ (at least one column). The full instrument matrix is $$Z = [C, Q]$$. The moment condition is $$E[z_i(W_i - r_i'\theta)] = 0$$, which needs $$\operatorname{Cov}(Q,\varepsilon) = 0$$ (exogeneity) and relevance of $$Q$$ for $$E$$ after controlling for $$C$$.

**Step 2: first stage.** Regress $$E$$ on all of $$Z$$ (the exogenous controls stay in this regression). The fitted value is $$\hat E = P_ZE$$. The controls reproduce themselves, since $$P_ZC = C$$.

**Step 3: second stage.** Regress $$W$$ on $$[\iota,\hat E,X]$$. Writing $$\hat R = P_ZR = [\iota,\hat E,X]$$,

$$
\hat\theta_{2SLS} = (\hat R'\hat R)^{-1}\hat R'W = (R'P_ZR)^{-1}R'P_ZW = \big[R'Z(Z'Z)^{-1}Z'R\big]^{-1}R'Z(Z'Z)^{-1}Z'W.
$$

**Step 4: the coefficient on $$E$$ alone.** By the Frisch-Waugh-Lovell theorem, partial out the controls from both stages with $$M_C = I - C(C'C)^{-1}C'$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\hat\beta_{2SLS} = (\hat E'M_C\hat E)^{-1}\hat E'M_CW$$ | Frisch-Waugh-Lovell applied to the second-stage regression on $$[C,\hat E]$$. |
| $$\hat E = P_ZE = P_CE + P_{\tilde Q}E$$ with $$\tilde Q = M_CQ$$ | $$\operatorname{span}(Z) = \operatorname{span}(C)\oplus\operatorname{span}(M_CQ)$$ with orthogonal pieces. |
| $$M_C\hat E = P_{\tilde Q}E$$ | $$M_CP_C = 0$$ and $$M_CP_{\tilde Q} = P_{\tilde Q}$$ because $$\tilde Q$$ is orthogonal to $$C$$. |
| $$\hat E'M_C\hat E = E'P_{\tilde Q}E$$ and $$\hat E'M_CW = E'P_{\tilde Q}W$$ | $$P_{\tilde Q}$$ is symmetric and idempotent; $$P_{\tilde Q}W = P_{\tilde Q}M_CW$$ since $$\tilde Q'C = 0$$. |
| $$\hat\beta_{2SLS} = (E'P_{\tilde Q}E)^{-1}E'P_{\tilde Q}W$$ | Substitute. |

With a single instrument $$q$$ this reduces to the IV ratio. Let $$\tilde q_i$$ be the residual from regressing $$q$$ on the controls. Then $$P_{\tilde Q} = \tilde q\tilde q'/\tilde q'\tilde q$$ and

$$
\hat\beta = \frac{\sum_i\tilde q_iW_i}{\sum_i\tilde q_iE_i}.
$$

**Step 5: properties.** Substituting $$W = R\theta + \varepsilon$$ gives $$\hat\theta - \theta = (R'P_ZR)^{-1}R'P_Z\varepsilon$$. Since $$R'P_Z\varepsilon/n = (R'Z/n)(Z'Z/n)^{-1}(Z'\varepsilon/n)$$ and $$Z'\varepsilon/n\xrightarrow{p}0$$, $$\hat\theta$$ is consistent (Section 4.3). Under homoskedasticity $$\operatorname{Var}(\hat\theta) = \sigma^2(R'P_ZR)^{-1}$$, with $$\hat\sigma^2$$ computed from $$W - R\hat\theta$$ and not from the second-stage residuals.

*(b) Plausible instruments for education.* A valid instrument needs relevance (correlated with education after controls) and exogeneity (uncorrelated with $$\varepsilon_i$$ and affecting earnings only through education).

*Parents' educational attainment.*

- Relevance: likely strong. Better-educated parents tend to have better-educated children, through credit access, preferences and expectations.
- Exogeneity: doubtful, so it is probably **not valid**. Parents' education is correlated with the child's unobserved ability (partly inherited), family wealth, early-life investments and job networks, all of which affect earnings directly. These are in $$\varepsilon_i$$, so $$\operatorname{Cov}(Z,\varepsilon)\ne0$$ and the exclusion restriction fails. The IV estimate is biased by $$\operatorname{Cov}(\text{parents' education},\varepsilon)/\operatorname{Cov}(\text{parents' education},E)$$, which can be worse than OLS if the instrument is only moderately relevant. Parents' education is better used as a control.

*Quarter of birth.* A school-entry cut-off means children born a few days either side of it start school a year apart, so quarter of birth shifts the age at entry and, with a fixed minimum school-leaving age, the years of schooling completed.

- Relevance: plausible but the effect is small (a fraction of a year), so the first stage is weak. Check the first-stage $$F$$-statistic; a weak instrument gives bias towards OLS and unreliable inference.
- Exogeneity: more plausible than for parents' education, since the date of birth is close to random with respect to ability.
- Threats to the exclusion restriction: (i) the season of birth may be correlated with parents' background; (ii) age at entry can affect maturity and test scores directly; (iii) season of birth may affect health. If these channels are small, quarter of birth is a valid instrument.

If several quarter dummies are used, the model is overidentified and the $$J$$-test (Lecture Note 5) can be run, but it only tests whether the instruments agree with each other.

*(c) Unobservables correlated within districts.* If $$\varepsilon_i$$ is correlated across workers in the same district (shared labour-market conditions, local prices, schools), then $$\operatorname{Var}(\varepsilon\mid X)$$ has non-zero blocks and is not $$\sigma^2I$$.

- The point estimate of $$\beta$$ stays consistent, provided the district-level unobservables are not correlated with the instrument.
- The usual standard errors $$\hat\sigma^2(R'P_ZR)^{-1}$$ ignore the within-district covariances and are too small. The variance is understated by roughly the factor $$1 + (m-1)\rho_z\rho$$, where $$m$$ is the district size, $$\rho$$ the within-district error correlation and $$\rho_z$$ the within-district correlation of the instrument (derived in Lecture Note 6). The $$t$$-statistics are inflated and $$H_0:\beta = 0$$ is rejected too often.
- Inference should use district-clustered standard errors:

$$
\widehat{\operatorname{Var}}(\hat\theta) = (R'P_ZR)^{-1}R'Z(Z'Z)^{-1}\Big[\sum_{g=1}^GZ_g'\hat\varepsilon_g\hat\varepsilon_g'Z_g\Big](Z'Z)^{-1}Z'R(R'P_ZR)^{-1},
$$

where $$g$$ indexes districts and $$\hat\varepsilon_g$$ is the vector of residuals in district $$g$$. With few districts (below about 30) the clustered standard errors are themselves biased and a wild bootstrap is advisable.

> **Intuition.** An instrument must move education without moving anything else that affects wages. Parents' education moves too many other things. Birth timing moves very little but moves it cleanly, which is why its credibility comes with a weak first stage.

# Summary {-}

An endogenous regressor is correlated with the error. OLS then satisfies $$\operatorname{plim}\,b = \beta + Q_{xx}^{-1}E[x_i\varepsilon_i]$$, so every coefficient is inconsistent, not only the one on the endogenous variable (smearing). Omitted variables, simultaneity and lagged dependent variables with serially correlated errors all produce $$E[x_i\varepsilon_i]\ne0$$. Measurement error gives $$\operatorname{plim}\,b = (\Sigma_*+\Sigma_V)^{-1}\Sigma_*\beta$$, which with one regressor shrinks the coefficient by the reliability ratio $$\sigma_*^2/(\sigma_*^2+\sigma_v^2)$$.

A valid instrument is relevant ($$\operatorname{rank}Q_{zx} = k$$) and exogenous (uncorrelated with the error and excluded from the structural equation). With $$l = k$$, the method of moments gives $$b_{IV} = (Z'X)^{-1}Z'y$$, consistent, with asymptotic variance $$\sigma^2Q_{zx}^{-1}Q_{zz}Q_{xz}^{-1}$$ divided by $$n$$. With a binary instrument it is the Wald ratio of mean differences. With $$l > k$$, 2SLS uses $$\hat X = P_ZX$$ and equals $$(X'P_ZX)^{-1}X'P_Zy$$, with variance estimated from residuals computed using the original $$X$$. When $$l = k$$, 2SLS equals IV. When $$X$$ is exogenous, OLS has the smaller variance, since $$(X'P_ZX)^{-1}\succeq(X'X)^{-1}$$. Under heteroskedasticity the estimators remain consistent but the variance changes and 2SLS is no longer efficient.
