---
layout: single
title: "Note 2 Large Sample Theory for OLS"
date: 2026-12-06
subject: "Econometrics I"
toc: true
wide: true
order: 2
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

This section lists the results used later without proof. Notation follows Lecture Note 1: $$n$$ is the sample size, $$k$$ the number of regressors, $$i = 1,\dots,n$$ labels the observation, and $$x_i$$ is the $$k\times 1$$ vector of regressors of observation $$i$$, so that $$X'X = \sum_{i=1}^n x_ix_i'$$ and $$X'\varepsilon = \sum_{i=1}^n x_i\varepsilon_i$$.

## Inequalities and approximation results

| Result | Meaning | Used in |
|:--------------------------|:-----------------------------------|:------------|
| Markov inequality: $$\Pr(\vert a\vert  \ge c) \le E[a^2]/c^2$$ for $$c > 0$$ | The probability that a variable is far from zero is bounded by its second moment. | 2.2, 2.4 |
| Chebyshev inequality: $$\Pr(\vert a - E[a]\vert  \ge c) \le \operatorname{Var}(a)/c^2$$ | The same bound applied to the deviation from the mean. | 2.2, 2.4 |
| Cauchy-Schwarz inequality: $$E\vert a\,c\vert  \le \sqrt{E[a^2]\,E[c^2]}$$ | If two variables have finite second moments, their product has a finite mean. | 3.1 |
| Variance of a sum of independent variables: $$\operatorname{Var}\big(\sum_i a_i\big) = \sum_i\operatorname{Var}(a_i)$$ | Covariances vanish under independence. | 2.4 |
| Mean value theorem: $$h(\hat\theta) - h(\theta) = H(\tilde\theta)(\hat\theta - \theta)$$ for some $$\tilde\theta$$ between $$\hat\theta$$ and $$\theta$$ | A differentiable function changes by its slope at an intermediate point times the change in its argument. | 3.5 |
| Law of iterated expectations and variance decomposition | See Lecture Note 1, Section 1. | 3.1, 3.2 |
| $$\operatorname{tr}$$, idempotent matrices, $$e = M\varepsilon$$, $$e'e = \varepsilon'M\varepsilon$$ | See Lecture Note 1, Sections 2.3 and 3.4. | 3.3 |
| If $$w \sim N(0, S)$$ is a $$q\times 1$$ vector with $$S$$ non-singular, then $$w'S^{-1}w \sim \chi^2_q$$ | The quadratic form of a normal vector in its own inverse variance. | 3.4, 3.5 |
| If $$w \sim N(0,S)$$ then $$Aw \sim N(0, ASA')$$ for a constant matrix $$A$$ | A linear map of a normal vector is normal. | 3.2 |

## Why the limit is taken with $$\sqrt{n}$$

The variance of an average of $$n$$ independent terms is of order $$1/n$$, so the average itself collapses to a point. To see a non-degenerate distribution the deviation must be multiplied by a factor that cancels the shrinkage. Since the standard deviation shrinks like $$1/\sqrt{n}$$, the factor is $$\sqrt{n}$$. This is why consistency is a statement about $$b - \beta$$ and asymptotic normality is a statement about $$\sqrt n(b - \beta)$$.

# Convergence Concepts

## Convergence in probability

A sequence of random variables $$a_n$$ **converges in probability** to the constant $$c$$ if, for every $$\eta > 0$$,

$$
\Pr\big(\vert a_n - c\vert  > \eta\big) \to 0 \quad\text{as } n \to \infty .
$$

Write $$\operatorname{plim}\, a_n = c$$. The probability mass of $$a_n$$ concentrates in an arbitrarily small neighbourhood of $$c$$.

## Convergence in mean square

If $$E[a_n] \to c$$ and $$\operatorname{Var}(a_n) \to 0$$, then $$a_n$$ **converges in mean square** to $$c$$. This implies convergence in probability.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$E[(a_n - c)^2] = \operatorname{Var}(a_n) + (E[a_n] - c)^2$$ | Mean squared error equals variance plus squared bias. |
| $$E[(a_n - c)^2] \to 0$$ | Both terms tend to zero by assumption. |
| $$\Pr(\vert a_n - c\vert  > \eta) \le E[(a_n - c)^2]/\eta^2$$ | Markov inequality applied to $$a_n - c$$. |
| $$\Pr(\vert a_n - c\vert  > \eta) \to 0$$ | The bound tends to zero for every $$\eta > 0$$. |

The converse is false: a variable can converge in probability while its mean square does not converge, because convergence in probability ignores rare, very large values. Mean-square convergence is the route used in every consistency proof below.

## Rules for probability limits

If $$\operatorname{plim}\, a_n = c$$ and $$\operatorname{plim}\, d_n = d$$, then:

1. &#8203;$$\operatorname{plim}(a_n + d_n) = c + d$$.
2. &#8203;$$\operatorname{plim}(a_nd_n) = cd$$.
3. &#8203;$$\operatorname{plim}(a_n/d_n) = c/d$$ when $$d \ne 0$$.
4. &#8203;$$\operatorname{plim}\, g(a_n) = g(c)$$ for any function $$g$$ that is continuous at $$c$$ (the continuous mapping theorem).
5. For matrices, $$\operatorname{plim}\, A_n^{-1} = (\operatorname{plim}\, A_n)^{-1}$$ whenever the limit is invertible, because matrix inversion is continuous at an invertible matrix.

## The weak law of large numbers

**Statement.** If $$a_1,\dots,a_n$$ is an i.i.d. sample with mean $$\mu$$ and finite variance $$\sigma^2$$, then the sample mean $$\bar a_n = \frac1n\sum_{i}a_i$$ converges in probability to $$\mu$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$E[\bar a_n] = \frac1n\sum_i E[a_i] = \mu$$ | Linearity of expectation. |
| $$\operatorname{Var}(\bar a_n) = \frac1{n^2}\sum_i\operatorname{Var}(a_i)$$ | Independence: covariances are zero. |
| $$= \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}$$ | $$n$$ identical variances. |
| $$\sigma^2/n \to 0$$ | $$\sigma^2$$ is finite. |
| $$\bar a_n \to \mu$$ in mean square, hence in probability | Section 2.2. |

