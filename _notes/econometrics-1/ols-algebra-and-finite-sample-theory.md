---
layout: single
title: "Note 1 OLS Algebra and Finite Sample Theory"
date: 2026-12-06
subject: "Econometrics I"
toc: true
wide: true
order: 1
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

This section lists every result that is used later without being derived. Each entry gives the formula, its meaning in one sentence, and the sections where it is used.

## Notation

Let $$n$$ be the number of observations and $$k$$ the number of regressors. The index $$i = 1,\dots,n$$ labels the observation (a person, firm or household). The index $$j = 1,\dots,k$$ labels the regressor (a column of $$X$$).

The symbol $$y$$ is the $$n \times 1$$ vector of the dependent variable. The symbol $$X$$ is the $$n \times k$$ matrix of regressors. The symbol $$\beta$$ is the $$k \times 1$$ vector of unknown coefficients. The symbol $$\varepsilon$$ is the $$n \times 1$$ vector of unobserved errors. The vector $$x_i'$$ is the $$i$$-th row of $$X$$. The symbol $$I_n$$ is the $$n \times n$$ identity matrix. The symbol $$\iota$$ is an $$n\times 1$$ column of ones.

## Matrix and probability results used without proof

| Result | Meaning | Used in |
|:--------------------------|:-----------------------------------|:------------|
| $$(AB)' = B'A'$$ and $$(AB)^{-1} = B^{-1}A^{-1}$$ | The transpose and the inverse of a product reverse the order of the factors. | 2.2, 2.4, 3.1, 3.3 |
| $$\operatorname{tr}(AB) = \operatorname{tr}(BA)$$ and $$\operatorname{tr}(A+B) = \operatorname{tr}(A) + \operatorname{tr}(B)$$ | The trace is the sum of the diagonal elements and is unchanged when the factors of a product are swapped. | 2.3, 3.4 |
| A scalar equals its own trace and its own transpose | A $$1 \times 1$$ matrix $$a$$ satisfies $$a = a' = \operatorname{tr}(a)$$. | 2.2, 3.4 |
| For an idempotent matrix $$A$$ ($$AA = A$$), $$\operatorname{rank}(A) = \operatorname{tr}(A)$$ | The trace of a projection counts the dimension of the space it projects onto. | 2.3, 3.4, 3.5 |
| $$A$$ is positive semi-definite if $$q'Aq \ge 0$$ for all $$q$$; positive definite if $$q'Aq > 0$$ for all $$q \neq 0$$ | A quadratic form that never goes negative. For any matrix $$D$$, $$DD'$$ is positive semi-definite because $$q'DD'q = (D'q)'(D'q) \ge 0$$. | 2.2, 3.3, 3.6 |
| If $$A$$ and $$B$$ are positive definite and $$A - B$$ is positive semi-definite, then $$B^{-1} - A^{-1}$$ is positive semi-definite | Inverting reverses the ordering of positive definite matrices. | 3.6 |
| $$E[Y] = E_X\big[E[Y \mid X]\big]$$ (law of iterated expectations) | The unconditional mean is the average of conditional means. | 3.1 |
| $$\operatorname{Var}(Y) = E_X[\operatorname{Var}(Y\mid X)] + \operatorname{Var}_X(E[Y\mid X])$$ (variance decomposition) | Total variance is the average conditional variance plus the variance of the conditional mean. | 2.1, 3.2 |
| $$\operatorname{Var}(Ay) = A\operatorname{Var}(y)A'$$ for a constant matrix $$A$$ | A linear transformation of a random vector transforms its variance matrix on both sides. | 3.2, 3.5 |
| A linear function of a normal vector is normal | If $$\varepsilon \sim N(0,\sigma^2 I)$$ then $$A\varepsilon \sim N(0, \sigma^2 AA')$$. | 3.5 |
| Jointly normal and uncorrelated implies independent | For jointly normal vectors, zero covariance is enough for independence. | 3.5 |
| If $$z \sim N(0, I_m)$$ and $$A$$ is symmetric idempotent, then $$z'Az \sim \chi^2_{\operatorname{rank}(A)}$$ | A quadratic form in standard normals, built from a projection, is chi-squared with the dimension of the projection. | 3.5 |
| $$t_{m} = N(0,1)/\sqrt{\chi^2_m/m}$$ and $$F_{J,m} = (\chi^2_J/J)/(\chi^2_m/m)$$ for independent numerator and denominator | Definitions of the $$t$$ and $$F$$ distributions. | 3.5 |
| $$\chi^2_J = m'V^{-1}m$$ if $$m \sim N(0, V)$$ with $$V$$ of full rank $$J$$ | The Wald (Mahalanobis) quadratic form of a normal vector. | 3.5 |

## Why a sum of squares, and what the first-order condition does

The ordinary least squares criterion adds the squares of the residuals. Squaring has two effects: positive and negative residuals do not cancel, and the criterion is a smooth quadratic function of the coefficients. A smooth quadratic function with a positive definite Hessian has exactly one minimum, and that minimum is found by setting the gradient to zero. This is the only calculus rule needed in Section 2.

The vector derivative rules used are, for a $$k\times 1$$ vector $$b$$, a $$k \times 1$$ constant vector $$a$$ and a symmetric $$k \times k$$ constant matrix $$A$$:

$$
\frac{\partial\, a'b}{\partial b} = a, \qquad \frac{\partial\, b'Ab}{\partial b} = 2Ab .
$$

The first says that the slope of a linear function is its coefficient vector. The second is the matrix version of $$\frac{d}{db}(ab^2) = 2ab$$. Both are used in Section 2.2.

# The Linear Regression Model and the OLS Estimator

## The model and its assumptions

The model is

$$
y = X\beta + \varepsilon . \tag{2.1}
$$

Each assumption is stated on its own line, with what it says and what it is used for.

**A1, linearity.** The relation $$y = X\beta + \varepsilon$$ is linear in the parameters $$\beta$$. It need not be linear in the underlying variables, because a column of $$X$$ may be a transformation such as $$\ln x$$ or $$x^2$$.

**A2, full rank.** The matrix $$X$$ has rank $$k$$. This means the columns of $$X$$ are linearly independent and $$n \ge k$$. With a constant and one regressor, A2 says the regressor takes at least two different values. A2 is what makes $$X'X$$ invertible.

**A3, exogeneity.** $$E[\varepsilon \mid X] = 0$$. Three consequences follow.

1. $$E[\varepsilon_i] = E_X\big[E[\varepsilon_i \mid X]\big] = 0$$ by the law of iterated expectations.
2. $$\operatorname{Cov}(\varepsilon_i, x_{jl}) = 0$$ for every regressor.
3. &#8203;$$E[y \mid X] = X\beta$$, so the model describes the conditional mean.

**A4, spherical errors.** $$E[\varepsilon\varepsilon' \mid X] = \sigma^2 I_n$$. This contains two statements.

1. &#8203;$$\operatorname{Var}(\varepsilon_i \mid X) = \sigma^2$$ for every $$i$$ (homoskedasticity).
2. &#8203;$$\operatorname{Cov}(\varepsilon_i, \varepsilon_j \mid X) = 0$$ for $$i \ne j$$ (no autocorrelation).

By the variance decomposition, $$\operatorname{Var}(\varepsilon) = E[\operatorname{Var}(\varepsilon \mid X)] + \operatorname{Var}(E[\varepsilon\mid X]) = \sigma^2 I_n + 0$$, so the unconditional variance is also $$\sigma^2 I_n$$.

**A5, data generation.** $$X$$ may be fixed in repeated samples or random. In either case it is generated by a mechanism unrelated to $$\varepsilon$$. This lets all moments be computed conditional on $$X$$.

**A6, normality.** $$\varepsilon \mid X \sim N(0, \sigma^2 I_n)$$. It is used only for the exact small-sample $$t$$ and $$F$$ tests of Section 3.5. Unbiasedness, the variance formula and the Gauss-Markov theorem do not need it.

> **Remark.** A3 is the substantive economic assumption: it says that nothing that influences $$y$$ and is left in $$\varepsilon$$ is correlated with the regressors. Section 3.6 shows what happens when it fails because of an omitted variable. The topic is developed in the note on endogeneity and instrumental variables.

## Deriving the OLS estimator

Let $$b$$ be a candidate coefficient vector. The residual vector is $$e(b) = y - Xb$$. OLS chooses $$b$$ to minimise the sum of squared residuals $$e'e$$.

**Step 1: expand the criterion.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$e'e = (y - Xb)'(y - Xb)$$ | Definition of the residual vector. |
| $$= y'y - y'Xb - b'X'y + b'X'Xb$$ | Multiply out, using $$(Xb)' = b'X'$$. |
| $$= y'y - 2b'X'y + b'X'Xb$$ | $$b'X'y$$ is a scalar, so it equals its transpose $$y'Xb$$. |

**Step 2: first-order condition.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\dfrac{\partial\, e'e}{\partial b} = -2X'y + 2X'Xb$$ | Vector derivative rules of Section 1.1 with $$a = X'y$$ and $$A = X'X$$ (symmetric). |
| $$-2X'y + 2X'Xb = 0$$ | First-order condition: the gradient is zero at a minimum. |
| $$X'Xb = X'y$$ | Divide by 2 and rearrange. These are the **normal equations**. |
| $$b = (X'X)^{-1}X'y$$ | Pre-multiply by $$(X'X)^{-1}$$, which exists by A2. |

**Step 3: second-order condition.** The Hessian (matrix of second derivatives) of $$e'e$$ is $$2X'X$$. Take any non-zero $$k \times 1$$ vector $$c$$ and define $$v = Xc$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$c'X'Xc = v'v = \sum_i v_i^2$$ | Definition of $$v$$. |
| $$\sum_i v_i^2 > 0$$ unless $$v = 0$$ | A sum of squares is positive unless every term is zero. |
| $$v = Xc = 0$$ with $$c \ne 0$$ would make the columns of $$X$$ linearly dependent | A linear combination of the columns with weights $$c$$ equals zero. |
| This contradicts A2, so $$c'X'Xc > 0$$ | A2 rules out dependent columns. |

Hence $$X'X$$ is positive definite, and $$b$$ is the unique minimiser.

**Algebraic properties.** Rewrite the normal equations as $$X'(y - Xb) = 0$$, that is,

$$
X'e = 0 . \tag{2.2}
$$

Every regressor is orthogonal to the residual vector. If the first column of $$X$$ is a column of ones $$\iota$$ (a constant), then three further facts follow from the first row of (2.2).

1. &#8203;$$\iota'e = \sum_i e_i = 0$$: the residuals sum to zero.
2. The fitted line passes through the sample means: $$\bar y = \bar x' b$$, because $$\iota'y = \iota'Xb + \iota'e = \iota'Xb$$ and dividing by $$n$$ gives the means.
3. The mean of the fitted values $$\hat y = Xb$$ equals the mean of $$y$$, because $$\iota'\hat y = \iota'Xb = \iota' y$$.

If all regressors are mutually orthogonal, $$X'X$$ is diagonal and each multiple-regression slope equals the slope from the corresponding simple regression.

> **Intuition.** The minimiser makes the residual vector perpendicular to every column of $$X$$. Geometrically, $$Xb$$ is the point in the space spanned by the columns of $$X$$ that is closest to $$y$$, and the shortest distance to a plane is along a line perpendicular to it. Section 2.3 makes this precise.

*Numerical check.* Take $$n = 3$$, $$X = (1,1,1)'$$ (a constant only) and $$y = (1,2,6)'$$. Then $$X'X = 3$$, $$X'y = 9$$, $$b = 3 = \bar y$$, and $$e = (-2,-1,3)'$$ satisfies $$X'e = 0$$. The OLS estimator of a constant is the sample mean, as it should be.

## Projection and residual-maker matrices

Define two $$n\times n$$ matrices:

$$
P = X(X'X)^{-1}X', \qquad M = I_n - P . \tag{2.3}
$$

Then $$\hat y = Xb = Py$$ (the matrix $$P$$ projects $$y$$ onto the column space of $$X$$) and $$e = y - Xb = My$$ (the matrix $$M$$ is the residual maker).

**Properties.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$P' = [X(X'X)^{-1}X']' = X(X'X)^{-1}X' = P$$ | $$(AB)' = B'A'$$ and $$X'X$$ is symmetric, so its inverse is symmetric. $$P$$ is symmetric. |
| $$M' = I - P' = M$$ | $$I$$ and $$P$$ are symmetric. |
| $$PP = X(X'X)^{-1}X'X(X'X)^{-1}X'$$ | Definition of $$P$$ twice. |
| $$\;\;= X(X'X)^{-1}X' = P$$ | $$X'X(X'X)^{-1} = I$$. $$P$$ is idempotent. |
| $$MM = I - 2P + PP = I - P = M$$ | Expand, then use $$PP = P$$. $$M$$ is idempotent. |
| $$PX = X(X'X)^{-1}X'X = X$$ | $$X'X$$ cancels with its inverse. |
| $$MX = X - PX = 0$$ | Previous line. |
| $$PM = P - PP = 0$$ | Idempotency of $$P$$. |

Because $$PM = 0$$, the two pieces of $$y = Py + My = \hat y + e$$ are orthogonal.

**Sum of squared residuals.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$e'e = (My)'(My) = y'M'My$$ | Definition of $$e$$ and $$(AB)' = B'A'$$. |
| $$= y'My$$ | $$M' = M$$ and $$MM = M$$. |
| $$= y'e$$ | $$e = My$$. |
| $$= y'y - y'Xb = y'y - b'X'Xb$$ | $$e = y - Xb$$ and $$X'e = 0$$ gives $$b'X'e = 0$$. |

**Traces and degrees of freedom.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{tr}(P) = \operatorname{tr}\big(X(X'X)^{-1}X'\big)$$ | Definition. |
| $$= \operatorname{tr}\big((X'X)^{-1}X'X\big)$$ | $$\operatorname{tr}(AB) = \operatorname{tr}(BA)$$ with $$A = X$$ and $$B = (X'X)^{-1}X'$$. |
| $$= \operatorname{tr}(I_k) = k$$ | $$(X'X)^{-1}X'X = I_k$$. |
| $$\operatorname{tr}(M) = \operatorname{tr}(I_n) - \operatorname{tr}(P) = n - k$$ | Linearity of the trace. |

For idempotent matrices rank equals trace, so $$\operatorname{rank}(P) = k$$ and $$\operatorname{rank}(M) = n-k$$. These are the degrees of freedom of the fit and of the residuals.

> **Intuition.** $$P$$ casts the shadow of $$y$$ on the plane spanned by the regressors. The shadow is the fitted value and the gap between $$y$$ and its shadow is the residual. The residual lives in an $$(n-k)$$-dimensional space, which is why only $$n-k$$ residuals are free and why $$e'e$$ is divided by $$n-k$$ in Section 3.4.

## Partitioned regression and the Frisch-Waugh-Lovell theorem

Partition the regressors as $$X = [X_1\; X_2]$$, with $$X_1$$ of size $$n \times k_1$$ and $$X_2$$ of size $$n\times k_2$$, and conformably $$b = (b_1', b_2')'$$. The normal equations $$X'Xb = X'y$$ then read

$$
\begin{aligned}
X_1'X_1 b_1 + X_1'X_2 b_2 &= X_1'y &&(2.4a)\\
X_2'X_1 b_1 + X_2'X_2 b_2 &= X_2'y &&(2.4b)
\end{aligned}
$$

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b_1 = (X_1'X_1)^{-1}X_1'y - (X_1'X_1)^{-1}X_1'X_2 b_2$$ | Solve (2.4a) for $$b_1$$. |
| $$b_1 = (X_1'X_1)^{-1}X_1'(y - X_2b_2)$$ | Factor out $$(X_1'X_1)^{-1}X_1'$$. |
| $$X_2'X_1(X_1'X_1)^{-1}X_1'y - X_2'X_1(X_1'X_1)^{-1}X_1'X_2 b_2 + X_2'X_2b_2 = X_2'y$$ | Substitute the previous line into (2.4b). |
| $$X_2'\big[I - X_1(X_1'X_1)^{-1}X_1'\big]X_2\, b_2 = X_2'\big[I - X_1(X_1'X_1)^{-1}X_1'\big]y$$ | Collect the terms in $$b_2$$ on the left and the terms in $$y$$ on the right. |
| $$X_2'M_1X_2\, b_2 = X_2'M_1 y$$ | Define $$M_1 = I - X_1(X_1'X_1)^{-1}X_1'$$, the residual maker for $$X_1$$. |
| $$(M_1X_2)'(M_1X_2)\,b_2 = (M_1X_2)'(M_1y)$$ | $$M_1$$ is symmetric and idempotent, so $$X_2'M_1X_2 = X_2'M_1'M_1X_2$$ and $$X_2'M_1y = X_2'M_1'M_1y$$. |
| $$b_2 = (X_2'M_1X_2)^{-1}X_2'M_1y$$ | Solve for $$b_2$$. |

The matrix $$M_1X_2$$ holds the residuals from regressing each column of $$X_2$$ on $$X_1$$. The vector $$M_1 y$$ holds the residuals from regressing $$y$$ on $$X_1$$.

**Frisch-Waugh-Lovell (FWL) theorem.** The coefficient $$b_2$$ from the full regression equals the coefficient from regressing the residuals of $$y$$ on the residuals of $$X_2$$, where both sets of residuals are taken after removing $$X_1$$. This is why multiple-regression coefficients are called partial regression coefficients: the influence of $$X_1$$ is netted out of both sides.

*The constant term.* Let $$X_1 = \iota$$. Then $$M_1 = M^0 = I - \iota\iota'/n$$, because $$\iota'\iota = n$$. For any vector $$a$$, $$M^0 a = a - \bar a\,\iota$$, which subtracts the mean. Therefore the slopes in a regression with a constant equal the slopes from regressing demeaned $$y$$ on demeaned regressors, and the intercept is $$b_1 = \bar y - \bar x_2 b_2 - \dots - \bar x_k b_k$$.

> **Intuition.** In a multiple regression the coefficient on a variable measures its effect on $$y$$ using only the variation in that variable that is not explained by the other regressors. If $$X_2$$ is almost a linear combination of $$X_1$$, the residual $$M_1X_2$$ is tiny and $$b_2$$ is imprecisely estimated. This is the algebra behind multicollinearity (Section 3.6).

> **Remark.** FWL also implies that adding a set of dummy variables (for example month dummies) and then reading the other slopes is the same as removing the group means from every variable first. See the note on dummy variables.

## Goodness of fit

Suppose the model contains a constant. Then $$\iota'e = 0$$, so $$M^0e = e$$. Apply $$M^0$$ to $$y = Xb + e$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$M^0y = M^0Xb + e$$ | $$M^0 e = e$$ because $$e$$ has mean zero. |
| $$y'M^0y = b'X'M^0Xb + 2b'X'M^0e + e'e$$ | Square both sides, using $$M^0$$ symmetric and idempotent. |
| $$X'M^0e = X'e = 0$$ | $$M^0e = e$$ and (2.2). |
| $$y'M^0y = b'X'M^0Xb + e'e$$ | Drop the cross term. |

This is $$SST = SSE + SSR$$: the total variation of $$y$$ about its mean equals the variation explained by the demeaned regressors plus the residual variation. Then

$$
R^2 = \frac{SSE}{SST} = \frac{b'X'M^0Xb}{y'M^0y} = 1 - \frac{e'e}{y'M^0y}. \tag{2.5}
$$

&#8203;$$R^2$$ lies between 0 and 1 only if the model has a constant. Without a constant the cross term does not vanish and the decomposition fails. $$R^2 = 0$$ when every slope is zero, and $$R^2 = 1$$ when all points lie exactly on the fitted hyperplane.

Adding a regressor never lowers $$R^2$$, because OLS minimises $$e'e$$ over a larger set of coefficient vectors, and the old solution is still available by setting the new coefficient to zero. The adjusted $$R^2$$ penalises the lost degree of freedom:

$$
\bar R^2 = 1 - \frac{e'e/(n-k)}{y'M^0y/(n-1)} = 1 - \frac{n-1}{n-k}(1-R^2). \tag{2.6}
$$

It rises when a new regressor contributes more than the penalty and falls otherwise, and it can be negative.

> **Intuition.** $$R^2$$ is the share of the variation in $$y$$ that the regressors account for. It measures fit, not truth: a high $$R^2$$ says nothing about whether $$A3$$ holds or whether a coefficient has a causal meaning.

# Finite-Sample Properties and Exact Tests

Under A1 to A4 the OLS estimator is unbiased and has variance $$\sigma^2(X'X)^{-1}$$. The Gauss-Markov theorem says no other linear unbiased estimator has smaller variance. Under A6 the usual $$t$$ and $$F$$ tests are exact. This section proves each claim.

## Unbiasedness

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b = (X'X)^{-1}X'y$$ | Section 2.2. |
| $$= (X'X)^{-1}X'(X\beta + \varepsilon)$$ | Substitute (2.1). |
| $$= \beta + (X'X)^{-1}X'\varepsilon$$ | $$(X'X)^{-1}X'X = I_k$$. |
| $$E[b \mid X] = \beta + (X'X)^{-1}X'E[\varepsilon \mid X]$$ | $$(X'X)^{-1}X'$$ is a function of $$X$$ only, so it leaves the conditional expectation. |
| $$E[b \mid X] = \beta$$ | A3. |
| $$E[b] = E_X\big[E[b \mid X]\big] = \beta$$ | Law of iterated expectations. |

So $$b$$ is unbiased for every realisation of $$X$$, hence also unconditionally. Only A1 to A3 were used. Normality is not needed.

> **Intuition.** Across repeated samples the errors push $$b$$ above and below $$\beta$$ in equal measure, because the errors are unrelated to the regressors on average. Unbiasedness says nothing about how far a single estimate is from $$\beta$$; that is the job of the variance.

## Variance

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b - \beta = (X'X)^{-1}X'\varepsilon$$ | Section 3.1. |
| $$\operatorname{Var}[b\mid X] = E\big[(b-\beta)(b-\beta)' \mid X\big]$$ | Definition of variance, using $$E[b\mid X] = \beta$$. |
| $$= (X'X)^{-1}X'\,E[\varepsilon\varepsilon'\mid X]\,X(X'X)^{-1}$$ | Substitute the previous line and move the functions of $$X$$ outside the expectation. $$[(X'X)^{-1}X']' = X(X'X)^{-1}$$. |
| $$= (X'X)^{-1}X'(\sigma^2 I_n)X(X'X)^{-1}$$ | A4. |
| $$= \sigma^2 (X'X)^{-1}X'X(X'X)^{-1}$$ | $$\sigma^2$$ is a scalar and $$I_n$$ drops out. |
| $$= \sigma^2(X'X)^{-1}$$ | $$X'X(X'X)^{-1} = I_k$$. |

Unconditionally, the variance decomposition gives

$$
\operatorname{Var}[b] = E_X\big[\operatorname{Var}(b\mid X)\big] + \operatorname{Var}_X\big[E(b \mid X)\big] = \sigma^2E_X\big[(X'X)^{-1}\big] + 0,
$$

because $$E[b\mid X] = \beta$$ is constant.

**Heteroskedastic errors.** If A4 fails and $$E[\varepsilon\varepsilon'\mid X] = D = \operatorname{diag}(\sigma_1^2,\dots,\sigma_n^2)$$, the same derivation stops at the third line and gives the sandwich formula $$\operatorname{Var}[b\mid X] = (X'X)^{-1}X'DX(X'X)^{-1}$$. This is developed in the note on the generalised regression model.

*Limiting case.* With a constant only, $$X = \iota$$ and $$\operatorname{Var}[b\mid X] = \sigma^2/n$$, the familiar variance of a sample mean.

> **Intuition.** The variance of $$b$$ shrinks when the regressors vary more (large $$X'X$$) and grows with the noise $$\sigma^2$$. Doubling the spread of a regressor cuts the variance of its coefficient to one quarter.

## The Gauss-Markov theorem

**Claim.** Under A1 to A4, $$b$$ has the smallest variance among all linear unbiased estimators.

Let $$b_0 = Cy$$ be any linear estimator, where $$C$$ is $$k \times n$$ and may depend on $$X$$. Write $$C = (X'X)^{-1}X' + D$$, so that $$b_0 - b = Dy$$ and $$D$$ measures the departure from OLS.

**Step 1: unbiasedness restricts $$D$$.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$E[b_0\mid X] = E[CX\beta + C\varepsilon \mid X]$$ | Substitute (2.1). |
| $$= CX\beta$$ | A3. |
| $$CX\beta = \beta$$ for every $$\beta$$ requires $$CX = I_k$$ | Unbiasedness must hold whatever the true $$\beta$$. |
| $$(X'X)^{-1}X'X = I_k$$, so $$DX = CX - I_k = 0$$ | Subtract the OLS part. |

**Step 2: compute the variance.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{Var}[b_0\mid X] = C\,\sigma^2 I_n\,C' = \sigma^2CC'$$ | A4 and $$b_0 - \beta = C\varepsilon$$ (using $$CX = I_k$$). |
| $$= \sigma^2\big[D + (X'X)^{-1}X'\big]\big[D + (X'X)^{-1}X'\big]'$$ | Substitute $$C$$. |
| $$= \sigma^2\big[DD' + DX(X'X)^{-1} + (X'X)^{-1}X'D' + (X'X)^{-1}\big]$$ | Expand. The last term is $$(X'X)^{-1}X'X(X'X)^{-1}$$. |
| $$= \sigma^2DD' + \sigma^2(X'X)^{-1}$$ | $$DX = 0$$ kills both cross terms. |
| $$= \sigma^2DD' + \operatorname{Var}[b\mid X]$$ | Section 3.2. |

**Step 3: compare.** For any $$k\times 1$$ vector $$q$$, $$q'DD'q = (D'q)'(D'q) \ge 0$$. So $$DD'$$ is positive semi-definite and every linear combination $$q'\operatorname{Var}[b_0\mid X]q$$ is at least $$q'\operatorname{Var}[b\mid X]q$$. Equality for every $$q$$ holds only if $$D = 0$$, that is, $$b_0 = b$$. Taking expectations over $$X$$ gives the same conclusion unconditionally. The theorem uses A1 to A4 and nothing about normality.

> **Intuition.** Any linear unbiased competitor is OLS plus a term that is orthogonal to the regressors. That extra term adds noise but no information, so it can only increase variance.

> **Remark.** The theorem is silent about non-linear or biased estimators. A biased estimator such as ridge regression can have smaller mean squared error. When A4 fails, OLS is no longer the best linear unbiased estimator and generalised least squares takes its place (see the note on the generalised regression model).

## Estimating $$\sigma^2$$

The variance $$\sigma^2$$ is unknown and is estimated from the residuals.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$e = My = M(X\beta + \varepsilon)$$ | Section 2.3 and (2.1). |
| $$e = M\varepsilon$$ | $$MX = 0$$. |
| $$e'e = \varepsilon'M\varepsilon$$ | $$M' = M$$ and $$MM = M$$. |
| $$E[e'e\mid X] = E[\operatorname{tr}(\varepsilon'M\varepsilon)\mid X]$$ | A scalar equals its trace. |
| $$= E[\operatorname{tr}(M\varepsilon\varepsilon')\mid X]$$ | $$\operatorname{tr}(AB) = \operatorname{tr}(BA)$$. |
| $$= \operatorname{tr}\big(M\,E[\varepsilon\varepsilon'\mid X]\big)$$ | Trace and expectation are both linear, and $$M$$ is a function of $$X$$. |
| $$= \sigma^2\operatorname{tr}(M)$$ | A4. |
| $$= (n-k)\sigma^2$$ | Section 2.3. |

Hence

$$
s^2 = \frac{e'e}{n-k}, \qquad E[s^2\mid X] = \sigma^2, \qquad \widehat{\operatorname{Var}}[b\mid X] = s^2(X'X)^{-1}. \tag{3.1}
$$

The standard error of $$b_j$$ is the square root of the $$j$$-th diagonal element of $$s^2(X'X)^{-1}$$.

*Numerical check.* In the constant-only example of Section 2.2, $$e = (-2,-1,3)'$$, $$e'e = 14$$, $$n - k = 2$$, so $$s^2 = 7$$. This is the usual sample variance with divisor $$n - 1$$.

> **Intuition.** The residuals are smaller than the true errors because $$b$$ was chosen to fit the sample. Estimating $$k$$ coefficients uses up $$k$$ degrees of freedom, so the average squared residual understates $$\sigma^2$$. Dividing by $$n - k$$ rather than $$n$$ removes the downward bias.

## Exact tests under normality (A6)

**Distribution of $$b$$.** Since $$b = \beta + (X'X)^{-1}X'\varepsilon$$ is linear in the normal vector $$\varepsilon$$, we have $$b\mid X \sim N\big(\beta, \sigma^2(X'X)^{-1}\big)$$. Let $$S_{jj}$$ denote the $$j$$-th diagonal element of $$(X'X)^{-1}$$. Then

$$
z_j = \frac{b_j - \beta_j}{\sqrt{\sigma^2 S_{jj}}} \sim N(0,1).
$$

**Replacing $$\sigma^2$$ by $$s^2$$.** Write

$$
\frac{(n-k)s^2}{\sigma^2} = \frac{e'e}{\sigma^2} = \frac{\varepsilon'M\varepsilon}{\sigma^2} = \Big(\frac{\varepsilon}{\sigma}\Big)'M\Big(\frac{\varepsilon}{\sigma}\Big).
$$

Here $$\varepsilon/\sigma$$ is a standard normal vector and $$M$$ is symmetric and idempotent, so the quadratic form is $$\chi^2$$ with $$\operatorname{rank}(M) = n-k$$ degrees of freedom.

**Independence of $$b$$ and $$s^2$$.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b - \beta = (X'X)^{-1}X'\varepsilon$$ and $$e = M\varepsilon$$ are both linear in $$\varepsilon$$ | Sections 3.1 and 3.4. They are jointly normal. |
| $$\operatorname{Cov}(b-\beta, e\mid X) = (X'X)^{-1}X'\,\sigma^2 I\,M'$$ | $$\operatorname{Cov}(A\varepsilon, B\varepsilon) = \sigma^2AB'$$. |
| $$= \sigma^2(X'X)^{-1}X'M$$ | $$M' = M$$. |
| $$= 0$$ | $$X'M = (MX)' = 0$$. |

Jointly normal and uncorrelated means independent. So $$s^2$$, a function of $$e$$, is independent of $$b$$. A standard normal divided by the square root of an independent $$\chi^2$$ over its degrees of freedom is a $$t$$ variable:

$$
t_j = \frac{(b_j - \beta_j)/\sqrt{\sigma^2S_{jj}}}{\sqrt{[(n-k)s^2/\sigma^2]/(n-k)}} = \frac{b_j - \beta_j}{\sqrt{s^2S_{jj}}} \sim t_{n-k}. \tag{3.2}
$$

The factor $$\sigma$$ cancels between numerator and denominator. A $$100(1-\alpha)\%$$ confidence interval is $$b_j \pm t_{1-\alpha/2,\,n-k}\,\mathrm{se}(b_j)$$. To test $$H_0:\beta_j = \beta_{j0}$$ against $$H_1:\beta_j \ne \beta_{j0}$$, compute $$t = (b_j - \beta_{j0})/\mathrm{se}(b_j)$$ and reject when $$\vert t\vert  > t_{1-\alpha/2,\,n-k}$$. This rejects exactly when $$\beta_{j0}$$ lies outside the confidence interval.

**Testing language.** A Type I error is rejecting a true null; its probability is the size of the test. A Type II error is keeping a false null; power is one minus its probability. A null is never accepted, only not rejected. A test is consistent if its power tends to one as $$n$$ grows.

**General linear restrictions.** A set of $$J$$ linear restrictions is $$H_0: R\beta = q$$, where $$R$$ is $$J\times k$$ with rank $$J$$ and $$q$$ is $$J \times 1$$.

| Hypothesis | Row(s) of $$R$$ | $$q$$ |
|:--------------------------------|:------------------------------|:------------|
| One coefficient is zero, $$\beta_j = 0$$ | 1 in position $$j$$, zeros elsewhere | 0 |
| Two coefficients are equal, $$\beta_2 = \beta_3$$ | $$(0, 1, -1, 0, \dots, 0)$$ | 0 |
| Coefficients sum to one, $$\beta_2 + \beta_3 + \beta_4 = 1$$ | $$(0,1,1,1,0,\dots,0)$$ | 1 |
| A subset is jointly zero, $$\beta_1 = \beta_2 = \beta_3 = 0$$ | $$[I_3\; 0]$$, three rows | zero vector |

Let $$m = Rb - q$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$E[m\mid X] = R\beta - q = 0$$ under $$H_0$$ | $$b$$ is unbiased. |
| $$\operatorname{Var}[m\mid X] = R\operatorname{Var}[b\mid X]R' = \sigma^2R(X'X)^{-1}R'$$ | $$\operatorname{Var}(Ay) = A\operatorname{Var}(y)A'$$. |
| $$W = m'\big[\sigma^2R(X'X)^{-1}R'\big]^{-1}m \sim \chi^2_J$$ | $$m$$ is normal with full-rank variance. |
| $$F = \dfrac{W/J}{\big[(n-k)s^2/\sigma^2\big]/(n-k)}$$ | Divide by $$J$$, and divide by the independent $$\chi^2_{n-k}/(n-k)$$. |
| $$F = \dfrac{(Rb-q)'\big[R(X'X)^{-1}R'\big]^{-1}(Rb-q)/J}{s^2} \sim F_{J,\,n-k}$$ | $$\sigma^2$$ cancels. Numerator is a function of $$b$$ and denominator a function of $$M\varepsilon$$, so they are independent. |

Reject when $$F$$ exceeds the critical value $$F_{J,n-k}$$. For $$J = 1$$ the statistic equals $$t^2$$, so the joint test collapses to the two-sided $$t$$-test.

> **Intuition.** The Wald statistic measures how far the estimated restrictions lie from the hypothesised values, in units of their own sampling variability. Replacing $$\sigma^2$$ by $$s^2$$ widens the tails slightly, which is why the $$t$$ and $$F$$ critical values exceed the normal and chi-squared ones in small samples.

## Omitted and irrelevant variables

Suppose the true model is $$y = X_1\beta_1 + X_2\beta_2 + \varepsilon$$ but $$y$$ is regressed on $$X_1$$ alone.

**Bias.**

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b_1 = (X_1'X_1)^{-1}X_1'y$$ | OLS of $$y$$ on $$X_1$$. |
| $$= \beta_1 + (X_1'X_1)^{-1}X_1'X_2\beta_2 + (X_1'X_1)^{-1}X_1'\varepsilon$$ | Substitute the true model and use $$(X_1'X_1)^{-1}X_1'X_1 = I$$. |
| $$E[b_1\mid X] = \beta_1 + P_{12}\beta_2$$ | A3, with $$P_{12} = (X_1'X_1)^{-1}X_1'X_2$$. |

Column $$l$$ of $$P_{12}$$ holds the slopes from regressing column $$l$$ of $$X_2$$ on $$X_1$$. The omitted-variable bias $$P_{12}\beta_2$$ is zero only if $$\beta_2 = 0$$ or $$X_1'X_2 = 0$$. When the regressors are correlated in the population, omitting a relevant variable also makes the estimator inconsistent (see the note on endogeneity).

*Numerical check.* Let $$X_1$$ be a single regressor $$x$$ and $$X_2$$ a single omitted regressor $$w$$ with $$\beta_2 = 2$$. If a regression of $$w$$ on $$x$$ has slope $$0.5$$, then $$E[b_1] = \beta_1 + 0.5\times 2 = \beta_1 + 1$$.

**Variance comparison.** The short regression has $$\operatorname{Var}[b_1\mid X] = \sigma^2(X_1'X_1)^{-1}$$. In the long regression, FWL (Section 2.4) gives $$\operatorname{Var}[b_{1\cdot 2}\mid X] = \sigma^2(X_1'M_2X_1)^{-1}$$ with $$M_2 = I - X_2(X_2'X_2)^{-1}X_2'$$. Comparing inverses is easier.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\{\operatorname{Var}[b_{1\cdot2}\mid X]\}^{-1} - \{\operatorname{Var}[b_1\mid X]\}^{-1} = \dfrac{1}{\sigma^2}\big(X_1'M_2X_1 - X_1'X_1\big)$$ | Inverse of each variance matrix. |
| $$= \dfrac1{\sigma^2}X_1'(M_2 - I)X_1$$ | Factor. |
| $$= -\dfrac1{\sigma^2}X_1'X_2(X_2'X_2)^{-1}X_2'X_1$$ | $$M_2 - I = -P_2$$ with $$P_2 = X_2(X_2'X_2)^{-1}X_2'$$. |

The matrix $$X_1'P_2X_1$$ is positive semi-definite, so the right side is negative semi-definite. The inverse variance of the long regression is smaller, so by the inversion rule of Section 1 the variance of $$b_{1\cdot2}$$ is at least as large as that of $$b_1$$. The short regression is biased but never has the larger variance. The comparison holds for the same $$\sigma^2$$. The short regression's own $$s^2$$ is inflated because it absorbs $$X_2\beta_2$$.

**Irrelevant variables.** If the true $$\beta_2 = 0$$ but $$X_2$$ is included, then $$E[b\mid X] = (\beta_1', 0')'$$ and OLS remains unbiased and consistent. Including $$X_2$$ amounts to not imposing a true restriction. The cost is a larger variance of $$b_1$$, especially when $$X_2$$ is highly correlated with $$X_1$$.

**Multicollinearity.** Perfect collinearity violates A2 and $$X'X$$ cannot be inverted. High but imperfect correlation violates no assumption: the estimator stays unbiased and consistent and only the variances rise. Symptoms are large standard errors and insignificant $$t$$-ratios despite a high $$R^2$$, coefficients that move when a few observations change, and coefficients with implausible signs or sizes. Dropping variables lowers variance but risks omitted-variable bias, so it helps mainly when the model contains irrelevant regressors.

> **Intuition.** Leaving out a relevant variable forces the included variables to take credit for its effect, which is the bias. Including an irrelevant variable wastes degrees of freedom and adds noise, which is the variance cost. The choice between a short and a long regression is a trade between bias and variance.

## Does the answer change if the regressors are random rather than fixed?

Section 3 conditions on $$X$$, which is the same as treating $$X$$ as fixed. The question is whether the results change when $$X$$ is a random draw.

**Unbiasedness.** It holds conditionally on every $$X$$, so by iterated expectations it holds unconditionally. The result does not change.

**Variance.** Conditionally, $$\operatorname{Var}[b\mid X] = \sigma^2(X'X)^{-1}$$. Unconditionally, the variance decomposition gives $$\sigma^2E_X[(X'X)^{-1}]$$, since the term $$\operatorname{Var}_X(E[b\mid X])$$ is zero. The formula changes from a function of the observed $$X$$ to its expectation, but the estimator $$s^2(X'X)^{-1}$$ is still unbiased for it because $$E[s^2(X'X)^{-1}] = \sigma^2E_X[(X'X)^{-1}]$$.

**Gauss-Markov.** The proof is conditional on $$X$$, so it holds for every $$X$$ and therefore on average.

**Exact tests.** Conditional on $$X$$, the statistics have exact $$t$$ and $$F$$ distributions that do not depend on $$X$$. Since the conditional distribution is the same for every $$X$$, it is also the unconditional distribution.

So none of the results of this section changes. What does change is that A3 must now be stated conditionally on the whole matrix $$X$$, which is stronger than uncorrelatedness with the current row. Large-sample theory (next note) weakens this.

# Past-Year Questions

## Mid-semester 2022, Question 2: omitted relevant variables

> **Question.** The true model is $$Y = X\beta + W\delta + \varepsilon$$, where $$X$$ has $$k_1$$ columns, $$W$$ has $$k_2$$ columns and the sample size is $$n$$. The model estimated is $$Y = X\beta + \varepsilon$$. (a) Find the bias of the OLS estimator of $$\beta$$. (b) Discuss consistency. (c) Compare the variance of the coefficient on $$X$$ in the short and the long regression.

**Solution.**

*(a) Bias.* Write $$b = (X'X)^{-1}X'Y$$ for the estimator from the short regression.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b = (X'X)^{-1}X'(X\beta + W\delta + \varepsilon)$$ | Substitute the true model. |
| $$= \beta + (X'X)^{-1}X'W\delta + (X'X)^{-1}X'\varepsilon$$ | $$(X'X)^{-1}X'X = I$$. |
| $$E[b\mid X, W] = \beta + (X'X)^{-1}X'W\delta$$ | A3 conditional on $$X$$ and $$W$$. |

So $$b$$ is biased unless $$X'W = 0$$ or $$\delta = 0$$. This is the result of Section 3.6 with $$X_1 = X$$ and $$X_2 = W$$.

*(b) Consistency.* Assume $$\operatorname{plim} X'X/n = Q_{xx}$$ (positive definite), $$\operatorname{plim} X'W/n = Q_{xw}$$ and $$\operatorname{plim} X'\varepsilon/n = 0$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b = \beta + (X'X/n)^{-1}(X'W/n)\delta + (X'X/n)^{-1}(X'\varepsilon/n)$$ | Divide numerator and denominator by $$n$$. |
| $$\operatorname{plim} b = \beta + Q_{xx}^{-1}Q_{xw}\delta + Q_{xx}^{-1}\cdot 0$$ | Slutsky's theorem and the stated limits (see the note on large-sample theory). |

The limit differs from $$\beta$$ unless $$Q_{xw}\delta = 0$$, so $$b$$ is inconsistent in general.

*(c) Variance.* By Section 3.6 with $$X_2 = W$$: in the short regression $$\operatorname{Var}(b\mid X) = \sigma^2(X'X)^{-1}$$. In the long regression, FWL gives $$\operatorname{Var}(b_{\text{long}}\mid X,W) = \sigma^2(X'M_WX)^{-1}$$ with $$M_W = I - W(W'W)^{-1}W'$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\{\operatorname{Var}(b_{\text{long}})\}^{-1} - \{\operatorname{Var}(b_{\text{short}})\}^{-1} = \dfrac1{\sigma^2}(X'M_WX - X'X)$$ | Inverse variances. |
| $$= -\dfrac1{\sigma^2}X'W(W'W)^{-1}W'X = -\dfrac1{\sigma^2}X'P_WX$$ | $$M_W - I = -P_W$$. |

The matrix $$X'P_WX$$ is positive semi-definite, so the inverse variance of the long regression is smaller, and the variance of the coefficient in the long regression is at least as large as in the short regression.

> **Intuition.** The short regression is more precise but wrong on average and even in large samples, because it attributes the effect of $$W$$ to $$X$$. The long regression is unbiased and pays for it with extra sampling noise.

## Mid-semester 2023, Question 3: invariance to a change of regressors

> **Question.** Let $$Z = XP$$, where $$P$$ is a non-singular $$k\times k$$ matrix (for example a change of units). Compare the OLS regression of $$y$$ on $$X$$ with that of $$y$$ on $$Z$$.

**Solution.** Let $$\hat\delta$$ denote the coefficient vector from the regression on $$Z$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\hat\delta = (Z'Z)^{-1}Z'y$$ | OLS of $$y$$ on $$Z$$. |
| $$= (P'X'XP)^{-1}P'X'y$$ | Substitute $$Z = XP$$ and $$Z' = P'X'$$. |
| $$= P^{-1}(X'X)^{-1}(P')^{-1}P'X'y$$ | $$(AB)^{-1} = B^{-1}A^{-1}$$, applied to $$P'(X'X)P$$. |
| $$= P^{-1}(X'X)^{-1}X'y = P^{-1}b$$ | $$(P')^{-1}P' = I$$. |
| $$\hat y_Z = Z\hat\delta = XPP^{-1}b = Xb = \hat y_X$$ | Fitted values. |
| $$e_Z = y - \hat y_Z = y - Xb = e_X$$ | Residuals. |

The coefficients transform as $$\hat\delta = P^{-1}b$$, but the fitted values, residuals, $$SSR$$ and $$R^2$$ are unchanged. The reason is that $$Z$$ and $$X$$ span the same column space, so the projection matrices are equal:

$$
Z(Z'Z)^{-1}Z' = XP(P'X'XP)^{-1}P'X' = XPP^{-1}(X'X)^{-1}(P')^{-1}P'X' = X(X'X)^{-1}X'.
$$

*Numerical check.* Let $$k = 1$$ and $$P = 100$$ (income measured in hundreds instead of units). Then $$\hat\delta = b/100$$: a regressor that is 100 times larger has a coefficient 100 times smaller, and the fit is identical.

> **Intuition.** OLS depends on the regressors only through the space they span. Any re-labelling, re-scaling or re-mixing of the columns that is reversible leaves the fitted line where it was and changes only the way the line is described.

## Mid-semester 2023, Question 5: omitted regressors and the variance of the coefficient

> **Question.** The true model is $$y = X_1\beta_1 + X_2\beta_2 + \varepsilon$$. Compare the variance of the estimator of $$\beta_2$$ from the full regression with that from the regression of $$y$$ on $$X_2$$ alone.

**Solution.** By FWL (Section 2.4), the coefficient on $$X_2$$ in the full regression is $$b_2 = (X_2'M_1X_2)^{-1}X_2'M_1y$$, with $$M_1 = I - X_1(X_1'X_1)^{-1}X_1'$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b_2 = \beta_2 + (X_2'M_1X_2)^{-1}X_2'M_1\varepsilon$$ | Substitute $$y$$ and use $$M_1X_1 = 0$$. |
| $$\operatorname{Var}(b_2\mid X) = \sigma^2(X_2'M_1X_2)^{-1}$$ | Same steps as Section 3.2, with $$M_1$$ symmetric and idempotent. |

If $$X_1$$ is omitted, the coefficient from the regression on $$X_2$$ alone is $$\tilde b = \beta_2 + (X_2'X_2)^{-1}X_2'X_1\beta_1 + (X_2'X_2)^{-1}X_2'\varepsilon$$. It is biased by $$(X_2'X_2)^{-1}X_2'X_1\beta_1$$, and its variance is $$\sigma^2(X_2'X_2)^{-1}$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\{\operatorname{Var}(b_2\mid X)\}^{-1} - \{\operatorname{Var}(\tilde b\mid X)\}^{-1} = \dfrac1{\sigma^2}X_2'(M_1 - I)X_2$$ | Inverse variances. |
| $$= -\dfrac1{\sigma^2}X_2'X_1(X_1'X_1)^{-1}X_1'X_2$$ | $$M_1 - I = -P_1$$. |

This matrix is negative semi-definite, so the full regression has the larger variance: $$\operatorname{Var}(b_2\mid X)$$ is at least $$\operatorname{Var}(\tilde b\mid X)$$. Omitting $$X_1$$ lowers the variance and introduces bias. This is Section 3.6 with the roles of $$X_1$$ and $$X_2$$ exchanged.

> **Intuition.** The coefficient on $$X_2$$ in the full regression is estimated from the part of $$X_2$$ that $$X_1$$ does not explain. That part has less variation than $$X_2$$ itself, so the estimate is noisier. The short regression uses all the variation in $$X_2$$ and so is more precise, but it confounds the effect of $$X_2$$ with that of $$X_1$$.

# Summary {-}

The OLS estimator minimises $$e'e$$ and solves the normal equations $$X'Xb = X'y$$, giving $$b = (X'X)^{-1}X'y$$. It splits $$y$$ into the orthogonal pieces $$Py$$ and $$My$$, where $$P$$ and $$M$$ are symmetric idempotent matrices with traces $$k$$ and $$n-k$$. The Frisch-Waugh-Lovell theorem shows that each slope is the coefficient from regressing residualised $$y$$ on residualised $$x$$. $$R^2 = 1 - e'e/y'M^0y$$ measures fit when a constant is included.

Under A1 to A3 the estimator is unbiased. Under A4 its variance is $$\sigma^2(X'X)^{-1}$$, and the Gauss-Markov theorem shows no linear unbiased estimator has smaller variance. The unbiased estimator of $$\sigma^2$$ is $$s^2 = e'e/(n-k)$$. Under normality, $$t_j \sim t_{n-k}$$ and the Wald statistic divided by $$J$$ and $$s^2$$ is $$F_{J,n-k}$$.

Omitting a relevant regressor biases $$b_1$$ by $$P_{12}\beta_2$$ but does not raise its variance; including an irrelevant regressor leaves $$b$$ unbiased and raises its variance. Re-scaling or re-mixing the regressors by a non-singular matrix leaves fitted values and residuals unchanged. Treating $$X$$ as random does not change any finite-sample result.
