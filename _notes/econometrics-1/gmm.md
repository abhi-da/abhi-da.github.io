---
layout: single
title: "Note 5 Generalised Method of Moments"
date: 2026-12-06
subject: "Econometrics I"
toc: true
wide: true
order: 5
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

This section lists the results used later without derivation. The model is $$y_i = x_i'\beta + \varepsilon_i$$, $$i = 1,\dots,n$$, where $$i$$ labels the observation, $$x_i$$ is the $$k\times1$$ regressor vector and $$z_i$$ is the $$l\times1$$ instrument vector. In matrix form $$X$$ is $$n\times k$$, $$Z$$ is $$n\times l$$ and $$y$$ is $$n\times1$$. Sums run over $$i = 1,\dots,n$$.

| Result | Meaning | Used in |
|:--------------------------|:-----------------------------------|:------------|
| $$\dfrac{\partial\,a'b}{\partial b} = a$$ and $$\dfrac{\partial\,b'Ab}{\partial b} = 2Ab$$ for symmetric $$A$$ | Vector derivative rules (Lecture Note 1, Section 1). | 3.1 |
| $$X'Z = \sum_ix_iz_i'$$, $$Z'X = \sum_iz_ix_i'$$, $$Z'\varepsilon = \sum_iz_i\varepsilon_i$$, $$Z'y = \sum_iz_iy_i$$ | Data-matrix products are sums of row cross-products. | 3, 4 |
| Cauchy-Schwarz: $$E\vert a\,c\vert \le\sqrt{E[a^2]E[c^2]}$$ | Finite second moments of $$x$$ and $$z$$ imply a finite mean of each product $$x_{ir}z_{is}$$. | 4.1 |
| Weak law of large numbers, Slutsky, continuous mapping | Lecture Note 2, Sections 2.3 to 2.5. | 4, 5 |
| Central limit theorem: $$\frac1{\sqrt n}\sum_iz_i\varepsilon_i\xrightarrow{d}N(0,\Omega)$$, $$\Omega = E[\varepsilon_i^2z_iz_i']$$ | Lecture Note 2, Section 2.6. | 4.2, 5 |
| If $$A_n\xrightarrow{p}A$$ and $$w_n\xrightarrow{d}N(0,\Omega)$$ then $$A_nw_n\xrightarrow{d}N(0,A\Omega A')$$ | Linear map of an asymptotically normal vector. | 4.2, 5.7 |
| Mean value theorem: $$g(\hat\beta) = g(\beta) + \frac{\partial g(\beta^*)}{\partial b'}(\hat\beta - \beta)$$ with $$\beta^*$$ between $$\hat\beta$$ and $$\beta$$ | Expansion of a differentiable function, element by element. | 4.3 |
| Delta method: $$\sqrt n(\hat\theta - \theta)\xrightarrow{d}N(0,V)\Rightarrow\sqrt n(h(\hat\theta) - h(\theta))\xrightarrow{d}N(0,HVH')$$ | Lecture Note 2, Section 3.5. | 5.7 |
| If $$w\sim N(0,S)$$ is $$q\times1$$ with $$S$$ non-singular, then $$w'S^{-1}w\sim\chi^2_q$$ | Wald quadratic form. | 5.6, 5.7 |
| If $$u\sim N(0,I_l)$$ and $$M$$ is symmetric idempotent of rank $$r$$, then $$u'Mu\sim\chi^2_r$$ | Quadratic form in standard normals (Lecture Note 1, Section 1). | 5.6 |
| Symmetric square root: for a symmetric positive definite $$\Omega$$ there is a symmetric $$\Omega^{1/2}$$ with $$\Omega^{1/2}\Omega^{1/2} = \Omega$$, and $$\Omega^{-1/2} = (\Omega^{1/2})^{-1}$$ | Used to standardise a variance matrix to the identity. | 5.1, 5.6 |
| Projection on the columns of $$F$$: $$P_F = F(F'F)^{-1}F'$$, $$M_F = I - P_F$$, symmetric, idempotent, positive semi-definite | $$M_F$$ has rank equal to the number of rows minus the rank of $$F$$. | 5.1, 5.6 |

## Why the method of moments, and what GMM adds

A **moment condition** is a statement that the expectation of some function of the data and the parameters equals zero at the true parameter value. A model with as many independent conditions as parameters can be solved exactly by replacing expectations with sample averages. A model with more conditions than parameters cannot be solved exactly, because the sample averages cannot all be set to zero at once. The generalised method of moments (GMM) chooses the parameter that makes the sample averages as close to zero as possible, with a chosen weighting of the conditions. OLS, IV and 2SLS are all special cases.

# Setup, Identification and the GMM Estimator

## Setup and notation

The observed data are $$w_i$$, $$i = 1,\dots,n$$, where $$w_i$$ is a random vector. Define an $$l\times1$$ **moment function** $$g(w_i,b)$$, where $$b$$ is a $$k\times1$$ parameter. The model is the restriction that, at the true value $$\beta$$,

$$
E\,g(w_i,\beta) = 0. \tag{2.1}
$$

| Model | Data $$w_i$$ | Moment function $$g(w_i,b)$$ | Count |
|:--------------------------|:----------------------|:--------------------------|:----------|
| OLS with exogenous $$x$$ | $$(y_i, x_i')$$ | $$x_i(y_i - x_i'b)$$ | $$l = k$$ |
| IV, exactly identified | $$(y_i, x_i', z_i')$$ | $$z_i(y_i - x_i'b)$$ | $$l = k$$ |
| IV, overidentified | $$(y_i, x_i', z_i')$$ | $$z_i(y_i - x_i'b)$$ | $$l > k$$ |

## Identification

The model is **identified** if $$\beta$$ is the only value of $$b$$ that satisfies the population moment condition: $$E\,g(w_i,b) = 0$$ implies $$b = \beta$$. Counting gives two requirements.

1. **Order condition (necessary).** $$l\ge k$$. There must be at least as many moment restrictions as unknown parameters.
2. **Rank condition (linear model).** $$\operatorname{rank}E(z_ix_i') = k$$. This is the relevance condition of Lecture Note 4.

If $$l = k$$ the model is exactly identified and the sample moment condition $$\frac1n\sum_ig(w_i,b) = 0$$ has a solution, which is the method-of-moments estimator. If $$l > k$$ the model is overidentified and in general no $$b$$ sets all $$l$$ sample moments to zero at once, so the sample moment vector is minimised in a chosen metric instead.

## The GMM estimator

Let $$A_n$$ be an $$l\times l$$ weighting matrix, possibly random, with $$A_n\xrightarrow{p}A$$, a non-random full-rank matrix. The GMM estimator minimises the squared length of the weighted sample moment vector:

$$
\hat\beta_{GMM} = \arg\min_b\Big\|A_n\frac1n\sum_{i=1}^ng(w_i,b)\Big\|^2 = \arg\min_b\Big(\frac1n\sum_ig(w_i,b)\Big)'A_n'A_n\Big(\frac1n\sum_ig(w_i,b)\Big). \tag{2.2}
$$

Write $$W_n = A_n'A_n$$, a positive definite $$l\times l$$ matrix. $$W_n$$ decides how much weight each moment condition receives, so the estimator depends on it whenever $$l > k$$.

> **Intuition.** Each moment condition is a requirement that a certain average be zero. If the requirements cannot all be met, the estimator compromises. The weighting matrix says which requirements matter most. The best choice, derived in Section 5.1, downweights the moments that are noisy.

# Deriving the Linear GMM Estimator

## Step-by-step derivation

Take $$y_i = x_i'\beta + \varepsilon_i$$ with $$E[z_i\varepsilon_i] = 0$$, so $$g(w_i,b) = z_i(y_i - x_i'b)$$. Define the $$l\times1$$ vector $$a = Z'y/n$$ and the $$l\times k$$ matrix $$C = Z'X/n$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\dfrac1n\sum_ig(w_i,b) = \dfrac1n\sum_iz_iy_i - \dfrac1n\sum_iz_ix_i'b = a - Cb$$ | Definitions of $$a$$ and $$C$$. |
| $$J_n(b) = (a - Cb)'W_n(a - Cb)$$ | Objective (2.2) with $$W_n = A_n'A_n$$. |
| $$= a'W_na - 2b'C'W_na + b'C'W_nCb$$ | Expand; $$b'C'W_na$$ is a scalar equal to its transpose $$a'W_nCb$$ because $$W_n$$ is symmetric. |
| $$\dfrac{\partial J_n}{\partial b} = -2C'W_na + 2C'W_nCb$$ | Vector derivative rules with $$A = C'W_nC$$ (symmetric). |
| $$C'W_nC\,b = C'W_na$$ | First-order condition: set the gradient to zero. |
| $$b = (C'W_nC)^{-1}C'W_na$$ | $$C'W_nC = (A_nC)'(A_nC)$$ is positive definite when $$C$$ has rank $$k$$, so it is invertible. |
| $$\hat\beta_{GMM} = (X'ZW_nZ'X)^{-1}X'ZW_nZ'y$$ | Substitute $$a$$ and $$C$$; the factors of $$1/n$$ cancel between the two matrices. |

The second derivative of $$J_n$$ is $$2C'W_nC$$, positive definite, so this is a minimum. In summation form,

$$
\hat\beta_{GMM} = \Big(\sum_ix_iz_i'\;W_n\sum_iz_ix_i'\Big)^{-1}\Big(\sum_ix_iz_i'\;W_n\sum_iz_iy_i\Big). \tag{3.1}
$$

Substituting $$y = X\beta + \varepsilon$$ gives the sampling error used in every proof that follows:

$$
\hat\beta_{GMM} - \beta = (X'ZW_nZ'X)^{-1}X'ZW_nZ'\varepsilon. \tag{3.2}
$$

*Check.* If $$Z = X$$ and $$W_n = I$$ (OLS with exogenous $$x$$, $$l = k$$), then $$\hat\beta = (X'X\,X'X)^{-1}X'X\,X'y = (X'X)^{-1}X'y$$, the OLS formula.

## Three special weighting matrices

| Weighting matrix $$W_n$$ | Estimator | Property |
|:----------------------------|:-------------------|:---------------------------|
| Identity matrix | First-step GMM | Consistent, not efficient |
| $$(Z'Z/n)^{-1}$$ | 2SLS | Efficient if errors are homoskedastic |
| Inverse of the estimated $$\Omega$$, $$\hat\Omega^{-1}$$ | Efficient GMM | Efficient in general |

For $$W_n = (Z'Z)^{-1}$$, (3.1) gives $$\big[X'Z(Z'Z)^{-1}Z'X\big]^{-1}X'Z(Z'Z)^{-1}Z'y = (X'P_ZX)^{-1}X'P_Zy$$, the 2SLS estimator of Lecture Note 4, Section 4.2.

# Large-Sample Properties

## Consistency

The assumptions are as follows.

1. The observations $$(y_i,x_i,z_i)$$ are i.i.d.
2. The model is correctly specified: $$y_i = x_i'\beta + \varepsilon_i$$.
3. &#8203;$$E[z_i\varepsilon_i] = 0$$.
4. &#8203;$$\operatorname{rank}E(z_ix_i') = k$$.
5. &#8203;$$A_n\xrightarrow{p}A$$ and $$\operatorname{rank}A = l\ge k$$.
6. &#8203;$$E[x_{ij}^2] < \infty$$ for $$j = 1,\dots,k$$.
7. &#8203;$$E[z_{ij}^2] < \infty$$ for $$j = 1,\dots,l$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\hat\beta_{GMM} - \beta = \Big(\tfrac1n\sum x_iz_i'\,W_n\,\tfrac1n\sum z_ix_i'\Big)^{-1}\Big(\tfrac1n\sum x_iz_i'\,W_n\,\tfrac1n\sum z_i\varepsilon_i\Big)$$ | (3.2) with every sum divided by $$n$$; the factors of $$n$$ cancel. |
| Each product $$x_{ir}z_{is}$$ has a finite expectation | Assumptions 6 and 7 and the Cauchy-Schwarz inequality. |
| $$\tfrac1n\sum x_iz_i'\xrightarrow{p}Q'$$ and $$\tfrac1n\sum z_ix_i'\xrightarrow{p}Q$$, with $$Q = E(z_ix_i')$$ an $$l\times k$$ matrix | Weak law of large numbers. |
| $$\tfrac1n\sum z_i\varepsilon_i\xrightarrow{p}E[z_i\varepsilon_i] = 0$$ | Weak law and assumption 3. |
| $$W_n\xrightarrow{p}W = A'A$$ | Assumption 5. |
| $$Q'WQ = (AQ)'(AQ)$$ is positive definite | $$AQ$$ has full column rank $$k$$ (assumption 4 and $$\operatorname{rank}A = l$$). |
| $$\hat\beta_{GMM} - \beta\xrightarrow{p}(Q'WQ)^{-1}Q'W\cdot0 = 0$$ | Slutsky. |

**General argument for non-linear $$g$$.** Under mild conditions the objective converges: $$\|A_n\frac1n\sum g(w_i,b)\|^2\xrightarrow{p}\|A\,E\,g(w_i,b)\|^2$$. If the model is uniquely identified, this limit is zero at $$b = \beta$$ and strictly positive at every other $$b$$, so $$\beta$$ is its unique minimiser. The minimiser of the sample objective then converges to the minimiser of the limit, which is $$\beta$$.

> **Intuition.** As the sample grows, the sample moments approach their expectations, which vanish only at the true parameter. An estimator that makes the sample moments small must therefore be close to the true parameter.

## Asymptotic normality in the linear case

Additional assumptions: $$E[z_{ij}^4] < \infty$$, $$E[\varepsilon_i^4] < \infty$$ and $$\Omega = E[\varepsilon_i^2z_iz_i']$$ is positive definite.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\sqrt n(\hat\beta_{GMM} - \beta) = \Big(\tfrac1n\sum x_iz_i'\,W_n\,\tfrac1n\sum z_ix_i'\Big)^{-1}\tfrac1n\sum x_iz_i'\,W_n\,\dfrac1{\sqrt n}\sum z_i\varepsilon_i$$ | Multiply (3.2) by $$\sqrt n$$, moving one factor of $$\sqrt n$$ onto the last sum. |
| The three matrix factors converge to $$Q'$$, $$W$$, $$Q$$ as in Section 4.1 | Weak law, Slutsky. |
| $$\dfrac1{\sqrt n}\sum z_i\varepsilon_i\xrightarrow{d}N(0,\Omega)$$ | Central limit theorem: mean zero by assumption 3, variance $$E[\varepsilon_i^2z_iz_i']$$. |
| $$\sqrt n(\hat\beta_{GMM} - \beta)\xrightarrow{d}N(0,V)$$ | Linear-map rule, with $$A_n$$ replaced by $$(Q'WQ)^{-1}Q'W$$. |
| $$V = (Q'WQ)^{-1}Q'W\,\Omega\,WQ(Q'WQ)^{-1}$$ | Variance of $$(Q'WQ)^{-1}Q'W\cdot N(0,\Omega)$$, using $$W' = W$$. |

This is a sandwich: the outer pieces are $$(Q'WQ)^{-1}Q'W$$ and its transpose, and $$\Omega$$ is the filling. In large samples the estimator is approximately $$N(\beta, V/n)$$.

## Asymptotic normality for general $$g$$ by the mean value theorem

Start from the first-order condition of the minimisation:

$$
\Big(\frac1n\sum_i\frac{\partial g(w_i,\hat\beta)}{\partial b'}\Big)'W_n\;\frac1n\sum_ig(w_i,\hat\beta) = 0. \tag{4.1}
$$

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$g(w_i,\hat\beta) = g(w_i,\beta) + \dfrac{\partial g(w_i,\beta^*)}{\partial b'}(\hat\beta - \beta)$$ | Mean value theorem, element by element; $$\beta^*$$ lies between $$\hat\beta$$ and $$\beta$$. |
| $$\hat G'W_n\bar g(\beta) + \hat G'W_nG^*(\hat\beta - \beta) = 0$$ | Insert into (4.1). $$\hat G$$ is the average derivative at $$\hat\beta$$, $$G^*$$ the average derivative at $$\beta^*$$, and $$\bar g(\beta) = \frac1n\sum g(w_i,\beta)$$. |
| $$\sqrt n(\hat\beta - \beta) = -(\hat G'W_nG^*)^{-1}\hat G'W_n\sqrt n\,\bar g(\beta)$$ | Solve and multiply by $$\sqrt n$$. |
| $$\hat G\xrightarrow{p}G$$ and $$G^*\xrightarrow{p}G$$, with $$G = E[\partial g/\partial b']$$ | $$\hat\beta$$ is consistent, so $$\beta^*$$ is too, and the weak law applies. |
| $$\sqrt n\,\bar g(\beta)\xrightarrow{d}N(0,\Omega)$$, $$\Omega = E[gg']$$ | Central limit theorem. |
| $$\sqrt n(\hat\beta - \beta)\xrightarrow{d}N\big(0,(G'WG)^{-1}G'W\Omega WG(G'WG)^{-1}\big)$$ | Slutsky and the linear-map rule. The sign disappears in the sandwich. |

In the linear case $$g = z(y - x'b)$$, so $$G = -E[zx'] = -Q$$, and the sandwich returns the result of Section 4.2.

## The exactly identified case

If $$l = k$$, $$Q$$ is square and invertible, and so is $$Z'X$$. The estimator then does not depend on the weighting matrix.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\hat\beta_{GMM} = (Z'X)^{-1}W_n^{-1}(X'Z)^{-1}\,X'ZW_nZ'y$$ | $$(X'ZW_nZ'X)^{-1} = (Z'X)^{-1}W_n^{-1}(X'Z)^{-1}$$ for square invertible factors. |
| $$= (Z'X)^{-1}Z'y = \hat\beta_{IV}$$ | $$(X'Z)^{-1}X'Z = I$$ and $$W_n^{-1}W_n = I$$. |

The variance does not depend on $$W$$ either:

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$V = Q^{-1}W^{-1}(Q')^{-1}\,Q'W\Omega WQ\,Q^{-1}W^{-1}(Q')^{-1}$$ | Expand $$(Q'WQ)^{-1} = Q^{-1}W^{-1}(Q')^{-1}$$ in the sandwich. |
| $$= Q^{-1}\,\Omega\,(Q')^{-1}$$ | $$(Q')^{-1}Q' = I$$, $$W^{-1}W = I$$, $$Q\,Q^{-1} = I$$. |
| $$= (Q'\Omega^{-1}Q)^{-1}$$ | For square invertible $$Q$$, $$(Q'\Omega^{-1}Q)^{-1} = Q^{-1}\Omega(Q')^{-1}$$. |

So an exactly identified IV estimator already attains the efficiency bound of Section 5.1: with no extra moment conditions, no weighting can improve it.

# Efficient Weighting, Two-Step Estimation and Tests

The most efficient GMM estimator uses the inverse of the variance matrix of the moments as its weight. Because that variance is unknown, it is estimated in a first step.

## The efficiency bound

The asymptotic variance of Section 4.2 depends on $$W = A'A$$. The question is which $$W$$ makes $$V$$ as small as possible. The answer is $$W = \Omega^{-1}$$, where $$\Omega = E[\varepsilon^2zz']$$ is the variance matrix of the moments.

**Theorem.** (1) For every weighting matrix $$W$$, $$V_W - (Q'\Omega^{-1}Q)^{-1}$$ is positive semi-definite, so $$(Q'\Omega^{-1}Q)^{-1}$$ is a lower bound. (2) The bound is reached when $$A_n'A_n\xrightarrow{p}\Omega^{-1}$$.

**Proof.** Let $$\Omega^{1/2}$$ be the symmetric square root of $$\Omega$$ and define two $$l\times k$$ matrices

$$
F = \Omega^{-1/2}Q, \qquad H = \Omega^{1/2}WQ(Q'WQ)^{-1}.
$$

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$F'F = Q'\Omega^{-1/2}\Omega^{-1/2}Q = Q'\Omega^{-1}Q$$ | Multiply out; $$\Omega^{-1/2}$$ is symmetric. |
| $$H'H = (Q'WQ)^{-1}Q'W\Omega^{1/2}\Omega^{1/2}WQ(Q'WQ)^{-1}$$ | Multiply out. |
| $$H'H = (Q'WQ)^{-1}Q'W\Omega WQ(Q'WQ)^{-1} = V_W$$ | $$\Omega^{1/2}\Omega^{1/2} = \Omega$$. |
| $$F'H = Q'\Omega^{-1/2}\Omega^{1/2}WQ(Q'WQ)^{-1} = Q'WQ(Q'WQ)^{-1} = I_k$$ | $$\Omega^{-1/2}\Omega^{1/2} = I$$. |
| $$(F'F)^{-1} = H'F(F'F)^{-1}F'H$$ | Replace each $$I_k$$ by $$F'H$$ (or $$H'F$$) on both sides of $$(F'F)^{-1}$$. |
| $$V_W - (Q'\Omega^{-1}Q)^{-1} = H'H - H'F(F'F)^{-1}F'H$$ | Substitute the three facts. |
| $$= H'\big[I - F(F'F)^{-1}F'\big]H = H'M_FH$$ | Factor out $$H'$$ and $$H$$. |
| $$= (M_FH)'(M_FH)$$ | $$M_F$$ is symmetric and idempotent. |

A matrix times its own transpose is positive semi-definite, which proves part (1).

For part (2), set $$W = \Omega^{-1}$$. Then $$H = \Omega^{1/2}\Omega^{-1}Q(Q'\Omega^{-1}Q)^{-1} = \Omega^{-1/2}Q(Q'\Omega^{-1}Q)^{-1} = F(F'F)^{-1}$$. Hence $$M_FH = M_FF(F'F)^{-1} = 0$$, the difference vanishes, and $$V$$ reaches the bound. Substituting $$W = \Omega^{-1}$$ into the sandwich shows the same directly:

$$
V = (Q'\Omega^{-1}Q)^{-1}Q'\Omega^{-1}\,\Omega\,\Omega^{-1}Q(Q'\Omega^{-1}Q)^{-1} = (Q'\Omega^{-1}Q)^{-1}.
$$

An equivalent proof writes $$\Omega^{-1} = C'C$$, defines $$H = (C')^{-1}A'AQ$$, and shows that $$I - H(H'H)^{-1}H'$$ is idempotent and so positive semi-definite. The argument above is the shortest to write.

> **Intuition.** A moment that is measured noisily should receive less weight, and moments that are correlated with each other carry overlapping information. The inverse of the variance matrix of the moments does both, in the same way that the best linear combination of noisy measurements weights each by its precision.

## The two-step procedure

$$\Omega$$ is unknown, so the efficient estimator is built in two steps.

1. **Step 1.** Use any weighting matrix, for example $$W = I$$ or $$W = (Z'Z)^{-1}$$, to obtain a consistent but inefficient estimate $$\tilde\beta$$. Compute residuals $$\tilde\varepsilon_i = y_i - x_i'\tilde\beta$$.
2. **Step 2.** Estimate $$\Omega$$ and re-estimate $$\beta$$ with its inverse as the weight:

$$
\hat\Omega = \frac1n\sum_{i=1}^n\tilde\varepsilon_i^2z_iz_i' \quad\Big(\text{general case: }\hat\Omega = \frac1n\sum_ig(w_i,\tilde\beta)g(w_i,\tilde\beta)'\Big),
$$

$$
\hat\beta_{GMM} = \big(X'Z\hat\Omega^{-1}Z'X\big)^{-1}X'Z\hat\Omega^{-1}Z'y. \tag{5.1}
$$

&#8203;$$\hat\Omega\xrightarrow{p}\Omega$$ because $$\tilde\beta$$ is consistent and the weak law applies to the average of $$\varepsilon^2zz'$$ (which needs fourth moments). Since $$A_n'A_n = \hat\Omega^{-1}\xrightarrow{p}\Omega^{-1}$$, the estimator attains the bound. Scaling does not matter: multiplying $$W$$ by a constant leaves (5.1) unchanged, because the constant appears once in the inverse and once in the second factor and cancels. So $$\hat\Omega$$ may be written with or without the factor $$1/n$$.

The estimated asymptotic variance is

$$
\widehat{\operatorname{Avar}}(\hat\beta_{GMM}) = \frac1n\big(\hat Q'\hat\Omega^{-1}\hat Q\big)^{-1} = \Big(X'Z\Big[\sum_i\hat\varepsilon_i^2z_iz_i'\Big]^{-1}Z'X\Big)^{-1}, \qquad \hat Q = \frac{Z'X}n,\ \hat\varepsilon_i = y_i - x_i'\hat\beta_{GMM}.
$$

## Homoskedasticity: efficient GMM equals 2SLS

If $$E[\varepsilon_i^2\mid z_i] = \sigma^2$$, then

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\Omega = E[\varepsilon_i^2z_iz_i'] = E\big[E(\varepsilon_i^2\mid z_i)z_iz_i'\big]$$ | Law of iterated expectations. |
| $$= \sigma^2E[z_iz_i']$$ | Homoskedasticity. |
| Estimated by $$\hat\sigma^2\dfrac1n\sum_iz_iz_i' = \hat\sigma^2Z'Z/n$$ | Weak law. |

So the optimal weight is proportional to $$(Z'Z)^{-1}$$, and the unknown scalar $$\sigma^2$$ cancels. Setting $$W = (Z'Z)^{-1}$$ in (3.1),

$$
\hat\beta_{GMM} = \big(X'Z(Z'Z)^{-1}Z'X\big)^{-1}X'Z(Z'Z)^{-1}Z'y = \hat\beta_{2SLS},
$$

with variance $$\sigma^2[X'Z(Z'Z)^{-1}Z'X]^{-1}$$ (Lecture Note 4, Section 4.3). Two consequences follow: no first-step estimation is needed under homoskedasticity, and if the model is exactly identified this is also the IV estimator.

## Heteroskedasticity of unknown form

Suppose $$E[\varepsilon_i^2\mid z_i] = \sigma_i^2$$ differs across observations and its functional form is unknown. Then $$\Omega = E[\varepsilon_i^2z_iz_i']$$ is no longer $$\sigma^2E[zz']$$ and 2SLS is no longer efficient. Feasible generalised least squares or weighted least squares needs a parametric model for $$\sigma_i^2$$, which is not available here. GMM needs no such model, because $$\hat\Omega$$ is built directly from residuals as in Section 5.2.

2SLS remains consistent under heteroskedasticity, but its usual variance formula is wrong. The correct robust variance is the sandwich of Section 4.2 with $$W = (Z'Z/n)^{-1}$$:

$$
\widehat{\operatorname{Var}}(b_{2SLS}) = (X'P_ZX)^{-1}X'Z(Z'Z)^{-1}\Big[\sum_i\hat\varepsilon_i^2z_iz_i'\Big](Z'Z)^{-1}Z'X(X'P_ZX)^{-1}.
$$

## When GMM beats 2SLS

| Situation | Result |
|:----------------------------------------|:----------------------------------------------------|
| Exactly identified ($$l = k$$) | GMM, IV and 2SLS are numerically identical |
| Overidentified ($$l > k$$) and homoskedastic | GMM and 2SLS have the same asymptotic variance; 2SLS is simpler and usually better in small samples |
| Overidentified ($$l > k$$), heteroskedastic, large sample | Efficient GMM has a smaller asymptotic variance than 2SLS, and its standard errors are valid |
| Small sample, heteroskedastic | The weight matrix has $$l(l+1)/2$$ distinct elements to estimate; noise in $$\hat\Omega$$ can give finite-sample bias and poor inference, so GMM may do worse than 2SLS |

In terms of expected value and variance: both are consistent, and neither is unbiased in finite samples when $$X$$ is endogenous. Under homoskedasticity both reach the same asymptotic variance, so 2SLS is preferred because it avoids an estimated weight matrix. Under heteroskedasticity in a large sample, efficient GMM has strictly smaller asymptotic variance whenever $$\Omega$$ is not proportional to $$E[zz']$$ and $$l > k$$.

## The $$J$$-test of overidentifying restrictions

With $$l > k$$ there are $$l - k$$ more moment conditions than parameters. If all instruments are valid, the sample moments at the efficient estimate should be close to zero. The $$J$$ statistic measures how far from zero they are:

$$
J = n\,\bar g(\hat\beta)'\hat\Omega^{-1}\bar g(\hat\beta)\xrightarrow{d}\chi^2_{l-k}\quad\text{under }H_0: E[z_i\varepsilon_i] = 0. \tag{5.2}
$$

**Why $$l - k$$ degrees of freedom.** In the linear case $$\bar g(b) = Z'(y - Xb)/n$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\bar g(\hat\beta) = \bar g(\beta) - C(\hat\beta - \beta)$$, with $$C = Z'X/n$$ | $$\bar g(b) = Z'(\varepsilon - X(b - \beta))/n$$. |
| $$\hat\beta - \beta = (C'\Omega^{-1}C)^{-1}C'\Omega^{-1}\bar g(\beta)$$ | Efficient estimator, from (3.2) with $$W = \Omega^{-1}$$. |
| $$\sqrt n\,\bar g(\hat\beta) = \big[I - Q(Q'\Omega^{-1}Q)^{-1}Q'\Omega^{-1}\big]\sqrt n\,\bar g(\beta)$$ | Substitute and let $$C\to Q$$. |
| $$u = \Omega^{-1/2}\sqrt n\,\bar g(\beta)\xrightarrow{d}N(0,I_l)$$ | Central limit theorem, standardised. |
| $$\Omega^{-1/2}\sqrt n\,\bar g(\hat\beta) = M_Fu$$ with $$F = \Omega^{-1/2}Q$$ | Multiply the third line by $$\Omega^{-1/2}$$: $$\Omega^{-1/2}Q(Q'\Omega^{-1}Q)^{-1}Q'\Omega^{-1/2} = P_F$$. |
| $$J = u'M_Fu\xrightarrow{d}\chi^2_{l-k}$$ | $$M_F$$ is symmetric idempotent with rank $$l - k$$. |

Rejecting $$H_0$$ means at least one instrument violates exogeneity (or the model is misspecified), but the test does not say which one. When $$l = k$$, $$J = 0$$ identically, so there is nothing to test. Under homoskedasticity with $$\hat\Omega = \hat\sigma^2Z'Z/n$$, $$J$$ equals the Sargan statistic, which is $$n$$ times the uncentred $$R^2$$ from regressing the 2SLS residuals on $$Z$$.

> **Intuition.** With more instruments than needed, the extra instruments provide a check. If they all point to the same $$\beta$$, the moments can be made small together. If one pulls in a different direction, the sample moments stay large, and $$J$$ grows.

> **Remark.** The test has a limited meaning. It tests whether the instruments agree with each other, not whether they are valid. If all instruments share the same flaw, $$J$$ can be small even though every instrument is invalid.

## Inference with GMM

Let $$\hat V$$ be a consistent estimate of the asymptotic variance $$V$$, so the estimator has standard error $$\sqrt{[\hat V]_{jj}/n}$$.

**Confidence interval and $$t$$-test for one coefficient.**

$$
CI_{1-\alpha} = \Big[\hat\beta_j \pm z_{1-\alpha/2}\sqrt{[\hat V]_{jj}/n}\Big], \qquad T_{n,j} = \frac{\hat\beta_j - \beta_{0j}}{\sqrt{[\hat V]_{jj}/n}}\xrightarrow{d}N(0,1).
$$

Reject $$H_0:\beta_j = \beta_{0j}$$ against $$\beta_j\ne\beta_{0j}$$ if $$\vert T\vert $$ exceeds $$z_{1-\alpha/2}$$.

**Joint test of $$\beta = \beta_0$$.** The statistic is a quadratic form in an asymptotically normal vector, so it is $$\chi^2$$ with $$k$$ degrees of freedom:

$$
W_n = n(\hat\beta - \beta_0)'\hat V^{-1}(\hat\beta - \beta_0)\xrightarrow{d}\chi^2_k.
$$

**Testing $$p$$ restrictions $$h(\beta) = 0$$, where $$h$$ maps $$\mathbb R^k$$ to $$\mathbb R^p$$.** By the delta method, with $$H = \partial h/\partial\beta'$$ a $$p\times k$$ matrix of rank $$p$$,

$$
\sqrt n\,h(\hat\beta)\xrightarrow{d}N(0,HVH')\ \text{under }H_0, \qquad W_n = n\,h(\hat\beta)'\big(\hat H\hat V\hat H'\big)^{-1}h(\hat\beta)\xrightarrow{d}\chi^2_p.
$$

Reject $$H_0$$ if $$W_n$$ exceeds the $$\chi^2_p$$ critical value at level $$1-\alpha$$. For linear restrictions $$R\beta = r$$, $$h(b) = Rb - r$$ and $$H = R$$, so $$W_n = n(R\hat\beta - r)'(R\hat VR')^{-1}(R\hat\beta - r)$$.

An alternative with the same limit distribution is the **distance test** (the GMM analogue of the likelihood-ratio test): re-estimate subject to the restrictions using the same $$\hat\Omega$$, and compare the minimised objectives, $$D = n[J(\text{restricted}) - J(\text{unrestricted})]$$, which is $$\chi^2_p$$ under $$H_0$$.

## Does the answer change if the data are not i.i.d.?

The proofs use the i.i.d. assumption only to apply the weak law and the central limit theorem. If observations are independent but not identically distributed, both theorems hold under the usual moment and Lindeberg conditions, with $$Q$$ and $$\Omega$$ replaced by the limits of their sample averages. If observations are dependent (clustered, spatial or serially correlated), the central limit theorem still holds under weak-dependence conditions, but $$\Omega$$ is no longer $$E[\varepsilon_i^2z_iz_i']$$ and must include the autocovariances or within-cluster covariances of $$z_i\varepsilon_i$$. The efficiency bound, the form of the estimator and the $$J$$-test keep the same shape with this new $$\Omega$$ (see Lecture Note 6).

# Past-Year Questions

## Final examination 2022, Question 2: GMM with homoskedastic and heteroskedastic errors

> **Question.** The model is $$y_i = x_i'\beta + \varepsilon_i$$ with $$x_i$$ ($$k\times1$$) endogenous, $$E[z_i\varepsilon_i] = 0$$, $$z_i$$ ($$l\times1$$) correlated with $$x_i$$, $$l > k$$, and $$E[\varepsilon_i^2\mid z_i] = \sigma^2$$. (a) Derive the GMM estimator and its variance. (b) How does the answer change if the errors are heteroskedastic? (c) Describe a test of $$p>1$$ restrictions.

**Solution.**

*(a) The estimator and its variance.* The moment condition is $$E[g(w_i,\beta)] = E[z_i(y_i - x_i'\beta)] = 0$$, which gives $$l$$ equations for $$k$$ unknowns. Since $$l > k$$, no $$b$$ sets the sample moments to zero exactly.

For a weighting matrix $$W_n$$ ($$l\times l$$, positive definite), minimise

$$
J_n(b) = \Big(\frac1n\sum_iz_i(y_i - x_i'b)\Big)'W_n\Big(\frac1n\sum_iz_i(y_i - x_i'b)\Big) = \frac1{n^2}(Z'y - Z'Xb)'W_n(Z'y - Z'Xb).
$$

The first-order condition is $$-2X'ZW_n(Z'y - Z'Xb) = 0$$, so $$X'ZW_nZ'Xb = X'ZW_nZ'y$$ and

$$
\hat\beta_{GMM} = (X'ZW_nZ'X)^{-1}X'ZW_nZ'y \quad\text{(Section 3.1)}.
$$

The efficient weight is $$\Omega^{-1}$$ with $$\Omega = E[\varepsilon^2zz']$$ (Section 5.1). With $$E[\varepsilon^2\mid z] = \sigma^2$$, $$\Omega = \sigma^2E[zz']$$, which is estimated by $$\sigma^2Z'Z/n$$, so $$W_n = (Z'Z)^{-1}$$ (the scalar $$\sigma^2$$ cancels), and

$$
\hat\beta_{GMM} = \big[X'Z(Z'Z)^{-1}Z'X\big]^{-1}X'Z(Z'Z)^{-1}Z'y = \hat\beta_{2SLS}.
$$

*Variance.* The sampling error is $$\hat\beta - \beta = [X'ZWZ'X]^{-1}X'ZWZ'\varepsilon$$. With $$Q = E[zx']$$ and $$Z'\varepsilon/\sqrt n\xrightarrow{d}N(0,\sigma^2E[zz'])$$,

$$
\sqrt n(\hat\beta - \beta)\xrightarrow{d}N\Big(0,\sigma^2\big[Q'(E[zz'])^{-1}Q\big]^{-1}\Big), \qquad \widehat{\operatorname{Var}}(\hat\beta) = \hat\sigma^2\big[X'Z(Z'Z)^{-1}Z'X\big]^{-1}, \quad \hat\sigma^2 = \frac1n\sum_i(y_i - x_i'\hat\beta)^2.
$$

The general sandwich $$(Q'WQ)^{-1}Q'W\Omega WQ(Q'WQ)^{-1}$$ collapses to the single term because $$W$$ is proportional to $$\Omega^{-1}$$ (Section 5.1).

*(b) Heteroskedasticity.* If $$E[\varepsilon_i^2\mid z_i] = \sigma_i^2$$ varies, $$\Omega = E[\varepsilon_i^2z_iz_i']$$ is not $$\sigma^2E[zz']$$, so the efficient weight is $$\Omega^{-1}$$, estimated in two steps.

1. Estimate $$\tilde\beta$$ by GMM with $$W = I$$ (or by 2SLS) and compute $$\tilde\varepsilon_i = y_i - x_i'\tilde\beta$$.
2. Form $$\hat\Omega = \frac1n\sum_i\tilde\varepsilon_i^2z_iz_i'$$ and use $$W = \hat\Omega^{-1}$$:

$$
\hat\beta_{GMM} = \big(X'Z\hat\Omega^{-1}Z'X\big)^{-1}X'Z\hat\Omega^{-1}Z'y, \qquad \widehat{\operatorname{Avar}} = \frac1n\big(\hat Q'\hat\Omega^{-1}\hat Q\big)^{-1}.
$$

This estimator is asymptotically efficient because $$\hat\Omega\xrightarrow{p}\Omega$$ and the bound $$(Q'\Omega^{-1}Q)^{-1}$$ is attained (Section 5.1).

*(c) Testing $$p > 1$$ restrictions.* The hypotheses are $$H_0: h(\beta) = 0$$, with $$h$$ mapping $$\mathbb R^k$$ to $$\mathbb R^p$$, against $$H_1: h(\beta)\ne0$$. For linear restrictions $$h(\beta) = R\beta - r$$. The assumptions are i.i.d. data, correct specification, the conditions of Section 4 so that $$\sqrt n(\hat\beta - \beta)\xrightarrow{d}N(0,V)$$, a consistent $$\hat V$$, and $$H = \partial h/\partial\beta'$$ of full row rank $$p$$.

1. Estimate the model (efficient GMM from part (b), or 2SLS under homoskedasticity) to obtain $$\hat\beta$$ and $$\hat V$$.
2. Under $$H_0$$, the delta method gives $$\sqrt n\,h(\hat\beta)\xrightarrow{d}N(0,HVH')$$, where $$H$$ is the $$p\times k$$ derivative matrix; estimate it by $$\hat H$$ evaluated at $$\hat\beta$$.
3. Form the Wald statistic, a quadratic form in an approximately normal vector: $$W_n = n\,h(\hat\beta)'(\hat H\hat V\hat H')^{-1}h(\hat\beta)\xrightarrow{d}\chi^2_p$$.
4. Reject $$H_0$$ at level $$\alpha$$ if $$W_n$$ exceeds the $$1-\alpha$$ quantile of $$\chi^2_p$$. For linear restrictions $$W_n = n(R\hat\beta - r)'(R\hat VR')^{-1}(R\hat\beta - r)$$.

The alternative is the distance test of Section 5.7.

> **Intuition.** Under homoskedasticity every moment has the same noise, so the weight reduces to the one that 2SLS uses. When noise differs across observations, moments from noisier observations should count for less, and the weighting matrix learns this from the residuals.

## Final examination 2023, Question 2: IV versus GMM

> **Question.** The model is $$Y = X\beta + \varepsilon$$ with $$X$$ endogenous, instruments $$Z$$ ($$n\times l$$), a small sample and homoskedastic errors. (a) Describe the IV and the GMM estimators. (b) Which would you prefer in a small sample? (c) How does the answer change in a large sample with suspected heteroskedasticity?

**Solution.**

*(a) The two estimators.* If $$l = k$$, the moment condition $$E[z_i\varepsilon_i] = 0$$ gives $$b_{IV} = (Z'X)^{-1}Z'Y$$. If $$l > k$$, $$Z'X$$ is not square, and the IV estimator uses the $$k$$ linear combinations $$\hat X = P_ZX$$ as instruments:

$$
b_{IV} = (\hat X'X)^{-1}\hat X'Y = \big[X'Z(Z'Z)^{-1}Z'X\big]^{-1}X'Z(Z'Z)^{-1}Z'Y = b_{2SLS}.
$$

The GMM estimator is derived in Section 3.1: with weight $$W_n$$, $$\hat\beta_{GMM} = (X'ZW_nZ'X)^{-1}X'ZW_nZ'Y$$. Under homoskedasticity $$\Omega = \sigma^2E[zz']$$, the optimal weight is proportional to $$(Z'Z)^{-1}$$, and

$$
\hat\beta_{GMM} = \big[X'Z(Z'Z)^{-1}Z'X\big]^{-1}X'Z(Z'Z)^{-1}Z'Y = b_{2SLS}, \qquad \operatorname{Var}\approx\sigma^2\big[X'Z(Z'Z)^{-1}Z'X\big]^{-1}.
$$

So with homoskedastic errors efficient GMM is 2SLS, and with $$l = k$$ both equal $$(Z'X)^{-1}Z'Y$$.

*(b) Small sample without heteroskedasticity: prefer 2SLS.*

*Expected value.* All these estimators are consistent but, because $$X$$ is endogenous, none is unbiased in a finite sample. The finite-sample bias runs towards the OLS bias, and it is larger when instruments are weak and when there are many instruments relative to $$n$$. Two-step efficient GMM is typically more biased than 2SLS in small samples, because its weighting matrix $$\hat\Omega$$ is estimated from the same data and is correlated with the moment conditions it weights.

*Variance.* Under homoskedasticity 2SLS has the smallest asymptotic variance, $$\sigma^2[X'P_ZX]^{-1}$$, among all IV and GMM estimators that use these instruments (Section 5.1). Two-step efficient GMM has the same asymptotic variance, but estimates $$l(l+1)/2$$ distinct elements of $$\Omega$$, which adds sampling noise and typically inflates its finite-sample variance and distorts its standard errors. An IV estimator using only $$k$$ of the $$l$$ instruments, or a GMM estimator with another weight such as $$W = I$$, has larger variance, because the difference from the bound is positive semi-definite.

So 2SLS has the lowest variance and no extra bias from estimating a weight matrix, and nothing is gained from heteroskedasticity-robust machinery when errors are homoskedastic.

*(c) Large sample, suspected heteroskedasticity.* The answer changes. 2SLS is still consistent, but it is no longer efficient and its usual variance $$\sigma^2(X'P_ZX)^{-1}$$ is invalid. When $$E[\varepsilon^2\mid z]$$ varies, $$\Omega$$ is not proportional to $$E[zz']$$, and the efficient estimator is two-step GMM:

$$
\hat\beta_{GMM} = \big(X'Z\hat\Omega^{-1}Z'X\big)^{-1}X'Z\hat\Omega^{-1}Z'Y, \qquad \hat\Omega = \frac1n\sum_i\tilde\varepsilon_i^2z_iz_i', \qquad \operatorname{Avar} = \frac1n(Q'\Omega^{-1}Q)^{-1}.
$$

Its asymptotic variance $$(Q'\Omega^{-1}Q)^{-1}$$ is no larger than that of 2SLS, which is $$(Q'WQ)^{-1}Q'W\Omega WQ(Q'WQ)^{-1}$$ with $$W = (E[zz'])^{-1}$$, by the efficiency theorem (Section 5.1). The two are equal only if $$\Omega$$ is proportional to $$E[zz']$$ (homoskedasticity) or the model is exactly identified. The large sample makes $$\hat\Omega$$ reliable, so the finite-sample concerns of part (b) fade. Therefore, in a large sample with heteroskedasticity, **prefer efficient GMM**.

> **Intuition.** Efficient GMM pays for its flexibility by estimating more quantities. That price is worth paying only when the sample is large enough to estimate them well and when there is something (heteroskedasticity) for the extra flexibility to exploit.

## Final examination 2024, Question 3: efficient estimator with heteroskedasticity of unknown form

> **Question.** The model is $$Y = X\beta + \varepsilon$$ with $$X$$ endogenous, a large sample, instruments $$Z$$ ($$n\times l$$, $$l\ge k$$), and $$E[\varepsilon_i^2] = \sigma_i^2$$ of unknown form, so parametric feasible GLS or weighted least squares cannot be applied. (a) Derive the efficient estimator. (b) Derive its asymptotic variance.

**Solution.**

*(a) Derivation.*

**Step 1: moment condition.** $$E[z_i\varepsilon_i] = E[z_i(y_i - x_i'\beta)] = 0$$. Define $$\bar g(b) = Z'(Y - Xb)/n$$.

**Step 2: GMM for any weight.** Minimising $$J_n(b) = \bar g(b)'W_n\bar g(b)$$ gives $$\hat\beta(W_n) = (X'ZW_nZ'X)^{-1}X'ZW_nZ'Y$$ (Section 3.1), with $$\sqrt n(\hat\beta(W) - \beta)\xrightarrow{d}N\big(0,(Q'WQ)^{-1}Q'W\Omega WQ(Q'WQ)^{-1}\big)$$, where $$Q = E[zx']$$ and $$\Omega = E[\varepsilon^2zz']$$ (Section 4.2).

**Step 3: choose the weight that minimises the variance.** For every $$W$$, $$V_W - (Q'\Omega^{-1}Q)^{-1}$$ is positive semi-definite, with equality at $$W = \Omega^{-1}$$ (Section 5.1, using $$H'M_FH$$). So the efficient estimator uses $$W = \Omega^{-1}$$.

**Step 4: $$\Omega$$ is unknown, so use two steps.** First estimate by 2SLS ($$W = (Z'Z)^{-1}$$) to obtain $$\tilde\beta$$ and residuals $$\tilde\varepsilon_i = y_i - x_i'\tilde\beta$$. Then

$$
\hat\Omega = \frac1n\sum_{i=1}^n\tilde\varepsilon_i^2z_iz_i'\xrightarrow{p}\Omega, \qquad \hat\beta_{GMM} = \big(X'Z\hat\Omega^{-1}Z'X\big)^{-1}X'Z\hat\Omega^{-1}Z'Y.
$$

This needs no model for $$\sigma_i^2$$, because $$\hat\Omega$$ is built from products of residuals and instruments directly. It is efficient because $$\hat\Omega\xrightarrow{p}\Omega$$, so the weight converges to $$\Omega^{-1}$$. If $$l = k$$ it reduces to $$(Z'X)^{-1}Z'Y$$.

*(b) Asymptotic variance.* From $$\hat\beta - \beta = (X'ZWZ'X)^{-1}X'ZWZ'\varepsilon$$ with $$W = \hat\Omega^{-1}$$,

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\sqrt n(\hat\beta_{GMM} - \beta) = (\hat Q'\hat\Omega^{-1}\hat Q)^{-1}\hat Q'\hat\Omega^{-1}\dfrac1{\sqrt n}Z'\varepsilon$$, with $$\hat Q = Z'X/n\xrightarrow{p}Q$$ | Multiply by $$\sqrt n$$ and divide the sums by $$n$$. |
| $$\dfrac1{\sqrt n}Z'\varepsilon\xrightarrow{d}N(0,\Omega)$$ | Central limit theorem. |
| The leading factors converge to $$(Q'\Omega^{-1}Q)^{-1}Q'\Omega^{-1}$$ | Slutsky. |
| Variance $$= (Q'\Omega^{-1}Q)^{-1}Q'\Omega^{-1}\,\Omega\,\Omega^{-1}Q(Q'\Omega^{-1}Q)^{-1}$$ | Linear-map rule. |
| $$= (Q'\Omega^{-1}Q)^{-1}$$ | $$\Omega^{-1}\Omega\Omega^{-1} = \Omega^{-1}$$ and $$A^{-1}AA^{-1} = A^{-1}$$. |

Therefore

$$
\sqrt n(\hat\beta_{GMM} - \beta)\xrightarrow{d}N\big(0,(Q'\Omega^{-1}Q)^{-1}\big), \qquad \widehat{\operatorname{Avar}}(\hat\beta_{GMM}) = \Big(X'Z\Big[\sum_i\hat\varepsilon_i^2z_iz_i'\Big]^{-1}Z'X\Big)^{-1},
$$

where $$\hat\varepsilon_i = y_i - x_i'\hat\beta_{GMM}$$. This is the smallest asymptotic variance attainable with these instruments.

> **Intuition.** Without a model for the variance, the data themselves supply the weights: squared first-step residuals estimate how noisy each moment is.

## Final examination, undated paper, Question 1: wages, education and two instruments

> **Question.** Data on wages $$W$$, years of education $$E$$ and experience $$Exp$$. Education is suspected to be endogenous. The instruments are distance to the nearest college ($$Z_1$$) and parental education ($$Z_2$$). (a) State the properties of a valid instrument and discuss the two candidates. (b) Set up the GMM problem. (c) When is GMM more efficient than 2SLS?

**Solution.**

*(a) Valid instruments.*

1. **Relevance.** $$Z$$ is correlated with the endogenous regressor $$E$$ after controlling for the exogenous regressors (here experience): $$\operatorname{Cov}(Z,E\mid Exp)\ne0$$, which in matrix form is $$\operatorname{rank}E[zx'] = k$$ (the first-stage coefficient on $$Z$$ is non-zero).
2. **Exogeneity.** $$Z$$ is uncorrelated with the error in the wage equation: $$E[Z\varepsilon] = 0$$. This combines (i) $$Z$$ is as good as randomly assigned with respect to unobservables such as ability and (ii) the exclusion restriction, that $$Z$$ affects wages only through education.

Distance to the nearest college is relevant (greater distance raises the cost of college and lowers schooling) and plausibly exogenous, though families choose where to live and urban areas have both colleges and higher wages, so region or urban controls are advisable. Parental education is clearly relevant but more doubtful on exogeneity, because it is correlated with the child's ability, family wealth and networks, which affect wages directly (Lecture Note 4, Section 5.7).

*(b) The GMM problem.* The model is $$W_i = \beta_0 + \beta_1E_i + \beta_2Exp_i + \varepsilon_i$$, so $$x_i = (1,E_i,Exp_i)'$$ and $$k = 3$$. The constant and experience are exogenous and instrument themselves, so the instrument vector is $$z_i = (1,Exp_i,Z_{1i},Z_{2i})'$$ with $$l = 4$$. The model is overidentified by $$l - k = 1$$. The four moment conditions are

$$
E\begin{pmatrix}\varepsilon_i\\ Exp_i\,\varepsilon_i\\ Z_{1i}\,\varepsilon_i\\ Z_{2i}\,\varepsilon_i\end{pmatrix} = 0, \qquad \varepsilon_i = W_i - \beta_0 - \beta_1E_i - \beta_2Exp_i.
$$

The sample counterparts are the $$4\times1$$ vector $$\bar g(b) = \frac1n\sum_iz_i(W_i - x_i'b)$$. With four equations and three unknowns, no $$b$$ sets all four to zero, so GMM chooses $$b$$ to make them as small as possible:

$$
\hat\beta_{GMM} = \arg\min_b\bar g(b)'W_n\bar g(b) = (X'ZW_nZ'X)^{-1}X'ZW_nZ'W,
$$

where $$W_n$$ is a $$4\times4$$ positive definite weighting matrix (the weight is distinct from the wage vector $$W$$; it can be written $$A_n'A_n$$). Identification requires $$\operatorname{rank}E[zx'] = 3$$, which holds when at least one of $$Z_1$$ and $$Z_2$$ is relevant for $$E$$ given experience. The efficient weight is $$W_n = \hat\Omega^{-1}$$ with $$\hat\Omega = \frac1n\sum_i\tilde\varepsilon_i^2z_iz_i'$$, where the residuals come from a first-step estimate (Section 5.2). The extra moment condition provides a $$J$$-test with one degree of freedom of whether the two instruments are consistent with each other (Section 5.6).

*(c) When is GMM more efficient than 2SLS?* Efficient GMM and 2SLS both use all four moment conditions. They have the same asymptotic variance, $$[Q'(\sigma^2E[zz'])^{-1}Q]^{-1}$$, when the errors are homoskedastic, because the efficient weight is then proportional to $$(Z'Z)^{-1}$$ (Section 5.3). GMM is strictly more efficient when:

1. **The errors are heteroskedastic**: $$E[\varepsilon^2zz']$$ is not proportional to $$E[zz']$$. Here wage variance may depend on education, experience or distance. Then $$\Omega\ne\sigma^2E[zz']$$, the 2SLS weight is not optimal, and the efficient GMM variance $$(Q'\Omega^{-1}Q)^{-1}$$ is smaller than the 2SLS sandwich variance (Section 5.1).
2. **The model is overidentified** ($$l > k$$). With $$l = k$$, GMM, IV and 2SLS are numerically identical for any weight. Here $$l - k = 1$$, so there is room for a gain.
3. **The sample is large enough** to estimate the $$l(l+1)/2 = 10$$ distinct elements of $$\Omega$$ precisely. In small samples the noise in $$\hat\Omega$$ can make GMM worse than 2SLS.

> **Intuition.** With one extra instrument and uneven noise, GMM can weight the more reliable moments more heavily. 2SLS cannot, because it uses weights that are only optimal when all moments are equally noisy.

## Final examination, undated paper, Question 2: measurement error

> **Question.** The true model is $$y = X^*\beta + u$$ and the observed regressor is $$X = X^* + V$$, with $$E[u\mid X^*,V] = 0$$, $$E[V] = 0$$, $$E[V'X^*] = 0$$, $$E[V'u] = 0$$. (a) Show that OLS does not converge to $$\beta$$. (b) Find the efficient estimator when an instrument matrix $$Z$$ ($$n\times l$$, $$l>k$$) is available and errors are heteroskedastic.

**Solution.**

*(a) OLS is inconsistent.* This is the derivation of Lecture Note 4, Section 2.5. The model rewritten in terms of the observed regressor is $$y = X\beta + w$$ with $$w = u - V\beta$$, and with $$\Sigma_* = \operatorname{plim}X^{*\prime}X^*/n$$ and $$\Sigma_V = \operatorname{plim}V'V/n$$,

$$
\operatorname{plim}\frac{X'X}n = \Sigma_* + \Sigma_V, \qquad \operatorname{plim}\frac{X'w}n = -\Sigma_V\beta, \qquad \operatorname{plim}\,b = (\Sigma_* + \Sigma_V)^{-1}\Sigma_*\beta\ne\beta\ \text{ whenever }\Sigma_V\beta\ne0.
$$

With one regressor, $$\operatorname{plim}\,b = \beta\sigma_*^2/(\sigma_*^2 + \sigma_v^2)$$, smaller in absolute value than $$\beta$$ (attenuation towards zero). OLS is inconsistent, so a bigger sample does not help.

*(b) The efficient estimator.* The instrument must be correlated with the true regressor $$X^*$$ (relevance) and uncorrelated with both the structural error and the measurement error: $$E[z_iu_i] = 0$$ and $$E[z_iv_i'] = 0$$. With the composite error $$\varepsilon_i = u_i - v_i'\beta$$,

$$
E[z_i\varepsilon_i] = E[z_iu_i] - E[z_iv_i']\beta = 0,
$$

so the moment condition $$E[z_i(y_i - x_i'\beta)] = 0$$ holds in terms of the **observed** $$x_i$$. The matrix $$Q = E[z_ix_i'] = E[z_ix_i^{*\prime}]$$ because $$E[zv'] = 0$$, so the rank condition $$\operatorname{rank}Q = k$$ requires $$Z$$ to be relevant for the true regressor.

With heteroskedastic errors, $$\Omega = E[\varepsilon_i^2z_iz_i']$$ is not proportional to $$E[z_iz_i']$$ and 2SLS is inefficient. The efficient estimator is derived as follows.

1. **GMM with any weight.** Minimising $$\bar g(b)'W_n\bar g(b)$$ with $$\bar g(b) = Z'(y - Xb)/n$$ gives $$\hat\beta(W_n) = (X'ZW_nZ'X)^{-1}X'ZW_nZ'y$$, with asymptotic variance $$(Q'WQ)^{-1}Q'W\Omega WQ(Q'WQ)^{-1}$$ (Section 4.2).
2. **Optimal weight.** For every $$W$$ this exceeds $$(Q'\Omega^{-1}Q)^{-1}$$ by a positive semi-definite matrix, with equality at $$W = \Omega^{-1}$$ (Section 5.1).
3. **Feasible version.** Estimate by 2SLS, compute the residuals $$\tilde\varepsilon_i = y_i - x_i'\tilde\beta$$ (these estimate $$\varepsilon_i = u_i - v_i'\beta$$, not $$u_i$$), form $$\hat\Omega = \frac1n\sum_i\tilde\varepsilon_i^2z_iz_i'$$ and compute $$\hat\beta_{GMM} = (X'Z\hat\Omega^{-1}Z'X)^{-1}X'Z\hat\Omega^{-1}Z'y$$.
4. **Asymptotic distribution.** From $$\hat\beta - \beta = (X'ZWZ'X)^{-1}X'ZWZ'\varepsilon$$, the central limit theorem for $$Z'\varepsilon/\sqrt n$$ with variance $$\Omega$$, and Slutsky,

$$
\sqrt n(\hat\beta_{GMM} - \beta)\xrightarrow{d}N\big(0,(Q'\Omega^{-1}Q)^{-1}\big), \qquad \widehat{\operatorname{Avar}} = \Big(X'Z\Big[\sum_i\hat\varepsilon_i^2z_iz_i'\Big]^{-1}Z'X\Big)^{-1}.
$$

This estimator is consistent for $$\beta$$ even though OLS is not, and it is efficient among estimators that use these instruments. If $$l = k$$ it equals $$(Z'X)^{-1}Z'y$$, with variance $$Q^{-1}\Omega(Q')^{-1}$$.

> **Intuition.** A second noisy measurement of the same underlying variable, or any variable that moves the true regressor but not the noise, breaks the link between the observed regressor and the error. The moment condition is then written in terms of what is observed, and the same GMM machinery applies.

# Summary {-}

GMM chooses $$b$$ to minimise $$\bar g(b)'W_n\bar g(b)$$, where $$\bar g$$ is the sample average of the moment function. In the linear model $$\hat\beta_{GMM} = (X'ZW_nZ'X)^{-1}X'ZW_nZ'y$$ and the sampling error is $$(X'ZW_nZ'X)^{-1}X'ZW_nZ'\varepsilon$$. The estimator is consistent when $$E[z_i\varepsilon_i] = 0$$ and $$\operatorname{rank}E[z_ix_i'] = k$$. Its asymptotic distribution is $$N(0,V)$$ with the sandwich $$V = (Q'WQ)^{-1}Q'W\Omega WQ(Q'WQ)^{-1}$$, and the general case follows from the mean value expansion of the first-order condition. When $$l = k$$ the estimator is IV for every weight.

The variance is smallest, equal to $$(Q'\Omega^{-1}Q)^{-1}$$, when $$W = \Omega^{-1}$$, which is proved by writing $$V_W - (Q'\Omega^{-1}Q)^{-1} = (M_FH)'(M_FH)$$. $$\Omega$$ is estimated in a first step by $$\frac1n\sum\tilde\varepsilon_i^2z_iz_i'$$. Under homoskedasticity the efficient weight is $$(Z'Z)^{-1}$$ and efficient GMM is 2SLS; under heteroskedasticity of unknown form two-step GMM is strictly more efficient in large samples, but may be worse than 2SLS in small ones because $$\hat\Omega$$ has $$l(l+1)/2$$ elements. The $$J$$-statistic $$n\bar g(\hat\beta)'\hat\Omega^{-1}\bar g(\hat\beta)$$ is $$\chi^2_{l-k}$$ and tests whether the instruments agree with each other. Hypotheses about $$\beta$$ are tested by Wald statistics built from the delta method, or by the distance test.