Chebyshev gives the same result directly: $$\Pr(\vert \bar a_n - \mu\vert  > \eta) \le \sigma^2/(n\eta^2) \to 0$$.

> **Intuition.** Averaging cancels independent noise. The standard deviation of an average falls like $$1/\sqrt{n}$$, so with enough observations the average is almost certainly close to the population mean.

> **Remark.** The finite-variance condition is sufficient, not necessary. A finite mean alone is enough for the law (Khinchine's theorem), but the proof is longer. In regression applications the averages are of products such as $$x_ix_i'$$ and $$x_i\varepsilon_i$$, which have finite means when $$x_i$$ and $$\varepsilon_i$$ have finite second moments, by the Cauchy-Schwarz inequality.

## Convergence in distribution and Slutsky's theorem

The variable $$a_n$$ **converges in distribution** to $$a$$ if its cumulative distribution function converges to that of $$a$$ at every continuity point. Convergence in probability implies convergence in distribution; the converse holds only when the limit is a constant.

**Slutsky's theorem.** If $$a_n \xrightarrow{d} a$$ and $$\operatorname{plim}\, d_n = c$$ (a constant), then:

1. &#8203;$$a_n + d_n \xrightarrow{d} a + c$$.
2. &#8203;$$d_na_n \xrightarrow{d} ca$$.
3. &#8203;$$a_n/d_n \xrightarrow{d} a/c$$ when $$c \ne 0$$.

The same holds for vectors and matrices. A continuous function of $$a_n$$ converges in distribution to the same function of $$a$$. In particular, if $$A_n \xrightarrow{p} A$$ and $$w_n \xrightarrow{d} w \sim N(0, S)$$, then $$A_nw_n \xrightarrow{d} Aw \sim N(0, ASA')$$.

## The central limit theorem

**Statement.** If $$a_1,\dots,a_n$$ are i.i.d. with mean $$\mu$$ and variance $$\sigma^2$$, then

$$
\sqrt n(\bar a_n - \mu) \xrightarrow{d} N(0, \sigma^2).
$$

For vectors the same holds with the variance matrix in place of $$\sigma^2$$. When the observations are independent but not identically distributed, the same conclusion holds under Lindeberg-type conditions, with $$\sigma^2$$ replaced by the limit of the average variance.

> **Intuition.** The distribution of the average, once centred and scaled by $$\sqrt n$$, looks normal whatever the shape of the distribution of a single observation. This is why tests based on the normal distribution are valid in large samples without assuming normal errors.

## Convergence of a sequence that is scaled by $$\sqrt{n}$$

If $$\sqrt n(\hat\theta - \theta) \xrightarrow{d} N(0, V)$$, then $$\hat\theta$$ is consistent.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\hat\theta - \theta = n^{-1/2}\cdot\sqrt n(\hat\theta - \theta)$$ | Rewrite. |
| $$n^{-1/2} \to 0$$ and $$\sqrt n(\hat\theta - \theta) \xrightarrow{d} N(0,V)$$ | Assumption. |
| $$\hat\theta - \theta \xrightarrow{d} 0\cdot N(0, V) = 0$$ | Slutsky, part 2. |
| $$\operatorname{plim}\,\hat\theta = \theta$$ | Convergence in distribution to a constant is convergence in probability. |

**Asymptotic variance.** If $$\sqrt n(\hat\theta - \theta) \xrightarrow{d} N(0, V)$$, then in large samples $$\hat\theta$$ is approximately $$N(\theta, V/n)$$. The matrix $$V/n$$ is the asymptotic variance of $$\hat\theta$$, written $$\operatorname{Asy.Var}[\hat\theta]$$. Always check whether a question refers to $$V$$ or to $$V/n$$.

# Asymptotic Theory for OLS

The assumptions used in this section are as follows.

1. A1 and A2 of Lecture Note 1.
2. The pairs $$(x_i, \varepsilon_i)$$ are independent across $$i$$.
3. &#8203;$$E[\varepsilon_i\mid x_i] = 0$$. This weak exogeneity is enough; it is weaker than A3, which conditions on the whole matrix $$X$$.
4. &#8203;$$\operatorname{Var}(\varepsilon_i\mid x_i) = \sigma^2$$.
5. &#8203;$$\operatorname{plim} X'X/n = Q$$, a finite positive definite matrix.

## Consistency of OLS

**Step 1: write the sampling error as an average.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b = \beta + (X'X)^{-1}X'\varepsilon$$ | Lecture Note 1, Section 3.1. |
| $$b - \beta = \Big(\dfrac{X'X}{n}\Big)^{-1}\dfrac{X'\varepsilon}{n}$$ | Divide $$X'X$$ and $$X'\varepsilon$$ both by $$n$$; the factors of $$n$$ cancel. |
| $$\dfrac{X'\varepsilon}{n} = \dfrac1n\sum_{i=1}^nx_i\varepsilon_i = \bar w$$, where $$w_i = x_i\varepsilon_i$$ | $$w_i$$ is a $$k\times 1$$ vector; $$\bar w$$ is its sample average. |

**Step 2: the mean of $$\bar w$$.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$E[w_i] = E_x\big[x_iE[\varepsilon_i\mid x_i]\big]$$ | Law of iterated expectations; $$x_i$$ is a function of the conditioning variable. |
| $$= 0$$ | Assumption 3. |
| $$E[\bar w] = 0$$ | Average of zero means. |

**Step 3: the variance of $$\bar w$$.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{Var}[\bar w\mid X] = \dfrac1{n^2}X'E[\varepsilon\varepsilon'\mid X]X$$ | $$\bar w = X'\varepsilon/n$$ and $$\operatorname{Var}(Ay) = A\operatorname{Var}(y)A'$$. |
| $$= \dfrac1{n^2}X'(\sigma^2I)X = \dfrac{\sigma^2}{n}\cdot\dfrac{X'X}{n}$$ | Assumption 4 and independence across $$i$$. |
| $$\operatorname{Var}[\bar w] = \dfrac{\sigma^2}{n}E\Big[\dfrac{X'X}{n}\Big]$$ | Variance decomposition; the mean $$E[\bar w\mid X]$$ is the constant zero. |
| $$\operatorname{Var}[\bar w] \to 0\cdot Q = 0$$ | $$E[X'X/n]$$ tends to the finite matrix $$Q$$ and the leading factor $$1/n$$ tends to zero. |

**Step 4: combine.** The mean is zero and the variance tends to zero, so $$\bar w \to 0$$ in mean square, hence $$\operatorname{plim} X'\varepsilon/n = 0$$. By the rules of Section 2.3,

$$
\operatorname{plim}\, b = \beta + Q^{-1}\cdot 0 = \beta .
$$

OLS is consistent. What was not needed: no distribution for $$X$$ (it may be any mixture of fixed and random regressors generated independently of $$\varepsilon$$) and no normality of $$\varepsilon$$.

> **Intuition.** The sampling error is the product of a matrix that settles down to a constant and an average of terms with mean zero. The average of mean-zero terms is driven to zero by the law of large numbers, and so the whole error vanishes.

> **Remark.** The only assumption doing economic work is $$E[x_i\varepsilon_i] = 0$$. If it fails, $$\operatorname{plim}\,X'\varepsilon/n = E[x_i\varepsilon_i] \ne 0$$ and $$\operatorname{plim}\,b = \beta + Q^{-1}E[x_i\varepsilon_i]$$, which is the inconsistency studied in the note on endogeneity.

## Asymptotic normality of OLS

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\sqrt n(b - \beta) = \Big(\dfrac{X'X}{n}\Big)^{-1}\dfrac1{\sqrt n}X'\varepsilon$$ | Multiply the expression of Section 3.1 by $$\sqrt n$$. |
| $$\Big(\dfrac{X'X}{n}\Big)^{-1} \xrightarrow{p} Q^{-1}$$ | Assumption 5 and continuity of the inverse. |
| $$E[w_i] = 0$$ and $$\operatorname{Var}(w_i) = E\big[x_i\operatorname{Var}(\varepsilon_i\mid x_i)x_i'\big] = \sigma^2E[x_ix_i']$$ | $$w_i = x_i\varepsilon_i$$ and Assumption 4. |
| $$\dfrac1n\sum_i\operatorname{Var}(w_i) \to \sigma^2Q$$ | Average of $$\sigma^2E[x_ix_i']$$ tends to $$\sigma^2Q$$. |
| $$\dfrac1{\sqrt n}X'\varepsilon = \sqrt n(\bar w - E[\bar w]) \xrightarrow{d} N(0, \sigma^2Q)$$ | Central limit theorem, since $$E[\bar w] = 0$$. |
| $$\sqrt n(b - \beta) \xrightarrow{d} Q^{-1}N(0, \sigma^2Q)$$ | Slutsky, part 2. |
| $$= N\big(0, Q^{-1}(\sigma^2Q)Q^{-1}\big) = N(0, \sigma^2Q^{-1})$$ | A linear map of a normal vector; $$Q^{-1}QQ^{-1} = Q^{-1}$$. |

So, in large samples, $$b$$ is approximately $$N\big(\beta, (\sigma^2/n)Q^{-1}\big)$$ and $$\operatorname{Asy.Var}[b] = (\sigma^2/n)Q^{-1}$$. This holds for any distribution of $$\varepsilon$$ as long as the regressors are well behaved and observations are independent. Under A1 to A4, OLS is also asymptotically efficient among consistent, asymptotically normal estimators that use the same moment condition $$E[x_i\varepsilon_i] = 0$$.

*Limiting case.* With a constant only, $$Q = 1$$ and $$\sqrt n(\bar y - \mu) \xrightarrow{d} N(0,\sigma^2)$$, the central limit theorem itself.

> **Intuition.** In large samples the OLS estimator is a linear function of an average of independent mean-zero terms. Such an average is approximately normal whatever the error distribution, so the normal approximation is valid without assuming normal errors.

## Consistency of $$s^2$$ and the asymptotic $$t$$-test

**Consistency of $$s^2$$.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$s^2 = \dfrac{\varepsilon'M\varepsilon}{n-k}$$ | $$e'e = \varepsilon'M\varepsilon$$ (Lecture Note 1, Section 3.4). |
| $$= \dfrac{n}{n-k}\Big[\dfrac{\varepsilon'\varepsilon}{n} - \dfrac{\varepsilon'X}{n}\Big(\dfrac{X'X}{n}\Big)^{-1}\dfrac{X'\varepsilon}{n}\Big]$$ | Substitute $$M = I - X(X'X)^{-1}X'$$ and divide by $$n$$ inside and outside. |
| $$\dfrac{n}{n-k} \to 1$$ | $$k$$ is fixed. |
| $$\dfrac{\varepsilon'\varepsilon}{n} = \dfrac1n\sum_i\varepsilon_i^2 \xrightarrow{p} E[\varepsilon_i^2] = \sigma^2$$ | Weak law of large numbers. |
| $$\dfrac{\varepsilon'X}{n}\Big(\dfrac{X'X}{n}\Big)^{-1}\dfrac{X'\varepsilon}{n} \xrightarrow{p} 0\cdot Q^{-1}\cdot 0 = 0$$ | $$\operatorname{plim}X'\varepsilon/n = 0$$ (Section 3.1). |
| $$\operatorname{plim}\, s^2 = \sigma^2$$ | Rules of Section 2.3. |

The estimator of the asymptotic variance is therefore consistent for $$(\sigma^2/n)Q^{-1}$$:

$$
\widehat{\operatorname{Asy.Var}}[b] = s^2(X'X)^{-1} = \frac{s^2}{n}\Big(\frac{X'X}{n}\Big)^{-1}.
$$

**The $$t$$-statistic is asymptotically standard normal.** Let $$Q^{jj}$$ be the $$j$$-th diagonal element of $$Q^{-1}$$. Multiply and divide to write

$$
t_j = \frac{b_j - \beta_j}{\sqrt{s^2[(X'X)^{-1}]_{jj}}} = \underbrace{\frac{\sqrt n(b_j - \beta_j)}{\sqrt{\sigma^2Q^{jj}}}}_{\xrightarrow{d}\,N(0,1)} \times \underbrace{\frac{\sigma}{s}}_{\xrightarrow{p}\,1} \times \underbrace{\sqrt{\frac{Q^{jj}}{[(X'X/n)^{-1}]_{jj}}}}_{\xrightarrow{p}\,1}
$$

| Factor | Why it converges |
|:--------------------------|:----------------------------------------|
| First | Asymptotic normality (Section 3.2) gives $$\sqrt n(b_j - \beta_j)\xrightarrow{d}N(0, \sigma^2Q^{jj})$$, and dividing by its standard deviation gives $$N(0,1)$$. |
| Second | $$s^2$$ is consistent for $$\sigma^2$$ (above), and the square root is continuous. |
| Third | $$(X'X/n)^{-1}\to Q^{-1}$$, so its $$j$$-th diagonal element tends to $$Q^{jj}$$. |

By Slutsky, $$t_j \xrightarrow{d} N(0,1)$$. So $$b_j \pm z_{1-\alpha/2}\,\mathrm{se}(b_j)$$ is an approximate $$100(1-\alpha)\%$$ confidence interval, with $$z_{0.975} = 1.96$$ for 95 percent, valid without normal errors.

*Check.* The exact $$t_{n-k}$$ distribution of Lecture Note 1 tends to $$N(0,1)$$ as $$n - k \to\infty$$, so the two results agree when errors are normal.

## The Wald test of $$J$$ linear restrictions

From Lecture Note 1, Section 3.5, $$J\cdot F$$ equals the Wald statistic $$(Rb - q)'[s^2R(X'X)^{-1}R']^{-1}(Rb - q)$$. Under the null, $$\sqrt n(Rb - q) \xrightarrow{d} N(0, \sigma^2RQ^{-1}R')$$, so the quadratic form in its own inverse variance is asymptotically $$\chi^2_J$$. Replacing $$\sigma^2$$ and $$Q$$ by consistent estimates changes nothing, by Slutsky. Since the denominator $$s^2/\sigma^2$$ tends to one, $$JF \xrightarrow{d} \chi^2_J$$. In large samples reject $$H_0: R\beta = q$$ when the statistic exceeds the $$\chi^2_J$$ critical value.

## The delta method and non-linear hypotheses

Suppose $$\sqrt n(\hat\theta - \theta) \xrightarrow{d} N(0, V)$$ and $$h$$ is a differentiable function with $$J$$ components.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$h(\hat\theta) - h(\theta) = H(\tilde\theta)(\hat\theta - \theta)$$ | Mean value theorem, with $$H(\theta) = \partial h(\theta)/\partial\theta'$$ a $$J\times k$$ matrix and $$\tilde\theta$$ between $$\hat\theta$$ and $$\theta$$. |
| $$\tilde\theta \xrightarrow{p}\theta$$ and so $$H(\tilde\theta)\xrightarrow{p}H(\theta)$$ | $$\hat\theta$$ is consistent and $$\tilde\theta$$ lies between $$\hat\theta$$ and $$\theta$$; $$H$$ is continuous. |
| $$\sqrt n\big(h(\hat\theta) - h(\theta)\big) = H(\tilde\theta)\sqrt n(\hat\theta - \theta)$$ | Multiply by $$\sqrt n$$. |
| $$\xrightarrow{d} N\big(0, HVH'\big)$$ | Slutsky and the linear-map rule, with $$H = H(\theta)$$. |

For OLS, $$\hat\theta = b$$ and $$V = \sigma^2Q^{-1}$$, so the estimated variance of $$h(b)$$ is $$H(b)\,s^2(X'X)^{-1}H(b)'$$. To test the non-linear null $$H_0: h(\beta) = 0$$ with $$J$$ restrictions, use the Wald statistic

$$
W = h(b)'\Big[H(b)\,s^2(X'X)^{-1}H(b)'\Big]^{-1}h(b) \xrightarrow{d} \chi^2_J \quad\text{under } H_0. \tag{3.1}
$$

Reject when $$W$$ exceeds the $$\chi^2_J$$ critical value. A worked example is in Section 4.1.

> **Intuition.** Near the true value any smooth function is approximately a straight line, so its estimator inherits normality from $$\hat\theta$$, with the variance rescaled by the squared slope. The steeper the function, the more it amplifies estimation error.

> **Remark.** The Wald statistic for a non-linear hypothesis depends on how the hypothesis is written, because the function $$h$$ changes. The asymptotic distribution is the same for equivalent forms but finite-sample behaviour differs.

## Heteroskedastic errors

If $$\operatorname{Var}(\varepsilon_i\mid x_i) = \sigma_i^2$$ is not constant, the steps of Sections 3.1 and 3.2 change as follows. OLS remains unbiased and consistent, since neither proof used constant variance for the mean. The variance in Step 3 becomes $$\operatorname{Var}[b\mid X] = (X'X)^{-1}X'DX(X'X)^{-1}$$ with $$D = \operatorname{diag}(\sigma_i^2)$$, and the asymptotic variance becomes $$Q^{-1}\Omega Q^{-1}$$ with $$\Omega = \operatorname{plim}\,X'DX/n$$. The usual formula $$\sigma^2(X'X)^{-1}$$ is then wrong, and OLS is no longer efficient. The remedy is generalised least squares when $$D$$ is known up to its form, or OLS with heteroskedasticity-robust (White) standard errors when it is not (see the note on the generalised regression model).

## Does the answer change if the regressors are fixed or random?

If $$X$$ is fixed in repeated samples, the condition $$\operatorname{plim}X'X/n = Q$$ is a condition on a non-random sequence of matrices, and the sampling error $$b - \beta$$ depends only on $$\varepsilon$$. If $$X$$ is random and i.i.d., the condition follows from the law of large numbers with $$Q = E[x_ix_i']$$. The consistency and normality results are identical in both cases; only the justification of the limit of $$X'X/n$$ differs. If observations are independent but not identically distributed, the central limit theorem requires a Lindeberg condition, and the variance matrix is the limit of the average variance rather than the common variance.

# Past-Year Questions

## Mid-semester 2021, Question 3: testing a non-linear restriction

> **Question.** The model is $$Y_i = x_i'\beta + u_i$$ with $$E[x_iu_i] = 0$$ and $$k > 3$$ parameters. Test $$H_0: \beta_1/\beta_2 - \beta_2/\beta_3 = c$$ against $$H_1: \beta_1/\beta_2 - \beta_2/\beta_3 \ne c$$, where $$\beta_2$$ and $$\beta_3$$ are non-zero. (a) Construct the Wald statistic. (b) State its distribution under $$H_0$$. (c) State the decision rule. (d) Describe its behaviour under $$H_1$$.

**Solution.**

*(a) The Wald statistic.* Define $$g(\beta) = \beta_1/\beta_2 - \beta_2/\beta_3 - c$$, so that $$H_0$$ is $$g(\beta) = 0$$. Estimate $$\beta$$ by OLS, giving $$b$$, and its variance by $$\hat V = s^2(X'X)^{-1}$$. Because $$g$$ is non-linear, use the delta method of Section 3.5. The gradient is the row vector $$G(\beta) = \partial g/\partial\beta'$$. Its components are computed one at a time.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\dfrac{\partial g}{\partial\beta_1} = \dfrac1{\beta_2}$$ | Only the first term contains $$\beta_1$$. |
| $$\dfrac{\partial g}{\partial\beta_2} = -\dfrac{\beta_1}{\beta_2^2} - \dfrac1{\beta_3}$$ | $$\beta_2$$ appears in the denominator of the first term and the numerator of the second. |
| $$\dfrac{\partial g}{\partial\beta_3} = \dfrac{\beta_2}{\beta_3^2}$$ | $$\beta_3$$ is in the denominator of the second term, which carries a minus sign. |
| $$\dfrac{\partial g}{\partial\beta_l} = 0$$ for $$l \ge 4$$ | $$g$$ does not depend on those coefficients. |

So $$G(\beta) = \big(\tfrac1{\beta_2},\; -\tfrac{\beta_1}{\beta_2^2} - \tfrac1{\beta_3},\; \tfrac{\beta_2}{\beta_3^2},\; 0,\dots,0\big)$$. Evaluate it at $$b$$ to obtain $$\hat G$$. The statistic, a special case of (3.1) with $$J = 1$$, is

$$
W = \frac{\big(g(b)\big)^2}{\hat G\hat V\hat G'} = \frac{\big(b_1/b_2 - b_2/b_3 - c\big)^2}{\hat G\,s^2(X'X)^{-1}\hat G'}.
$$

The numerator is the squared distance of the estimated function from its hypothesised value. The denominator is the estimated variance of that function, a scalar.

*(b) Distribution under $$H_0$$.* With i.i.d. data and the usual moment conditions, $$\sqrt n(b - \beta) \xrightarrow{d} N(0, \sigma^2Q^{-1})$$ (Section 3.2). By the delta method, $$\sqrt n\big(g(b) - g(\beta)\big) \xrightarrow{d} N(0, G\sigma^2Q^{-1}G')$$. Under $$H_0$$, $$g(\beta) = 0$$, and replacing $$G$$, $$\sigma^2$$ and $$Q$$ by consistent estimators changes nothing asymptotically (Slutsky). So $$g(b)/\mathrm{se}(g(b)) \xrightarrow{d} N(0,1)$$ and its square $$W \xrightarrow{d} \chi^2_1$$, where 1 is the number of restrictions.

*(c) Decision rule.* Reject $$H_0$$ at level $$\alpha$$ if $$W$$ exceeds the $$\chi^2_1$$ critical value at $$1 - \alpha$$ (3.84 at 5 percent). Equivalently, reject if $$\vert g(b)/\mathrm{se}(g(b))\vert $$ exceeds $$z_{1-\alpha/2} = 1.96$$. The two rules agree because $$W$$ is the square of the $$z$$ statistic and $$1.96^2 = 3.84$$.

*(d) Behaviour under $$H_1$$.* Suppose $$g(\beta) = \delta \ne 0$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$g(b) \xrightarrow{p} \delta$$ | Continuous mapping theorem; $$b$$ is consistent. |
| $$\hat G\hat V\hat G' = O(1/n)$$ | $$\hat V = s^2(X'X)^{-1} = \tfrac1n s^2(X'X/n)^{-1}$$. |
| $$W = n\cdot\dfrac{g(b)^2}{n\,\hat G\hat V\hat G'}$$ | Multiply and divide by $$n$$. |
| $$n\,\hat G\hat V\hat G'$$ converges to a finite positive constant | It is the estimated asymptotic variance of $$\sqrt n\,g(b)$$. |
| $$W \xrightarrow{p}\infty$$ | $$g(b)^2 \to \delta^2 > 0$$ while the denominator stays bounded, so $$W$$ grows at rate $$n$$. |

The probability of rejection tends to one as $$n$$ grows: the test is consistent.

> **Intuition.** The statistic compares the estimated gap from the null value with the noise in that gap. If the null is true, the gap is pure noise and the ratio stays of order one. If it is false, the gap settles at a positive number while the noise shrinks, so the ratio grows without bound.

## Mid-semester 2023, Question 2: the asymptotic $$t$$-test

> **Question.** (a) Show that if $$\sqrt n(\hat\theta - \theta) \xrightarrow{d} N(0,\sigma^2)$$, then $$\operatorname{plim}\hat\theta = \theta$$. (b) Show that the $$t$$-statistic for an OLS coefficient is asymptotically standard normal, and state the confidence interval it implies.

**Solution.**

*(a)* This is the argument of Section 2.7. Write $$\hat\theta - \theta = n^{-1/2}\cdot\sqrt n(\hat\theta - \theta)$$. The first factor tends to zero and the second converges in distribution to $$N(0,\sigma^2)$$. By Slutsky the product converges in distribution to $$0\cdot N(0,\sigma^2) = 0$$, and convergence in distribution to a constant is convergence in probability. Hence $$\operatorname{plim}\hat\theta = \theta$$.

*(b)* For the OLS coefficient on regressor $$j$$, Section 3.2 shows that $$\sqrt n(b_j - \beta_j)/\sqrt{\sigma^2Q^{jj}} \xrightarrow{d} N(0,1)$$, where $$Q^{jj}$$ is the $$j$$-th diagonal element of $$Q^{-1}$$. Section 3.3 shows that the feasible statistic

$$
t_j = \frac{b_j - \beta_j}{\sqrt{s^2[(X'X)^{-1}]_{jj}}}
$$

also converges in distribution to $$N(0,1)$$, because $$s^2 \xrightarrow{p}\sigma^2$$ and $$(X'X/n)^{-1} \xrightarrow{p} Q^{-1}$$. The implied approximate $$100(1-\alpha)\%$$ confidence interval is $$b_j \pm z_{1-\alpha/2}\sqrt{s^2[(X'X)^{-1}]_{jj}}$$. Normal errors are not required.

> **Intuition.** The unknown variance is replaced by an estimate that converges to it, and a ratio of a normal variable to a quantity that tends to one is still normal in the limit.

## Mid-semester 2024, Question 3: the weak law of large numbers

> **Question.** Let $$x_1,\dots,x_n$$ be an i.i.d. sample with finite mean $$\mu$$ and finite variance $$\sigma^2$$. Show that $$\operatorname{plim}\bar x_n = \mu$$.

**Solution.** The proof is the one tabulated in Section 2.4. The sample mean satisfies $$E[\bar x_n] = \mu$$, and by independence

$$
E\big[(\bar x_n - \mu)^2\big] = \operatorname{Var}(\bar x_n) = \frac1{n^2}\sum_{i=1}^n\operatorname{Var}(x_i) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n} \to 0.
$$

So $$\bar x_n$$ converges to $$\mu$$ in mean square, and mean-square convergence implies convergence in probability (Section 2.2). The direct route uses Chebyshev: $$\Pr(\vert \bar x_n - \mu\vert  > \eta) \le \sigma^2/(n\eta^2) \to 0$$ for every $$\eta > 0$$. Hence $$\operatorname{plim}\bar x_n = \mu$$.

> **Intuition.** The spread of the sample mean shrinks in proportion to $$1/\sqrt n$$, so for any fixed tolerance the chance that the mean strays beyond it falls to zero.

## Mid-semester 2021, Question 2: consistency from asymptotic normality, and a weighted estimator

> **Question.** (a) Suppose $$\sqrt n(\hat\theta - \theta)\xrightarrow{d}N(0,\sigma^2)$$. Show that $$\operatorname{plim}\hat\theta = \theta$$. (b) For the model $$Y = X\beta + \varepsilon$$ with $$E[\varepsilon\mid X] = 0$$, $$E[\varepsilon\varepsilon'\mid X] = \sigma^2I$$ and a known symmetric $$n\times n$$ matrix $$W$$, is $$\hat\beta = (X'WX)^{-1}X'WY$$ consistent?

**Solution.**

*(a)* Write $$\hat\theta - \theta = n^{-1/2}\cdot\sqrt n(\hat\theta - \theta)$$. The first factor is the constant sequence $$1/\sqrt n\to0$$. The second converges in distribution to $$Z\sim N(0,\sigma^2)$$. By Slutsky the product converges in distribution to $$0\cdot Z = 0$$. Convergence in distribution to a constant implies convergence in probability to that constant, so $$\operatorname{plim}(\hat\theta - \theta) = 0$$, that is, $$\operatorname{plim}\hat\theta = \theta$$.

*(b)* Substituting $$Y = X\beta + \varepsilon$$ gives $$\hat\beta - \beta = (X'WX/n)^{-1}X'W\varepsilon/n$$. The estimator is consistent provided $$\operatorname{plim}X'WX/n = Q_W$$ exists and is invertible. A full-rank symmetric $$W$$ does not by itself guarantee that $$X'WX$$ is invertible (this is guaranteed if $$W$$ is positive definite), so this must be assumed.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$E[X'W\varepsilon/n\mid X] = X'WE[\varepsilon\mid X]/n = 0$$ | $$W$$ is known and may depend on $$X$$. |
| $$\operatorname{Var}\big[X'W\varepsilon/n\mid X\big] = \dfrac{\sigma^2}n\cdot\dfrac{X'W^2X}n$$ | $$\operatorname{Var}(A\varepsilon) = A\operatorname{Var}(\varepsilon)A'$$ with $$A = X'W/n$$ and $$W' = W$$. |
| $$\operatorname{Var}\big[X'W\varepsilon/n\big] = \dfrac{\sigma^2}nE\Big[\dfrac{X'W^2X}n\Big]\to0$$ | The conditional mean is zero, so the unconditional variance is the average of the conditional one; the expectation is finite under the moment conditions on $$X$$ and $$W$$. |
| $$\operatorname{plim}X'W\varepsilon/n = 0$$ | Mean zero and variance tending to zero give mean-square convergence. |
| $$\operatorname{plim}\hat\beta = \beta + Q_W^{-1}\cdot0 = \beta$$ | Slutsky. |

> **Intuition.** Any choice of weights that is fixed before looking at the errors leaves the estimator centred on the truth, and averaging washes the noise out. The weights affect precision, not correctness. The full distribution of this estimator is derived in Lecture Note 6, Section 7.2.

# Summary {-}

Convergence in probability means the probability of a deviation larger than any fixed tolerance tends to zero. Mean-square convergence (mean tends to the limit, variance tends to zero) implies it, via Markov's inequality. The weak law of large numbers follows because an average of independent variables has variance $$\sigma^2/n$$. The central limit theorem gives $$\sqrt n(\bar a_n - \mu)\xrightarrow{d}N(0,\sigma^2)$$, and Slutsky's theorem lets consistent estimators replace unknown constants without changing a limit distribution.

For OLS, $$b - \beta = (X'X/n)^{-1}(X'\varepsilon/n)$$. The second factor is an average of mean-zero terms with variance tending to zero, so $$b$$ is consistent whenever $$E[x_i\varepsilon_i] = 0$$. The central limit theorem gives $$\sqrt n(b - \beta)\xrightarrow{d}N(0,\sigma^2Q^{-1})$$. The estimator $$s^2$$ is consistent, so the $$t$$-statistic is asymptotically $$N(0,1)$$ and $$J$$ times the $$F$$ statistic is asymptotically $$\chi^2_J$$, without normal errors. The delta method gives $$\sqrt n(h(\hat\theta) - h(\theta))\xrightarrow{d}N(0,HVH')$$ and hence the Wald test of non-linear hypotheses, which is consistent because the statistic grows at rate $$n$$ under the alternative. If errors are heteroskedastic, OLS stays consistent but the variance becomes the sandwich $$Q^{-1}\Omega Q^{-1}$$.
