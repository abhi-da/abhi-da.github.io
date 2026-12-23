---
layout: single
title: "Note 7 Fixed Effects the Chow Test Logit and Probit"
date: 2026-12-06
subject: "Econometrics I"
toc: true
wide: true
order: 7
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

This section lists the results used later without derivation. Indices: $$i = 1,\dots,N$$ labels the unit (a worker), $$t = 1,\dots,T$$ labels the period, and $$n$$ is the total number of observations ($$n = NT$$ in a balanced panel). The regressor vector $$x_{it}$$ is $$k\times1$$, and $$\iota_T$$ is the $$T\times1$$ vector of ones.

| Result | Meaning | Used in |
|:--------------------------|:-----------------------------------|:------------|
| $$Q = I_T - \frac1T\iota_T\iota_T'$$ is symmetric and idempotent, $$Q\iota_T = 0$$, $$\operatorname{tr}Q = T-1$$, and $$Qz = (z_t - \bar z)_{t=1}^T$$ | $$Q$$ subtracts the time average from a $$T$$-vector. | 2.2 to 2.6 |
| Frisch-Waugh-Lovell theorem (Lecture Note 1, Section 4.2): the coefficients on $$X_1$$ in a regression of $$y$$ on $$[X_1, X_2]$$ equal those from regressing $$M_2y$$ on $$M_2X_1$$, where $$M_2 = I - X_2(X_2'X_2)^{-1}X_2'$$ | Partialling out a block of regressors. | 2.3 |
| OLS: $$b = (X'X)^{-1}X'y$$, $$\operatorname{Var}(b\mid X) = \sigma^2(X'X)^{-1}$$, $$s^2 = e'e/(n-k)$$ | Classical results (Lecture Note 1). | 2, 3 |
| $$e'e/\sigma^2\sim\chi^2_{n-k}$$ and $$e$$ is independent of $$b$$ under normal errors | Exact distribution of the residual sum of squares (Lecture Note 1, Section 3.5). | 3.3 |
| If $$w\sim N(0,S)$$ is $$q\times1$$ with $$S$$ non-singular, then $$w'S^{-1}w\sim\chi^2_q$$; the ratio of two independent $$\chi^2_{a}/a$$ and $$\chi^2_{c}/c$$ variables is $$F_{a,c}$$ | Construction of the $$F$$-statistic. | 3.3 |
| Lagrange multipliers: $$\min f(b)$$ subject to $$Rb = r$$ has the Lagrangian $$f(b) + \lambda'(Rb - r)$$ | Constrained minimisation. | 3.2 |
| Bernoulli distribution: if $$y\in\{0,1\}$$ with $$P(y=1) = p$$, then $$E[y] = p$$ and $$\operatorname{Var}(y) = p(1-p)$$ | Mean and variance of a binary variable. | 4.1 |
| Logistic function $$\Lambda(z) = e^z/(1+e^z)$$ with $$\Lambda'(z) = \Lambda(z)[1-\Lambda(z)]$$ and $$1-\Lambda(z) = 1/(1+e^z)$$ | Derivative of the logit link. | 4.4 |
| Standard normal density $$\phi$$ and cdf $$\Phi$$, with $$\Phi' = \phi$$ and $$\phi'(z) = -z\phi(z)$$ | Probit building blocks. | 4.8 |
| Newton-Raphson: to maximise $$\ell(\beta)$$ iterate $$\beta^{(s+1)} = \beta^{(s)} - H(\beta^{(s)})^{-1}\,\partial\ell/\partial\beta\big\vert _{\beta^{(s)}}$$ where $$H$$ is the Hessian | Second-order numerical optimisation. | 4.6 |
| Maximum likelihood is consistent and asymptotically $$N\big(\beta,\mathcal I(\beta)^{-1}\big)$$, with information $$\mathcal I = -E[H] = E[\text{score}\times\text{score}']$$ | Large-sample theory of ML. | 4.7 |
| $$1-\Phi(-z) = \Phi(z)$$ and $$1-\Lambda(-z) = \Lambda(z)$$ | Symmetry of the normal and logistic distributions. | 4.2 |

## Three problems, one theme

The three topics of this note have separate machinery but one theme: relaxing a simplifying assumption of the classical regression. Fixed effects allows an unobserved, unit-specific component that is correlated with the regressors. The Chow test allows the coefficients themselves to differ between two parts of the sample. Logit and probit allow a dependent variable that takes only the values zero and one.

# Panel Data and the Fixed-Effects Estimator

## The model and why pooled OLS can fail

A panel observes the same $$N$$ units over $$T$$ periods. The model is

$$
y_{it} = x_{it}'\beta + a_i + \varepsilon_{it}, \tag{2.1}
$$

where $$a_i$$ is an unobserved characteristic of unit $$i$$ that does not change over time (ability, motivation, family background for a worker) and $$\varepsilon_{it}$$ is an idiosyncratic error. Pooled OLS regresses $$y_{it}$$ on $$x_{it}$$ and treats $$u_{it} = a_i + \varepsilon_{it}$$ as the error. It is inconsistent if $$a_i$$ is correlated with $$x_{it}$$.

*Single-regressor check.* With one demeaned regressor, $$\operatorname{plim}\,b_{pooled} = \beta + \operatorname{Cov}(x_{it},a_i)/\operatorname{Var}(x_{it})$$ (the omitted-variable formula of Lecture Note 1, Section 3.6, with $$a_i$$ as the omitted variable). If workers with higher ability $$a_i$$ also have more education, $$\operatorname{Cov}>0$$ and pooled OLS overstates the return to education.

## The within transformation

Stack the $$T$$ periods of unit $$i$$: $$y_i = X_i\beta + \iota_Ta_i + \varepsilon_i$$, where $$y_i$$ is $$T\times1$$, $$X_i$$ is $$T\times k$$ and $$\varepsilon_i$$ is $$T\times1$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$Qy_i = QX_i\beta + Q\iota_Ta_i + Q\varepsilon_i$$ | Premultiply (2.1) by $$Q$$. |
| $$Q\iota_T = 0$$ | $$\iota_T - \frac1T\iota_T(\iota_T'\iota_T) = \iota_T - \iota_T = 0$$. |
| $$Qy_i = QX_i\beta + Q\varepsilon_i$$ | The term in $$a_i$$ vanishes. |
| $$y_{it} - \bar y_i = (x_{it} - \bar x_i)'\beta + (\varepsilon_{it} - \bar\varepsilon_i)$$ | Written element by element, with $$\bar y_i = \frac1T\sum_ty_{it}$$. |

The **fixed-effects (within) estimator** is OLS on the demeaned data. Because $$Q$$ is symmetric and idempotent, $$(QX_i)'(QX_i) = X_i'QX_i$$ and $$(QX_i)'(Qy_i) = X_i'Qy_i$$, so

$$
\hat\beta_{FE} = \Big(\sum_{i=1}^NX_i'QX_i\Big)^{-1}\sum_{i=1}^NX_i'Qy_i = \Big(\sum_{i,t}\tilde x_{it}\tilde x_{it}'\Big)^{-1}\sum_{i,t}\tilde x_{it}\tilde y_{it}, \tag{2.2}
$$

with $$\tilde x_{it} = x_{it} - \bar x_i$$ and $$\tilde y_{it} = y_{it} - \bar y_i$$.

> **Intuition.** Comparing a worker with herself over time removes everything about her that does not change. Ability, family background and any other fixed trait cannot bias the estimate, because they are identical in every period and cancel in the difference.

## Equivalence with the dummy-variable regression

Let $$D$$ be the $$NT\times N$$ matrix of worker dummies, $$D = I_N\otimes\iota_T$$, and consider the regression $$y = X\beta + D\alpha + \varepsilon$$, where $$\alpha = (a_1,\dots,a_N)'$$ (the least-squares dummy-variable, LSDV, regression).

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$M_D = I - D(D'D)^{-1}D'$$ | Annihilator of the dummy block. |
| $$D'D = TI_N$$, so $$D(D'D)^{-1}D' = I_N\otimes\frac1T\iota_T\iota_T'$$ | Each dummy column has $$T$$ ones and the columns are orthogonal. |
| $$M_D = I_N\otimes\big(I_T - \frac1T\iota_T\iota_T'\big) = I_N\otimes Q$$ | Subtract. |
| The LSDV coefficient on $$X$$ equals the OLS coefficient from regressing $$M_Dy$$ on $$M_DX$$ | Frisch-Waugh-Lovell. |
| $$M_Dy$$ is the stacked vector of $$\tilde y_{it}$$, and $$M_DX$$ the stacked $$\tilde x_{it}$$ | Definition of $$Q$$ and $$M_D$$. |

So LSDV and the within estimator give identical $$\hat\beta$$. The estimated unit effect is $$\hat a_i = \bar y_i - \bar x_i'\hat\beta_{FE}$$, which follows from the normal equation for the dummy of unit $$i$$ (the residuals of unit $$i$$ sum to zero).

## Consistency

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\hat\beta_{FE} - \beta = \Big(\dfrac1N\sum_iX_i'QX_i\Big)^{-1}\dfrac1N\sum_iX_i'Q\varepsilon_i$$ | Substitute $$Qy_i = QX_i\beta + Q\varepsilon_i$$ into (2.2) and divide by $$N$$. |
| $$E[X_i'Q\varepsilon_i] = 0$$ | Needs **strict exogeneity**: $$E[\varepsilon_{it}\mid x_{i1},\dots,x_{iT},a_i] = 0$$ for every $$t$$. Then $$Q\varepsilon_i$$ has mean zero given $$X_i$$. |
| $$\dfrac1N\sum_iX_i'Q\varepsilon_i\xrightarrow{p}0$$ and $$\dfrac1N\sum_iX_i'QX_i\xrightarrow{p}E[X_i'QX_i]$$ | Weak law over units, which are i.i.d. with $$T$$ fixed and $$N\to\infty$$. |
| $$E[X_i'QX_i]$$ is invertible | Requires that every regressor varies over time within units (Section 2.7). |
| $$\operatorname{plim}\hat\beta_{FE} = \beta$$ | Slutsky. |

No assumption is made on the correlation between $$a_i$$ and $$x_{it}$$. The individual effects $$\hat a_i$$ are not consistent when $$T$$ is fixed, because each rests on only $$T$$ observations, but $$\hat\beta_{FE}$$ is.

> **Remark.** Strict exogeneity is stronger than contemporaneous exogeneity. It rules out feedback from past errors to future regressors (a lagged dependent variable violates it) and it rules out measurement error that is correlated over time.

## Variance and degrees of freedom

Assume $$E[\varepsilon_i\varepsilon_i'\mid X_i,a_i] = \sigma^2I_T$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{Var}\big(\hat\beta_{FE}\mid X\big) = \Big(\sum_iX_i'QX_i\Big)^{-1}\Big(\sum_iX_i'Q\,\sigma^2I_T\,QX_i\Big)\Big(\sum_iX_i'QX_i\Big)^{-1}$$ | Sandwich with $$\hat\beta - \beta$$ linear in $$\varepsilon$$; units independent. |
| $$= \sigma^2\Big(\sum_iX_i'QX_i\Big)^{-1}$$ | $$QQ = Q$$, so the middle term equals $$\sigma^2\sum_iX_i'QX_i$$. |

The residual vector of unit $$i$$ satisfies $$\sum_t\hat e_{it} = 0$$, so there are $$N$$ linear restrictions on the $$NT$$ residuals in addition to the $$k$$ estimated coefficients. The unbiased estimator of $$\sigma^2$$ is therefore

$$
s^2 = \frac{\sum_{i,t}\hat e_{it}^2}{NT - N - k}.
$$

Running OLS on the demeaned data as if it were ordinary data divides by $$NT - k$$, which understates $$s^2$$ by the factor $$(NT-N-k)/(NT-k)$$. The correct divisor is automatically used by LSDV and by panel software.

*Numerical check.* With $$N = 100$$, $$T = 5$$, $$k = 3$$: the correct divisor is $$500 - 100 - 3 = 397$$, while the naive divisor is $$497$$, so the naive variance is about $$20\%$$ too small.

If the errors are heteroskedastic or serially correlated within a unit, the sandwich does not collapse. The correct estimator clusters by unit,

$$
\widehat{\operatorname{Var}}(\hat\beta_{FE}) = \Big(\sum_iX_i'QX_i\Big)^{-1}\Big[\sum_iX_i'Q\hat e_i\hat e_i'QX_i\Big]\Big(\sum_iX_i'QX_i\Big)^{-1},
$$

which is the cluster-robust formula of Lecture Note 6, Section 3 applied to the demeaned data.

## Two periods: fixed effects equals first differences

Let $$T = 2$$ and $$\Delta x_i = x_{i2} - x_{i1}$$, $$\Delta y_i = y_{i2} - y_{i1}$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$Qy_i = \tfrac12\Delta y_i\,(-1,\,1)'$$ | $$y_{i1} - \bar y_i = -\frac12\Delta y_i$$ and $$y_{i2} - \bar y_i = +\frac12\Delta y_i$$. |
| $$X_i'QX_i = \tfrac14\Delta x_i\Delta x_i'\,(-1,1)(-1,1)' = \tfrac12\Delta x_i\Delta x_i'$$ | $$(-1,1)(-1,1)' = 2$$ as an inner product. |
| $$X_i'Qy_i = \tfrac12\Delta x_i\Delta y_i$$ | Same step. |
| $$\hat\beta_{FE} = \Big(\sum_i\Delta x_i\Delta x_i'\Big)^{-1}\sum_i\Delta x_i\Delta y_i = \hat\beta_{FD}$$ | The factors $$\frac12$$ cancel. |

For $$T>2$$ the two estimators differ: first differences are more efficient if $$\varepsilon_{it}$$ follows a random walk, and fixed effects are more efficient if $$\varepsilon_{it}$$ is serially uncorrelated.

## What fixed effects changes in practice

1. **Variables that never change for a unit cannot be estimated.** If $$z_i$$ is constant over time, $$Qz_i = 0$$, so its column in the demeaned data is identically zero, $$E[X_i'QX_i]$$ is singular, and its coefficient is absorbed into $$a_i$$. Identification comes only from within-unit changes over time. For education in a wage panel, only workers whose schooling changes during the panel (people who return to study) contribute.
2. **Direction of the change.** If the omitted unit effect was positively correlated with the regressor, the pooled coefficient is too high (Section 2.1) and falls when fixed effects are added.
3. **Measurement error is amplified.** Let $$x_{it} = x^*_{it} + v_{it}$$ for one regressor, with $$v_{it}$$ independent over $$i$$ and $$t$$, mean zero, variance $$\sigma_v^2$$, and independent of $$x^*$$ and $$\varepsilon$$. The model in terms of the observed $$x$$ is $$y_{it} = \beta x_{it} + a_i + (\varepsilon_{it} - \beta v_{it})$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\tilde y_{it} = \beta\tilde x_{it} + \tilde\varepsilon_{it} - \beta\tilde v_{it}$$ | Demean; $$a_i$$ drops out. |
| $$\hat\beta_{FE} - \beta = \dfrac{\sum\tilde x_{it}(\tilde\varepsilon_{it} - \beta\tilde v_{it})}{\sum\tilde x_{it}^2}$$ | Insert into (2.2) with $$k = 1$$. |
| $$\operatorname{plim}\dfrac1{NT}\sum\tilde x_{it}\tilde\varepsilon_{it} = 0$$ | $$\tilde x_{it} = \tilde x^*_{it} + \tilde v_{it}$$ and both parts are uncorrelated with $$\tilde\varepsilon$$. |
| $$\operatorname{plim}\dfrac1{NT}\sum\tilde x_{it}\tilde v_{it} = E[\tilde v_{it}^2] = \sigma_v^2\big(1 - \tfrac1T\big)$$ | $$\tilde v_{it} = v_{it} - \bar v_i$$, and $$\operatorname{Var}(v_{it} - \bar v_i) = \sigma_v^2(1 - 1/T)$$. |
| $$\operatorname{plim}\dfrac1{NT}\sum\tilde x_{it}^2 = \sigma_w^2 + \sigma_v^2\big(1 - \tfrac1T\big)$$ | $$\sigma_w^2 = E[\tilde x^{*2}_{it}]$$ is the within variance of the true regressor. |
| $$\operatorname{plim}\hat\beta_{FE} = \beta\,\dfrac{\sigma_w^2}{\sigma_w^2 + \sigma_v^2(1 - 1/T)}$$ | Combine. |

Pooled OLS has the reliability ratio $$\sigma_*^2/(\sigma_*^2 + \sigma_v^2)$$ with $$\sigma_*^2 = \operatorname{Var}(x^*_{it})$$ (Lecture Note 4, Section 2.5). The total variance $$\sigma_*^2$$ contains the between-unit variance, which fixed effects discards, while the noise is not discarded in the same proportion. So $$\sigma_w^2\le\sigma_*^2$$ and the within ratio is the smaller one.

*Numerical check.* Let $$\sigma_*^2 = 1$$, $$\sigma_w^2 = 0.25$$, $$\sigma_v^2 = 0.25$$, $$T = 4$$. Pooled OLS: $$1/1.25 = 0.80$$. Fixed effects: $$0.25/(0.25 + 0.25\times0.75) = 0.25/0.4375\approx0.57$$. The fixed-effects estimate is attenuated much more. Standard errors also rise because less variation is left.

> **Intuition.** A trait that never changes is removed completely. A mistake in recording that changes randomly from year to year is not. After demeaning, the signal has been cut by a large share and the noise by a small one, so the noise makes up more of what remains and pulls the coefficient towards zero.

## Does the answer change if $$a_i$$ is uncorrelated with the regressors?

Suppose $$E[a_i\mid X_i] = 0$$ (the random-effects assumption). Then the following holds.

1. **Pooled OLS is consistent**, since $$u_{it} = a_i + \varepsilon_{it}$$ is uncorrelated with $$x_{it}$$, and so is fixed effects. Both are unbiased; fixed effects is merely less efficient because it discards the between-unit variation.
2. **Pooled OLS standard errors are wrong.** The error $$u_{it}$$ has variance $$\sigma_a^2 + \sigma_\varepsilon^2$$ and covariance $$\sigma_a^2$$ between any two periods of the same unit, so $$\operatorname{Var}(u_i) = \sigma_\varepsilon^2I_T + \sigma_a^2\iota_T\iota_T'$$. This is a generalised regression model (Lecture Note 6) with within-unit correlation $$\rho = \sigma_a^2/(\sigma_a^2 + \sigma_\varepsilon^2)$$, so the variance inflation of Lecture Note 6, Section 3 applies: pooled OLS needs standard errors clustered by unit.
3. **GLS (random effects) is efficient** and uses both within and between variation. Its consistency fails if $$E[a_i\mid X_i]\ne0$$, which is why a large gap between the fixed-effects and random-effects estimates is evidence against the random-effects assumption (the Hausman test).

# The Chow Test for a Structural Break

## Setup

Split the $$n$$ observations into $$n_1$$ before the suspected break (for example before 2016) and $$n_2$$ after, $$n = n_1 + n_2$$. Allow separate coefficient vectors:

$$
y_1 = X_1\beta_1 + u_1\quad(n_1\text{ observations}), \qquad y_2 = X_2\beta_2 + u_2\quad(n_2\text{ observations}), \qquad H_0:\beta_1 = \beta_2. \tag{3.1}
$$

Here $$X_1$$ is $$n_1\times k$$, $$X_2$$ is $$n_2\times k$$ and $$\beta_1,\beta_2$$ are $$k\times1$$. Assume $$u_1$$ and $$u_2$$ are independent, normal, with the same variance $$\sigma^2$$. Stacking,

$$
\begin{pmatrix}y_1\\y_2\end{pmatrix} = \begin{pmatrix}X_1&0\\0&X_2\end{pmatrix}\begin{pmatrix}\beta_1\\\beta_2\end{pmatrix} + \begin{pmatrix}u_1\\u_2\end{pmatrix}, \quad\text{that is,}\quad y = X\beta + u,
$$

an unrestricted model with $$2k$$ parameters. $$H_0$$ imposes $$k$$ restrictions $$R\beta = 0$$ with $$R = [I_k,\ -I_k]$$, since $$R\beta = \beta_1 - \beta_2$$. The restricted model is the pooled regression with $$k$$ parameters.

## The residual-sum-of-squares form

**Step 1.** The unrestricted $$X'X = \operatorname{diag}(X_1'X_1,\ X_2'X_2)$$ is block diagonal, so OLS on the stacked model gives $$b_j = (X_j'X_j)^{-1}X_j'y_j$$ for each sample separately, and
$$
RSS_{UR} = RSS_1 + RSS_2, \qquad RSS_j = e_j'e_j.
$$

**Step 2.** The restricted estimator is OLS on all $$n$$ observations, with residual sum of squares $$RSS_R$$.

**Step 3.** The test statistic is
$$
F = \frac{(RSS_R - RSS_{UR})/k}{RSS_{UR}/(n - 2k)}\sim F_{k,\,n-2k}\quad\text{under }H_0. \tag{3.2}
$$

Reject $$H_0$$ if $$F$$ exceeds the critical value: the relationship changed.

## Proof that $$RSS_R - RSS_{UR}$$ is a Wald quadratic form

Let $$b$$ be the unrestricted estimate and $$b_R$$ the restricted one, minimising $$(y - Xb)'(y - Xb)$$ subject to $$Rb = r$$ (here $$r = 0$$).

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\mathcal L = (y - Xb)'(y - Xb) + 2\lambda'(Rb - r)$$ | Lagrangian; the factor 2 is a convenience. |
| $$-2X'(y - Xb_R) + 2R'\lambda = 0$$ | First-order condition in $$b$$. |
| $$X'Xb_R = X'y - R'\lambda$$ | Rearrange. |
| $$b_R = b - (X'X)^{-1}R'\lambda$$ | $$b = (X'X)^{-1}X'y$$. |
| $$Rb_R = r\Rightarrow Rb - R(X'X)^{-1}R'\lambda = r$$ | Impose the constraint. |
| $$\lambda = [R(X'X)^{-1}R']^{-1}(Rb - r)$$ | Solve ($$R(X'X)^{-1}R'$$ is non-singular since $$R$$ has full row rank). |
| $$b - b_R = (X'X)^{-1}R'[R(X'X)^{-1}R']^{-1}(Rb - r)$$ | Substitute $$\lambda$$. |
| $$e_R = y - Xb_R = e_{UR} + X(b - b_R)$$ | $$e_{UR} = y - Xb$$. |
| $$e_R'e_R = e_{UR}'e_{UR} + (b - b_R)'X'X(b - b_R)$$ | Expand; $$X'e_{UR} = 0$$ kills the cross term. |
| $$RSS_R - RSS_{UR} = (Rb - r)'[R(X'X)^{-1}R']^{-1}R(X'X)^{-1}X'X(X'X)^{-1}R'[R(X'X)^{-1}R']^{-1}(Rb - r)$$ | Substitute $$b - b_R$$. |
| $$= (Rb - r)'[R(X'X)^{-1}R']^{-1}(Rb - r)$$ | The middle factors reduce to $$R(X'X)^{-1}R'$$ and cancel one inverse. |

For the Chow restriction, $$R(X'X)^{-1}R' = (X_1'X_1)^{-1} + (X_2'X_2)^{-1}$$ because $$X'X$$ is block diagonal and $$R = [I,-I]$$. Hence

$$
RSS_R - RSS_{UR} = (b_1 - b_2)'\big[(X_1'X_1)^{-1} + (X_2'X_2)^{-1}\big]^{-1}(b_1 - b_2). \tag{3.3}
$$

## Distribution under $$H_0$$

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$b_1 - b_2\sim N\Big(0,\ \sigma^2\big[(X_1'X_1)^{-1} + (X_2'X_2)^{-1}\big]\Big)$$ | Each $$b_j\sim N(\beta_j,\sigma^2(X_j'X_j)^{-1})$$, independent across samples, and $$\beta_1 = \beta_2$$ under $$H_0$$. |
| $$(RSS_R - RSS_{UR})/\sigma^2\sim\chi^2_k$$ | (3.3) is a quadratic form $$w'S^{-1}w$$ in a $$k$$-vector. |
| $$RSS_{UR}/\sigma^2\sim\chi^2_{n-2k}$$ | Residual sum of squares with $$2k$$ estimated parameters. |
| The two are independent | $$b$$ and $$e_{UR}$$ are independent under normality. |
| Ratio of the two divided by their degrees of freedom is $$F_{k,n-2k}$$ | Definition of $$F$$. |

The statistic equals the general Wald form
$$
F = \frac{(b_1 - b_2)'\big[(X_1'X_1)^{-1} + (X_2'X_2)^{-1}\big]^{-1}(b_1 - b_2)}{k\,s^2}, \qquad s^2 = \frac{RSS_1 + RSS_2}{n - 2k}.
$$

*Limiting check.* If the two sub-samples give identical estimates, $$b_1 = b_2$$, the pooled estimate $$b = (X_1'X_1 + X_2'X_2)^{-1}(X_1'X_1b_1 + X_2'X_2b_2)$$ is the same vector, $$RSS_R = RSS_{UR}$$ and $$F = 0$$. If the estimates are far apart relative to their sampling variance, the quadratic form is large and $$F$$ is large.

> **Intuition.** The test asks how much worse the fit becomes if one set of coefficients is forced to describe both periods. If the cost in squared residuals is large compared with the noise level, one line cannot describe both periods.

## The dummy-variable version

Let $$D_t = 1$$ for the post-break period and $$0$$ otherwise, and estimate

$$
y = X\beta + (D\odot X)\delta + u,
$$

where $$D\odot X$$ multiplies every column of $$X$$ by $$D$$. For the pre-break rows the model is $$X_1\beta$$; for the post-break rows it is $$X_2(\beta + \delta)$$. This is the stacked model of Section 3.1 with $$\beta_1 = \beta$$ and $$\beta_2 = \beta + \delta$$, a non-singular recombination of the parameters, so the fit and $$RSS_{UR}$$ are identical. $$H_0:\beta_1 = \beta_2$$ is $$H_0:\delta = 0$$ ($$k$$ restrictions), and the Chow test is the $$F$$-test of $$\delta = 0$$. A $$t$$-test on one $$\delta_j$$ shows which coefficient shifted. For a consumption function $$C_t = \alpha + \beta Y_t + u_t$$ with $$k = 2$$ (intercept and income), the numerator has 2 degrees of freedom and the denominator $$n - 4$$.

## When the assumptions fail

**Unequal error variances.** If $$\operatorname{Var}(u_1) = \sigma_1^2I$$ and $$\operatorname{Var}(u_2) = \sigma_2^2I$$, then $$\operatorname{Var}(b_1 - b_2) = \sigma_1^2(X_1'X_1)^{-1} + \sigma_2^2(X_2'X_2)^{-1}$$, and (3.2) is no longer $$F$$-distributed. Use the Wald statistic with estimated variances $$\hat V_1,\hat V_2$$ (robust if needed):
$$
W = (b_1 - b_2)'\big(\hat V_1 + \hat V_2\big)^{-1}(b_1 - b_2)\xrightarrow{d}\chi^2_k.
$$
With $$\hat V_j = s^2(X_j'X_j)^{-1}$$ and a common $$s^2$$, $$W = kF$$, so the two tests agree when the variances are equal.

**Too few post-break observations ($$n_2<k$$).** Then $$\beta_2$$ cannot be estimated from the second sample. Use the **Chow predictive test**, which adds one dummy for each post-break observation. Each such dummy makes its observation fit exactly, so the unrestricted residual sum of squares is $$RSS_1$$ with $$n_1 - k$$ degrees of freedom, and the $$n_2$$ restrictions set the dummy coefficients to zero:
$$
F = \frac{(RSS_R - RSS_1)/n_2}{RSS_1/(n_1 - k)}\sim F_{n_2,\,n_1-k}.
$$

**Break date unknown.** The test above takes the date as given. If the date is chosen after looking at the data, the null distribution of the largest $$F$$ over all candidate dates is not $$F$$, and critical values must be adjusted (sup-$$F$$ tests).

# Binary Dependent Variables: Logit and Probit

## Why the linear probability model is not enough

Let $$y_i\in\{0,1\}$$, for example $$y_i = 1$$ if person $$i$$ participates in the labour force, and let $$x_i$$ contain education, gender, ethnicity and a rural dummy. Because $$E[y_i\mid x_i] = P(y_i = 1\mid x_i)$$, a regression of $$y_i$$ on $$x_i$$ models the probability as $$x_i'\beta$$ (the linear probability model). It has two defects.

1. **Predicted probabilities fall outside $$[0,1]$$** for sufficiently extreme $$x_i$$.
2. **The error is heteroskedastic.** The variance of a Bernoulli variable with $$p_i = x_i'\beta$$ is $$\operatorname{Var}(y_i\mid x_i) = p_i(1 - p_i)$$, which depends on $$x_i$$ unless $$p_i$$ is constant (Lecture Note 6 applies).

## The latent-variable model

A model that keeps probabilities in $$[0,1]$$ is derived from an unobserved index. Let

$$
y_i^* = x_i'\beta + e_i, \qquad y_i = \begin{cases}1&\text{if }y_i^*>0,\\0&\text{otherwise,}\end{cases}
$$

where $$e_i$$ is independent of $$x_i$$ with a continuous, symmetric distribution with cdf $$F$$. Then

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$P(y_i = 1\mid x_i) = P(x_i'\beta + e_i>0) = P(e_i>-x_i'\beta)$$ | Definition of $$y_i$$. |
| $$= 1 - F(-x_i'\beta)$$ | Definition of the cdf. |
| $$= F(x_i'\beta)$$ | Symmetry of $$e_i$$: $$1 - F(-z) = F(z)$$. |

Two choices of $$F$$ are standard:

$$
\text{logit: }F(z) = \Lambda(z) = \frac{e^z}{1+e^z}, \qquad\text{probit: }F(z) = \Phi(z) = \int_{-\infty}^z\phi(s)\,ds.
$$

Both map the real line onto $$(0,1)$$ and increase in $$z$$. The scale of $$e_i$$ is not identified, because $$y_i^*>0$$ is unchanged if $$y_i^*$$ and $$e_i$$ are multiplied by a positive constant. The convention is to fix the error scale, with variance $$\pi^2/3$$ for the logistic and 1 for the normal. Coefficients from the two models are therefore not directly comparable.

## The likelihood

Observation $$i$$ contributes $$P(y_i\mid x_i) = F_i^{y_i}(1 - F_i)^{1-y_i}$$ with $$F_i = F(x_i'\beta)$$: this equals $$F_i$$ when $$y_i = 1$$ and $$1 - F_i$$ when $$y_i = 0$$. With independent observations,

$$
L(\beta) = \prod_{i=1}^nF_i^{y_i}(1 - F_i)^{1-y_i}, \qquad \ell(\beta) = \sum_{i=1}^n\big[y_i\ln F_i + (1 - y_i)\ln(1 - F_i)\big]. \tag{4.1}
$$

## The logit score

For the logit, $$F_i = \Lambda_i$$ and $$\Lambda'(z) = \Lambda(z)[1 - \Lambda(z)]$$. Because $$\partial(x_i'\beta)/\partial\beta = x_i$$,

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\dfrac{\partial\ell}{\partial\beta} = \sum_i\Big[\dfrac{y_i}{\Lambda_i} - \dfrac{1 - y_i}{1 - \Lambda_i}\Big]\Lambda_i(1 - \Lambda_i)x_i$$ | Chain rule on (4.1). |
| $$= \sum_i\big[y_i(1 - \Lambda_i) - (1 - y_i)\Lambda_i\big]x_i$$ | Distribute $$\Lambda_i(1 - \Lambda_i)$$. |
| $$= \sum_i(y_i - \Lambda_i)\,x_i$$ | $$y_i - y_i\Lambda_i - \Lambda_i + y_i\Lambda_i = y_i - \Lambda_i$$. |

The first-order condition is
$$
\sum_{i=1}^n(y_i - \Lambda_i)x_i = X'(y - \Lambda) = 0. \tag{4.2}
$$
This says that the residuals $$y_i - \Lambda_i$$ are orthogonal to the regressors, as in OLS. If $$x_i$$ contains an intercept, the first component of (4.2) gives $$\sum_i\hat\Lambda_i = \sum_iy_i$$: the fitted probabilities add up to the number of ones.

*Check.* With an intercept only, $$\Lambda_i = \Lambda(\beta_0)$$ is the same for all $$i$$, and (4.2) gives $$\hat\Lambda = \bar y$$, so $$\hat\beta_0 = \ln\big[\bar y/(1 - \bar y)\big]$$: the sample log-odds.

## Concavity and uniqueness

Differentiate the score again, using $$\Lambda_i' = \Lambda_i(1 - \Lambda_i)$$:

$$
H(\beta) = \frac{\partial^2\ell}{\partial\beta\partial\beta'} = -\sum_i\Lambda_i(1 - \Lambda_i)x_ix_i' = -X'DX, \qquad D = \operatorname{diag}\big(\Lambda_i(1 - \Lambda_i)\big).
$$

For any non-zero $$q\in\mathbb R^k$$,
$$
q'Hq = -\sum_i\Lambda_i(1 - \Lambda_i)(x_i'q)^2<0,
$$
because every weight $$\Lambda_i(1 - \Lambda_i)$$ is strictly positive and at least one $$x_i'q$$ is non-zero when $$X$$ has full column rank. So $$H$$ is negative definite everywhere, $$\ell$$ is globally strictly concave, and (4.2) has at most one solution. A solution exists unless the data are perfectly separated (some linear combination of $$x$$ predicts $$y$$ without error), in which case the maximum likelihood estimate is infinite.

## Newton-Raphson

Equation (4.2) is non-linear in $$\beta$$ and has no closed-form solution, so it is solved by iteration. The update is
$$
\beta^{(s+1)} = \beta^{(s)} - H\big(\beta^{(s)}\big)^{-1}\frac{\partial\ell}{\partial\beta}\Big\vert _{\beta^{(s)}} = \beta^{(s)} + (X'DX)^{-1}X'(y - \Lambda), \tag{4.3}
$$
with $$D$$ and $$\Lambda$$ evaluated at $$\beta^{(s)}$$. Since $$\ell$$ is concave, the iteration converges from any starting value to the unique maximiser, and typically within a few steps. Rewriting (4.3) as $$\beta^{(s+1)} = (X'DX)^{-1}X'D\,z^{(s)}$$ with $$z^{(s)} = X\beta^{(s)} + D^{-1}(y - \Lambda)$$ shows that each step is a weighted least squares regression, with weights $$\Lambda_i(1 - \Lambda_i)$$ (iteratively reweighted least squares).

## Inference

Maximum likelihood is consistent and asymptotically normal. The information matrix is $$\mathcal I = -E[H]$$, and because $$H$$ does not depend on $$y$$ it equals $$X'DX$$. As a check on the information-matrix equality, the variance of the score is
$$
E\Big[\sum_i(y_i - \Lambda_i)x_i\sum_j(y_j - \Lambda_j)x_j'\Big] = \sum_iE[(y_i - \Lambda_i)^2]x_ix_i' = \sum_i\Lambda_i(1 - \Lambda_i)x_ix_i' = X'DX,
$$
using independence across $$i$$ and $$\operatorname{Var}(y_i\mid x_i) = \Lambda_i(1 - \Lambda_i)$$. Hence
$$
\hat\beta\overset{a}{\sim}N\big(\beta,\ (X'DX)^{-1}\big), \qquad \widehat{\operatorname{Var}}(\hat\beta) = (X'\hat DX)^{-1},
$$
evaluated at the final iterate. A single coefficient is tested with the $$z$$-statistic $$\hat\beta_j/\operatorname{se}(\hat\beta_j)$$. Joint restrictions are tested by the Wald statistic $$(R\hat\beta - r)'[R\widehat{\operatorname{Var}}R']^{-1}(R\hat\beta - r)\sim\chi^2_q$$ or by the likelihood-ratio statistic $$2[\ell_{UR} - \ell_R]\sim\chi^2_q$$, where $$q$$ is the number of restrictions.

## The probit

For the probit, $$F_i = \Phi_i = \Phi(x_i'\beta)$$ and $$f_i = \phi(x_i'\beta)$$. The same steps as in Section 4.4, without the cancellation, give the score

$$
\frac{\partial\ell}{\partial\beta} = \sum_i\frac{y_i - \Phi_i}{\Phi_i(1 - \Phi_i)}\,\phi_i\,x_i = 0.
$$

The log-likelihood is also globally concave (this follows from the log-concavity of $$\Phi$$ and $$1 - \Phi$$), so the solution is again unique and found by the same iteration with $$D$$ replaced by $$\operatorname{diag}\big(\phi_i^2/[\Phi_i(1 - \Phi_i)]\big)$$ at the expected-Hessian version of the step. The asymptotic variance is $$\big(\sum_i\phi_i^2x_ix_i'/[\Phi_i(1 - \Phi_i)]\big)^{-1}$$.

## Interpretation: marginal effects and odds

The coefficients are **not** marginal effects. For a continuous regressor,
$$
\frac{\partial P(y_i = 1\mid x_i)}{\partial x_{ij}} = f(x_i'\beta)\,\beta_j, \qquad f = F',
$$
which for the logit is $$\Lambda_i(1 - \Lambda_i)\beta_j$$ and for the probit is $$\phi(x_i'\beta)\beta_j$$. The factor $$f>0$$ varies with $$x_i$$, so the effect is largest when the probability is near one half and smaller near zero or one. The sign of $$\beta_j$$ equals the sign of the marginal effect. For a dummy such as rural, the effect is the discrete difference $$F(x_i'\beta\text{ with }d = 1) - F(x_i'\beta\text{ with }d = 0)$$. The reported effect is usually evaluated at the sample means, or averaged over the sample.

In the logit the odds are $$\Lambda/(1 - \Lambda) = e^{x'\beta}$$, so $$\ln\text{odds} = x'\beta$$ is linear and a one-unit increase in $$x_j$$ multiplies the odds by $$e^{\beta_j}$$.

*Numerical check.* If $$\beta_j = 0.5$$, the odds rise by a factor $$e^{0.5}\approx1.65$$ for each one-unit increase in $$x_j$$. At $$p = 0.5$$ the marginal effect is $$0.5\times0.5\times0.5 = 0.125$$ (the product $$\Lambda(1-\Lambda) = 0.25$$ times $$\beta_j$$), so the probability rises by about 12.5 percentage points.

> **Intuition.** The index $$x'\beta$$ is moved along a fixed S-shaped curve. A given shift in the index changes the probability a lot in the middle of the curve and hardly at all in the tails, so one coefficient cannot give one marginal effect.

## Does the answer change with logit versus probit?

The two cdfs are very similar except in the tails, and the fitted probabilities and marginal effects are usually close. The coefficients differ only by the scale convention: the logistic error has standard deviation $$\pi/\sqrt3\approx1.81$$ against 1 for the normal, so logit coefficients are roughly 1.6 to 1.8 times probit coefficients. The logit has two practical advantages: the score (4.2) has a simple form, and the coefficients have an odds interpretation. The probit is preferred when the model is extended with normal errors, as in multivariate or panel probit models. Fixed effects cannot be handled by adding unit dummies in a non-linear model with small $$T$$, because the dummy coefficients are not consistent and contaminate $$\hat\beta$$ (the incidental-parameters problem); the conditional logit is the remedy.

# Past-Year Questions

## Final examination 2021, Question 4: testing for a structural break

> **Question.** Consumption is modelled as $$C_t = \alpha + \beta Y_t + u_t$$. Describe how to test whether the relationship changed after demonetisation in 2016.

**Solution.** Let $$n_1$$ be the observations before 2016 and $$n_2$$ those after, with $$k = 2$$ (intercept and income). Allow separate parameters: $$y_1 = X_1\beta_1 + u_1$$ and $$y_2 = X_2\beta_2 + u_2$$. The hypotheses are $$H_0:\beta_1 = \beta_2$$ ($$k$$ restrictions: both intercept and slope unchanged) against $$H_1$$: they differ. Assume normal homoskedastic errors with equal variance in both periods (Section 3.1).

1. Estimate each period by OLS and compute $$RSS_1$$ and $$RSS_2$$. The unrestricted residual sum of squares is $$RSS_{UR} = RSS_1 + RSS_2$$, with $$n_1 + n_2 - 2k$$ degrees of freedom.
2. Estimate the pooled regression on all $$n_1 + n_2$$ observations and compute $$RSS_R$$, with $$n_1 + n_2 - k$$ degrees of freedom.
3. Compute
$$
F = \frac{(RSS_R - RSS_{UR})/k}{RSS_{UR}/(n_1 + n_2 - 2k)},
$$
which follows an $$F$$ distribution with $$k$$ and $$n_1 + n_2 - 2k$$ degrees of freedom under $$H_0$$ (Section 3.3).
4. Reject $$H_0$$, concluding that there was a structural break at demonetisation, if $$F$$ exceeds the critical value.

The same test is the $$F$$-test of $$\delta = 0$$ in $$y = X\beta + (D\odot X)\delta + u$$, with $$D = 1$$ after 2016 (Section 3.4). If the error variances differ between the two periods, replace $$F$$ by the Wald statistic $$(b_1 - b_2)'(\hat V_1 + \hat V_2)^{-1}(b_1 - b_2)\sim\chi^2_k$$ (Section 3.5).

> **Intuition.** If one consumption line fits both periods as well as two separate lines do, there is no break. A large $$F$$ means forcing a single line costs too much in squared residuals.

## Final examination 2021, Question 5: a binary participation variable

> **Question.** The dependent variable is a labour-force participation indicator $$y_i$$ ($$y_i = 1$$ if person $$i$$ participates), and the explanatory variables are education, gender, ethnicity and a rural dummy. Describe the model and how you would estimate it.

**Solution.** Use a **logit** (or probit) model estimated by maximum likelihood, because the linear probability model can give probabilities outside $$[0,1]$$ and has heteroskedastic errors (Section 4.1). The model is

$$
P(y_i = 1\mid x_i) = F(x_i'\beta), \qquad F(z) = \frac{e^z}{1+e^z}\ \text{(logit)}\quad\text{or}\quad\Phi(z)\ \text{(probit)},
$$

where $$x_i$$ contains education, gender, ethnicity and a rural dummy together with a constant. It arises from a latent index $$y_i^* = x_i'\beta + e_i$$ with $$y_i = 1\{y_i^*>0\}$$ and a symmetric error (Section 4.2).

1. **Likelihood.** $$L(\beta) = \prod_iF_i^{y_i}(1 - F_i)^{1-y_i}$$ with $$F_i = F(x_i'\beta)$$.
2. **Log-likelihood.** $$\ell(\beta) = \sum_i[y_i\ln F_i + (1 - y_i)\ln(1 - F_i)]$$.
3. **First-order condition.** For the logit it is $$\sum_i(y_i - \Lambda_i)x_i = 0$$, which has no closed-form solution. Solve it by Newton-Raphson, $$\beta^{(s+1)} = \beta^{(s)} + (X'DX)^{-1}X'(y - \Lambda)$$ with $$D = \operatorname{diag}(\Lambda_i(1 - \Lambda_i))$$. The Hessian $$-X'DX$$ is negative definite, so the log-likelihood is globally concave and the solution is unique (Sections 4.4 to 4.6).
4. **Inference.** The estimator is consistent and asymptotically $$N(\beta,(X'DX)^{-1})$$. Test single coefficients with $$z$$-statistics and joint restrictions with Wald or likelihood-ratio tests (Section 4.7).
5. **Interpretation.** Report marginal effects $$f(x_i'\beta)\beta_j$$, because the coefficients are not marginal effects. For the rural dummy, report the difference in fitted probability between $$d = 1$$ and $$d = 0$$. In the logit, $$e^{\beta_j}$$ is the multiplicative change in the odds. All fitted probabilities lie in $$(0,1)$$ by construction (Section 4.9).

> **Intuition.** The model fits an S-shaped curve to the share of participants as a function of the explanatory variables. Maximum likelihood chooses the coefficients that make the observed pattern of participants and non-participants most probable.

## Final examination 2024, Question 1: reading a table of wage regressions with performance-pay jobs

> **Question.** The dependent variable is log wages. The table reports, with standard errors in brackets, columns (1) and (2) estimate the performance-pay and other jobs separately; column (3) is a pooled regression with an interaction of education and a performance-pay job; column (4) adds worker fixed effects. (a) Compare the return to education in performance-pay and other jobs using column (3). (b) The coefficient on education falls from column (3) to column (4). Why, and is the fall large? (c) Should homoskedasticity-only or heteroskedasticity-robust standard errors be used?

**Solution.** The numbers are read from the table: in column (3) years of education is $$0.0637$$ ($$0.0040$$) and education $$\times$$ performance-pay job is $$0.0365$$ ($$0.0071$$); in column (4), with worker fixed effects, the two coefficients are $$0.0167$$ ($$0.0091$$) and $$0.0169$$ ($$0.0048$$). The sample has 26,146 observations.

*(a) Return to education in performance-pay (PP) versus non-PP jobs.* Column (3) is a pooled regression with an interaction (Lecture Note 3, Section 4), so the return to education is $$b$$ in non-PP jobs and $$b + c$$ in PP jobs:

$$
\text{non-PP jobs: }0.0637,\qquad \text{PP jobs: }0.0637 + 0.0365 = 0.1002.
$$

Because the dependent variable is in logs, these are about 6.4 and 10.0 log points per year of schooling (6.6 and 10.5 percent when converted exactly by $$e^\beta - 1$$). The return is **higher in performance-pay jobs** by 0.0365 log points per year. This difference is the interaction coefficient, and it is statistically significant:

$$
t = \frac{0.0365}{0.0071}\approx5.1, \qquad 95\%\text{ CI} = 0.0365\pm1.96\times0.0071 = [0.023,\ 0.050].
$$

The interval excludes zero, so the difference is significant at the 1 percent level ($$p<0.01$$). Columns (1) and (2), which estimate the two samples separately, give 0.0929 and 0.0665, a gap of 0.0264. It differs from 0.0365 because column (3) forces all other coefficients to be the same in the two job types, while the separate regressions let every coefficient differ. The performance-pay dummy ($$-0.4526$$) is the log wage gap at zero years of education and should not be read alone.

*(b) Why the education coefficient falls from 0.0637 to 0.0167.* The fall is 0.047, about three quarters of the original estimate, so in economic terms it is **large**. In column (4) the coefficient on education, $$0.0167$$ with standard error $$0.0091$$ ($$t\approx1.8$$), is not statistically significant at the 5 percent level, so the fixed-effects regression does not detect a return to education distinct from zero. Explanations, in order of importance:

1. **Omitted-variable (ability) bias in the pooled estimate.** Column (3) compares different workers. Workers with more schooling also tend to have more ability, motivation and family advantage, which raise wages directly. These unobserved traits are in the error and are positively correlated with education, so pooled OLS attributes part of their effect to education (Section 2.1). Worker dummies remove every time-invariant characteristic, so the fixed-effects coefficient is purged of this bias (Section 2.7, point 2).
2. **Different identifying variation.** With fixed effects the education coefficient is identified only from workers whose schooling changes during the panel (people who go back to study). These workers are a small, selected group, and the return for them may differ from the average return, and there is less variation left, so standard errors rise (Section 2.7, point 1).
3. **Measurement error.** Demeaning removes much of the true variation in education but not the reporting noise, so the noise share rises and attenuation towards zero is worse in the fixed-effects regression (Section 2.7, point 3: the factor falls from $$\sigma_*^2/(\sigma_*^2+\sigma_v^2)$$ to $$\sigma_w^2/(\sigma_w^2 + \sigma_v^2(1 - 1/T))$$). Part of the fall can therefore be spurious, and the true return probably lies between the two estimates.

The interaction coefficient also falls, from 0.0365 to 0.0169, but remains statistically significant ($$t = 0.0169/0.0048\approx3.5$$): selection on unobserved ability explains roughly half of the extra return in performance-pay jobs, but not all of it.

*(c) Homoskedasticity-only or heteroskedasticity-robust standard errors.* The **heteroskedasticity-robust** method is the more appropriate of the two.

- The homoskedasticity-only formula assumes $$\operatorname{Var}(\varepsilon\mid X) = \sigma^2I$$ and reports $$s^2(X'X)^{-1}$$. In wage data the error variance almost surely differs across workers: it depends on education, experience, occupation and especially on whether pay is linked to performance (commission pay is more variable). When $$\operatorname{Var}(\varepsilon\mid X) = \sigma^2\Omega$$ with $$\Omega\ne I$$, the true variance is $$(X'X)^{-1}X'(\sigma^2\Omega)X(X'X)^{-1}$$, so the homoskedasticity-only standard errors are inconsistent and tests have the wrong size (Lecture Note 6, Section 2.2).
- Robust standard errors, $$(X'X)^{-1}\big[\sum_ie_i^2x_ix_i'\big](X'X)^{-1}$$, are valid whether or not the errors are heteroskedastic. With 26,146 observations the cost of using them when errors are homoskedastic is negligible.
- Because this is panel data on workers, the same worker appears in several years and the errors of one worker are very likely correlated over time. Heteroskedasticity-robust errors do not handle that, so best practice is to cluster the standard errors by worker. This matters most in the fixed-effects column (Section 2.5 and Lecture Note 6, Section 3).

> **Intuition.** Pooled OLS compares one worker with another, and cannot tell the effect of schooling from the effect of whatever kind of person gets more schooling. Fixed effects compares each worker with herself, which answers a narrower question using far less variation.

# Summary {-}

In the panel model $$y_{it} = x_{it}'\beta + a_i + \varepsilon_{it}$$, pooled OLS is inconsistent when the unit effect $$a_i$$ is correlated with $$x_{it}$$. The within transformation $$Q = I_T - \frac1T\iota_T\iota_T'$$ removes $$a_i$$ because $$Q\iota_T = 0$$, giving $$\hat\beta_{FE} = (\sum_iX_i'QX_i)^{-1}\sum_iX_i'Qy_i$$, which equals the dummy-variable regression by the Frisch-Waugh-Lovell theorem and equals first differences when $$T = 2$$. It is consistent under strict exogeneity, has variance $$\sigma^2(\sum_iX_i'QX_i)^{-1}$$ with variance estimator divisor $$NT - N - k$$, cannot estimate time-invariant regressors, and amplifies measurement error: the attenuation factor becomes $$\sigma_w^2/(\sigma_w^2 + \sigma_v^2(1 - 1/T))$$. If $$a_i$$ is uncorrelated with $$x_{it}$$, pooled OLS is consistent but needs clustered standard errors, and random-effects GLS is more efficient.

The Chow test of $$H_0:\beta_1 = \beta_2$$ across two sub-samples is $$F = [(RSS_R - RSS_{UR})/k]/[RSS_{UR}/(n - 2k)]\sim F_{k,n-2k}$$, where $$RSS_{UR} = RSS_1 + RSS_2$$. The numerator equals the Wald form $$(b_1 - b_2)'[(X_1'X_1)^{-1} + (X_2'X_2)^{-1}]^{-1}(b_1 - b_2)$$, which follows from the restricted least-squares solution. It is identical to the $$F$$-test of $$\delta = 0$$ in the dummy-interaction model; with unequal error variances a Wald $$\chi^2_k$$ test with $$\hat V_1 + \hat V_2$$ replaces it, and with $$n_2<k$$ the predictive form is used.

For a binary outcome the model $$P(y = 1\mid x) = F(x'\beta)$$ follows from a latent index with symmetric errors, with $$F$$ logistic (logit) or normal (probit). The log-likelihood $$\sum[y\ln F + (1-y)\ln(1-F)]$$ gives the logit score $$X'(y - \Lambda) = 0$$, a negative definite Hessian $$-X'DX$$ with $$D = \operatorname{diag}(\Lambda(1-\Lambda))$$ (so the maximiser is unique), Newton-Raphson updates $$\beta + (X'DX)^{-1}X'(y - \Lambda)$$ and asymptotic variance $$(X'DX)^{-1}$$. Coefficients are not marginal effects: the effect of a continuous regressor is $$f(x'\beta)\beta_j$$, and in the logit $$e^{\beta_j}$$ multiplies the odds.
