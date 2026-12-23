---
layout: single
title: "Note 3 Dummy Variables Interactions and Functional Form"
date: 2026-12-06
subject: "Econometrics I"
toc: true
wide: true
order: 3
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

This section lists the results used later without derivation. The regression notation is that of Lecture Note 1: $$y$$ is the dependent variable, $$X$$ the matrix of regressors, $$b$$ the OLS estimator, and the index $$i$$ labels the observation.

| Result | Meaning | Used in |
|:--------------------------|:-----------------------------------|:------------|
| $$\dfrac{d\ln x}{dx} = \dfrac1x$$ and $$\dfrac{d\,e^{x}}{dx} = e^{x}$$ | Derivatives of the natural logarithm and the exponential. | 3.2, 3.3 |
| $$\ln(a b) = \ln a + \ln b$$ and $$\ln(a^{c}) = c\ln a$$ | Logarithms turn products into sums and powers into multiples. | 3.1 |
| $$\ln(1+r) \approx r$$ for small $$r$$, because $$\ln(1+r) = r - r^2/2 + \dots$$ | A small log difference is approximately a proportional change. | 2.2, 3.2 |
| $$e^{\ln a} = a$$ | The exponential undoes the logarithm. | 2.2, 3.1 |
| $$\Delta\ln y \approx \Delta y/y$$ | A change in the log of a variable is approximately its proportional change. | 3.2 |
| $$\operatorname{Var}(a_1b_1 + a_2b_2) = a_1^2\operatorname{Var}(b_1) + a_2^2\operatorname{Var}(b_2) + 2a_1a_2\operatorname{Cov}(b_1,b_2)$$ | Variance of a linear combination of two random variables. | 4.1, 6.2 |
| $$\operatorname{Var}(R b) = R\operatorname{Var}(b)R'$$ | Variance of a linear combination of a vector, with $$R$$ a row or matrix of constants. | 4.1, 6.2 |
| $$\hat y$$ and $$e$$ depend on $$X$$ only through its column space | Replacing $$X$$ by $$XP$$ with $$P$$ non-singular leaves fitted values and residuals unchanged (Lecture Note 1, Section 4.2). | 2.3 |
| Frisch-Waugh-Lovell theorem | Slopes of a multiple regression equal slopes from regressing residualised $$y$$ on residualised regressors (Lecture Note 1, Section 2.4). | 2.4 |
| $$t$$ and $$F$$ tests and their large-sample versions | Lecture Note 1, Section 3.5, and Lecture Note 2, Sections 3.3 and 3.4. | 6 |

## What a dummy variable is

A **dummy variable** $$d_i$$ takes the value 1 if observation $$i$$ has a characteristic and 0 otherwise. Examples are a college degree, female, a performance-pay job, or a given quarter. A dummy is an ordinary regressor in every respect. Only its interpretation differs, because it cannot change by a small amount: it switches a group on or off.

# Dummy Variables

## A single dummy variable

Consider

$$
y = \beta_1 + \beta_2 x + \beta_3 d + \varepsilon, \tag{2.1}
$$

where $$x$$ is a continuous regressor and $$d$$ is a dummy. Take conditional expectations under A3 ($$E[\varepsilon\mid x,d] = 0$$).

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$E[y\mid x, d=1] = \beta_1 + \beta_3 + \beta_2x$$ | Set $$d = 1$$ in (2.1). |
| $$E[y\mid x, d=0] = \beta_1 + \beta_2x$$ | Set $$d = 0$$ in (2.1). |
| $$E[y\mid x, d=1] - E[y\mid x, d=0] = \beta_3$$ | Subtract the second line from the first. |

So $$\beta_3$$ is the shift in the intercept: the average difference in $$y$$ between the two groups at the same value of $$x$$. The two groups share the same slope $$\beta_2$$, which is an assumption that Section 4.3 relaxes.

> **Intuition.** The regression draws two parallel lines, one for each group, and $$\beta_3$$ is the vertical distance between them.

## The effect of a dummy in a log-linear model

Now let the dependent variable be a logarithm:

$$
\ln y = \beta_1 + \beta_2x + \beta_3d + \varepsilon . \tag{2.2}
$$

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$y = \exp(\beta_1 + \beta_2x + \beta_3d)\,e^{\varepsilon}$$ | Exponentiate both sides of (2.2). |
| $$E[y\mid x,d] = \exp(\beta_1 + \beta_2x + \beta_3d)\,E[e^{\varepsilon}\mid x,d]$$ | The exponential factor is a function of the regressors. |
| $$E[e^{\varepsilon}\mid x,d] = \kappa$$, a constant not depending on $$x$$ or $$d$$ | Assume $$\varepsilon$$ is independent of the regressors. |
| $$\dfrac{E[y\mid x,d=1]}{E[y\mid x,d=0]} = \dfrac{\exp(\beta_1+\beta_2x+\beta_3)\kappa}{\exp(\beta_1+\beta_2x)\kappa} = e^{\beta_3}$$ | Divide the two conditional means; everything cancels except $$e^{\beta_3}$$. |
| $$\dfrac{E[y\mid x,d=1] - E[y\mid x,d=0]}{E[y\mid x,d=0]} = e^{\beta_3} - 1$$ | Subtract one from the ratio. |

So moving from $$d = 0$$ to $$d = 1$$ changes the conditional mean of $$y$$ by $$100(e^{\beta_3} - 1)$$ percent. This is close to $$100\beta_3$$ percent only when $$\beta_3$$ is small, because $$e^{\beta_3} - 1 \approx \beta_3 + \beta_3^2/2$$.

*Numerical check.* If $$\beta_3 = 0.40$$, the exact effect is $$e^{0.40} - 1 = 0.492$$, that is 49.2 percent, whereas the approximation gives 40 percent. If $$\beta_3 = 0.05$$, the exact effect is 5.13 percent against 5 percent.

> **Intuition.** In a log model every regressor shifts $$y$$ by a multiplicative factor. A dummy multiplies the conditional mean by $$e^{\beta_3}$$, so the proportional change is $$e^{\beta_3} - 1$$ rather than $$\beta_3$$ itself.

> **Remark.** A common mistake is to read $$100\beta_3$$ as the exact percentage effect of a dummy when $$\vert \beta_3\vert $$ is large. A second is to forget that the constant $$\kappa = E[e^{\varepsilon}]$$ matters when predicting the level of $$y$$ but cancels from a ratio of means.

## Several categories and the dummy variable trap

For a categorical variable with $$m$$ categories (quarters, regions, education levels), define $$m$$ dummies $$D_1,\dots,D_m$$, where $$D_{ji} = 1$$ if observation $$i$$ is in category $$j$$. Every observation is in exactly one category, so $$D_{1i} + \dots + D_{mi} = 1$$.

**The trap.** If a constant and all $$m$$ dummies are included, the dummies sum to the constant column:

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\sum_{j=1}^mD_j = \iota$$ | Each observation is in exactly one category. |
| $$X c = 0$$ for $$c = (-1, 1, 1, \dots, 1)'$$ | The first column of $$X$$ is $$\iota$$, the rest are $$D_1,\dots,D_m$$, and $$-\iota + \sum_jD_j = 0$$. |
| $$\operatorname{rank}(X) < m + 1$$ | A non-zero vector $$c$$ with $$Xc = 0$$ means the columns are linearly dependent. |
| $$X'X$$ is singular | A2 fails (Lecture Note 1, Section 2.1). |

This is **perfect multicollinearity**, called the dummy variable trap. Two fixes exist, and they give identical fitted values.

1. **Drop one dummy and keep the constant.** The dropped category is the *base category*. Each remaining coefficient is the difference between that category's mean and the base category's mean.
2. **Keep all $$m$$ dummies and drop the constant.** Each coefficient is the mean of its own category.

**The two fixes are equivalent.** Let $$X_A = [\iota\; D_2\;\cdots\; D_m]$$ be fix 1 and $$X_B = [D_1\;D_2\;\cdots\; D_m]$$ be fix 2. Since $$D_1 = \iota - \sum_{j\ge2}D_j$$, the columns of $$X_B$$ are linear combinations of the columns of $$X_A$$:

$$
X_B = X_AP, \qquad P = \begin{pmatrix} 1 & 0 & \cdots & 0\\ -1 & 1 & & \\ \vdots & & \ddots & \\ -1 & 0 & & 1\end{pmatrix}.
$$

The matrix $$P$$ is lower triangular with ones on the diagonal, so it is non-singular. By the result of Lecture Note 1, Section 4.2 (invariance to a change of regressors), the fitted values, residuals, $$SSR$$ and $$R^2$$ are identical, and only the coefficients are re-labelled. Concretely, in fix 1 the coefficient on $$D_j$$ equals $$\bar y_j - \bar y_1$$ (mean of category $$j$$ minus mean of the base category 1), and the constant equals $$\bar y_1$$. In fix 2 the coefficient on $$D_j$$ is $$\bar y_j$$.

> **Intuition.** Every dummy-based parametrisation describes the same $$m$$ group means. The base category merely decides what the constant means and what each dummy coefficient is measured against.

## Seasonal dummies and the Frisch-Waugh-Lovell theorem

Take quarterly consumption $$C_t$$ and income $$X_t$$. Let $$D_1,D_2,D_3$$ be dummies for quarters one to three, with quarter four as the base:

$$
C_t = \beta X_t + s_1D_{1t} + s_2D_{2t} + s_3D_{3t} + s_4 + \varepsilon_t .
$$

Here $$t$$ labels the quarter, $$s_1,s_2,s_3$$ are the seasonal shifts relative to the fourth quarter and $$s_4$$ is the fourth-quarter intercept.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| Partition the regressors into $$X_1 = [D_1\;D_2\;D_3\;\iota]$$ and $$X_2 = X_t$$ | The seasonal block and the income variable. |
| $$b_\beta = (X_2'M_1X_2)^{-1}X_2'M_1C$$ | Frisch-Waugh-Lovell (Lecture Note 1, Section 2.4). |
| $$M_1X_2$$ is the residual of $$X_t$$ after regressing it on the seasonal dummies | Definition of $$M_1$$. Regressing on dummies subtracts the quarter-specific mean. |
| $$M_1C$$ is the residual of $$C_t$$ after the same regression | Same step. |

Hence the coefficient on $$X_t$$ equals the slope from this two-step procedure: regress $$C_t$$ and $$X_t$$ each on the seasonal dummies, keep the two residual series (seasonally adjusted data), and regress the $$C$$-residuals on the $$X$$-residuals. Including the dummies removes the fixed seasonal effect from both series.

> **Intuition.** Seasonal dummies are a regression-based way of seasonally adjusting the data. The slope is estimated from the variation in $$C$$ and $$X$$ that remains once each quarter's average level has been subtracted.

## Ordered categories

Let education take four levels: high school (base), bachelor's ($$B$$), master's ($$M$$) and PhD ($$P$$). A single linear term $$\text{income} = \beta_1 + \beta_2\,\text{age} + \beta_3E$$, with $$E$$ coded 0 to 3, assumes each extra level adds the same amount, which is unrealistic. The flexible model uses one dummy per non-base level:

$$
\text{income} = \beta_1 + \beta_2\,\text{age} + \delta_BB + \delta_MM + \delta_PP + \varepsilon. \tag{2.3}
$$

Two codings are in use, and each is a non-singular re-parametrisation of the other.

**Exclusive coding.** $$B = 1$$ only for people whose highest level is a bachelor's degree, $$M = 1$$ only for master's, $$P = 1$$ only for a PhD. The conditional mean at a given age is $$\beta_1 + \beta_2\,\text{age}$$ for high school, plus $$\delta_B$$, $$\delta_M$$ or $$\delta_P$$ for the other levels. The coefficients are differences from the base category, and the marginal increments between adjacent levels are:

| Step | Increment in mean income |
|:--------------------------|:----------------------------|
| High school to bachelor's | $$\delta_B$$ |
| Bachelor's to master's | $$\delta_M - \delta_B$$ |
| Master's to PhD | $$\delta_P - \delta_M$$ |

**Cumulative coding.** $$B = 1$$ for everyone with *at least* a bachelor's degree, $$M = 1$$ for at least a master's, and $$P = 1$$ for a PhD. A person with a PhD has $$B = M = P = 1$$. The conditional mean for a PhD holder is $$\beta_1 + \beta_2\,\text{age} + \delta_B + \delta_M + \delta_P$$, so the coefficients themselves are the marginal increments: $$\delta_B$$ for high school to bachelor's, $$\delta_M$$ for bachelor's to master's and $$\delta_P$$ for master's to PhD.

Do not include a dummy for every level together with a constant (Section 2.3).

> **Remark.** Whichever coding is used, state it before interpreting the coefficients. A model with exclusive dummies and a model with cumulative dummies are re-parametrisations of each other by a non-singular matrix, so they fit identically, but the coefficients mean different things.

## Does the answer change if the dummy is coded 0/1 or 1/2?

Suppose the dummy is recoded as $$d^* = a + cd$$ with $$c \ne 0$$, for example $$d^* \in \{1,2\}$$. Then $$d = (d^* - a)/c$$. Substituting into (2.1) gives $$y = (\beta_1 - a\beta_3/c) + \beta_2x + (\beta_3/c)d^* + \varepsilon$$. The slope on the dummy is rescaled by $$1/c$$ and the intercept shifts, but the fitted values, residuals and $$R^2$$ are unchanged, since the new regressor matrix is a non-singular recombination of the old one. The *difference between the two groups' conditional means* is the same: it is $$\beta_3$$ in the first coding and $$(\beta_3/c)\times c = \beta_3$$ in the second. Only the 0/1 coding makes the coefficient itself equal to that difference.

# Functional Form

## Three forms and the meaning of the slope

| Model | Specification | Meaning of the slope coefficient |
|:--------------------------|:--------------------------|:----------------------------------------|
| Linear | $$y = \beta_1 + \beta_2x + \varepsilon$$ | $$\beta_2 = dy/dx$$, the change in $$y$$ for a one-unit change in $$x$$ |
| Log-log (constant elasticity) | $$\ln y = \ln\alpha + \sum_j\beta_j\ln x_j + \varepsilon$$ | $$\beta_j$$ is the elasticity of $$y$$ with respect to $$x_j$$ |
| Semi-log | $$\ln y = \beta_1 + \beta_2x + \varepsilon$$ | $$\beta_2$$ is the semi-elasticity: the proportional change in $$y$$ per unit of $$x$$ |

## Derivation of the log-log elasticity

The elasticity of $$y$$ with respect to $$x_j$$ is defined as $$\dfrac{dy}{dx_j}\cdot\dfrac{x_j}{y}$$, the percentage change in $$y$$ caused by a one percent change in $$x_j$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\ln y = \ln\alpha + \sum_j\beta_j\ln x_j + \varepsilon$$ | The model. |
| $$\dfrac{\partial\ln y}{\partial\ln x_j} = \beta_j$$ | Differentiate with respect to $$\ln x_j$$, holding the other terms and $$\varepsilon$$ fixed. |
| $$\dfrac{\partial\ln y}{\partial\ln x_j} = \dfrac{\partial y/y}{\partial x_j/x_j} = \dfrac{\partial y}{\partial x_j}\cdot\dfrac{x_j}{y}$$ | Chain rule: $$d\ln y = dy/y$$ and $$d\ln x_j = dx_j/x_j$$. |
| $$\dfrac{\partial y}{\partial x_j}\cdot\dfrac{x_j}{y} = \beta_j$$ | Combine the two lines. This is the elasticity. |

So a one percent rise in $$x_j$$ changes $$y$$ by about $$\beta_j$$ percent, and the elasticity is constant over the whole sample. The case $$\beta_j = 1$$ is **unit elasticity**: $$y$$ moves one for one in proportional terms with $$x_j$$.

## Derivation of the semi-log slope

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\ln y = \beta_1 + \beta_2x + \varepsilon$$ | The model. |
| $$\dfrac{\partial\ln y}{\partial x} = \beta_2$$ | Differentiate with respect to $$x$$. |
| $$\dfrac{\partial\ln y}{\partial x} = \dfrac1y\dfrac{\partial y}{\partial x}$$ | Chain rule. |
| $$\dfrac{1}{y}\dfrac{\partial y}{\partial x} = \beta_2$$ | Combine. The proportional change in $$y$$ per unit of $$x$$ is $$\beta_2$$. |

Multiply by 100 for a percentage. For a large change in $$x$$, apply the exact formula of Section 2.2.

> **Intuition.** In a log-log model proportional changes are the natural unit for both variables, so the slope is a pure number free of units. In a semi-log model $$x$$ is measured in its own units and $$y$$ in proportions, so the slope reads as a growth rate per unit of $$x$$.

> **Remark.** If $$y$$ is in logs, a predicted *level* of $$y$$ requires the factor $$E[e^{\varepsilon}]$$, not just $$\exp(\hat\beta_1 + \hat\beta_2x)$$. If $$\varepsilon \sim N(0,\sigma^2)$$, the factor equals $$e^{\sigma^2/2}$$.

# Interaction Terms

## A continuous variable interacted with another continuous variable

To let the effect of speed $$S$$ on the damage $$D$$ depend on the road condition $$W$$, write

$$
E[D\mid S,W] = \beta_1 + \beta_2S + \beta_3W + \beta_4SW. \tag{4.1}
$$

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\dfrac{\partial E[D\mid S,W]}{\partial S} = \beta_2 + \beta_4W$$ | Differentiate (4.1) with respect to $$S$$; $$W$$ is held fixed. |

The marginal effect of $$S$$ is not a constant: it changes linearly with $$W$$, and $$\beta_4$$ is the change in that effect per unit of $$W$$. The coefficient $$\beta_2$$ alone is the effect of $$S$$ only when $$W = 0$$.

**Standard error of the marginal effect.** To build a confidence interval for the effect at a given $$W = w$$, estimate it by $$b_2 + b_4w$$, which is a linear combination of OLS coefficients with weights $$(1, w)$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\operatorname{Var}(b_2 + b_4w) = \operatorname{Var}(b_2) + w^2\operatorname{Var}(b_4) + 2w\operatorname{Cov}(b_2,b_4)$$ | Variance of a linear combination (Section 1). |
| $$\widehat{\operatorname{Var}}(\cdot)$$ uses $$s^2(X'X)^{-1}$$ for each variance and covariance | Lecture Note 1, Section 3.4. |
| $$\mathrm{se}(b_2 + b_4w) = \sqrt{\widehat{\operatorname{Var}}(b_2 + b_4w)}$$ | Definition of the standard error. |

The interval is $$b_2 + b_4w \pm t\cdot\mathrm{se}(b_2 + b_4w)$$. Note that the covariance term is needed; using only the two standard errors reported in a table is not enough.

## Two-way dummies

In the model

$$
\text{wage}_i = \alpha + \beta_1\,\text{College}_i + \beta_2\,\text{Female}_i + \beta_3\,(\text{College}_i\times\text{Female}_i) + \varepsilon_i,
$$

the four group means are obtained by setting the two dummies.

| Group | Conditional mean of wage |
|:--------------------------|:----------------------------|
| Men without college | $$\alpha$$ |
| Men with college | $$\alpha + \beta_1$$ |
| Women without college | $$\alpha + \beta_2$$ |
| Women with college | $$\alpha + \beta_1 + \beta_2 + \beta_3$$ |

| Coefficient | Meaning | How it is obtained |
|:--------------------------|:----------------------------|:----------------------------------|
| $$\alpha$$ | Mean wage of men without a college degree (the base group) | First row |
| $$\beta_1$$ | College premium for men | Second row minus first row |
| $$\beta_2$$ | Gender gap among workers without college | Third row minus first row |
| $$\beta_3$$ | Difference between the college premium of women and the college premium of men | $$[(\alpha+\beta_1+\beta_2+\beta_3) - (\alpha+\beta_2)] - [(\alpha+\beta_1) - \alpha] = \beta_3$$ |

A $$t$$-test of $$\beta_3 = 0$$ tests whether the effect of college differs by gender.

## A continuous variable interacted with a dummy

Let log wages depend on education $$E$$ and a performance-pay dummy $$PP$$:

$$
\ln w = a + bE + cPP + g\,(E\times PP) + \varepsilon .
$$

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\dfrac{\partial\ln w}{\partial E}\Big\vert _{PP=0} = b$$ | Set $$PP = 0$$ and differentiate. |
| $$\dfrac{\partial\ln w}{\partial E}\Big\vert _{PP=1} = b + g$$ | Set $$PP = 1$$ and differentiate. |

The return to education is $$b$$ in jobs without performance pay and $$b + g$$ in jobs with it, and $$g$$ is the difference. The dummy coefficient $$c$$ is the gap in log wages at $$E = 0$$ and should not be read on its own.

*Equivalence with separate regressions.* Running two separate regressions (one per group) is the same as a single regression in which *every* regressor, including the constant, is interacted with the dummy. A single regression with only $$E$$ interacted forces the other coefficients to be common to both groups. The two procedures therefore give different slope estimates in general.

> **Intuition.** An interaction lets the effect of one variable depend on the level of another. Without it the model forces parallel effects; with it the regression fits a different slope for each value of the other variable.

## Where endogeneity comes from

OLS needs $$E[x_i\varepsilon_i] = 0$$. In applications it fails for three reasons: omitted variables (an unobserved factor such as ability affects both $$x$$ and $$y$$), measurement error in a regressor, and reverse causality ($$y$$ also affects $$x$$). These are developed, with the remedies, in the note on endogeneity and instrumental variables.

# A Squared Regressor and the Test for Non-Linearity

The model

$$
y = a + b_1x_1 + b_2x_2 + b_3x_3 + b_4x_1^2 + \varepsilon
$$

is linear in the *parameters*, which is what OLS requires, even though it is non-linear in $$x_1$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$\dfrac{\partial y}{\partial x_1} = b_1 + 2b_4x_1$$ | Differentiate; $$x_1^2$$ has derivative $$2x_1$$. |
| The effect of $$x_1$$ is $$b_1$$ only at $$x_1 = 0$$ | Set $$x_1 = 0$$. |
| $$b_1 + 2b_4x_1 = 0 \Rightarrow x_1^* = -b_1/(2b_4)$$ | Turning point: the slope changes sign. |

Both $$x_1$$ and $$x_1^2$$ can be in the model because $$x_1^2$$ is not an exact linear function of $$x_1$$. The exception is a dummy, for which $$x_1^2 = x_1$$ and the rank condition A2 fails. The two regressors are usually highly correlated, which inflates standard errors but violates no assumption. Centring $$x_1$$ before squaring reduces the correlation.

**Test for non-linearity.** The relationship between $$x_1$$ and $$y$$ is non-linear exactly when $$b_4 \ne 0$$. Test $$H_0: b_4 = 0$$ against $$H_1: b_4 \ne 0$$ with

$$
t = \frac{\hat b_4}{\mathrm{se}(\hat b_4)} \sim t_{n-5}
$$

under normal errors (five coefficients are estimated: $$a, b_1, b_2, b_3, b_4$$), and $$t\xrightarrow{d}N(0,1)$$ otherwise (Lecture Note 2, Section 3.3). Reject if $$\vert t\vert $$ exceeds the critical value. To test whether $$x_1$$ matters at all, use the $$F$$-test of $$H_0: b_1 = b_4 = 0$$, which has $$J = 2$$ restrictions (Lecture Note 1, Section 3.5).

*Numerical check.* If $$\hat b_1 = 4$$ and $$\hat b_4 = -0.5$$, the slope of $$y$$ in $$x_1$$ is $$4 - x_1$$, positive for $$x_1 < 4$$ and negative after, with a turning point at $$x_1 = 4$$. This is the inverted-U shape found in age-earnings profiles.

> **Intuition.** Adding the square lets the slope depend on the level of $$x_1$$. If the coefficient on the square is zero, the slope is constant and the relationship is a straight line; otherwise the line bends.

# Testing Hypotheses About Coefficients

## One coefficient

For $$H_0: \beta_j = \beta_{j0}$$ the statistic is $$t = (b_j - \beta_{j0})/\mathrm{se}(b_j)$$. It has the $$t_{n-k}$$ distribution under A1 to A6 and is asymptotically $$N(0,1)$$ otherwise (Lecture Note 1, Section 3.5; Lecture Note 2, Section 3.3). The $$F$$ version with $$J = 1$$ equals $$t^2$$.

## A linear combination: equality of two coefficients

To test whether the second and third regressors have equal effects, $$H_0: \beta_2 = \beta_3$$ against $$H_1: \beta_2 \ne \beta_3$$, write $$R = (0,1,-1,0,\dots,0)$$ and $$q = 0$$.

| Line | Justification |
|:------------------------------------------|:------------------------------------|
| $$R b = b_2 - b_3$$ | Definition of $$R$$. |
| $$\operatorname{Var}(b_2 - b_3) = \operatorname{Var}(b_2) + \operatorname{Var}(b_3) - 2\operatorname{Cov}(b_2,b_3)$$ | Variance of a difference. |
| $$= R\,\sigma^2(X'X)^{-1}R'$$ | $$\operatorname{Var}(Rb) = R\operatorname{Var}(b)R'$$. |
| $$\widehat{\operatorname{Var}}(b_2-b_3) = s^2\big([(X'X)^{-1}]_{22} + [(X'X)^{-1}]_{33} - 2[(X'X)^{-1}]_{23}\big)$$ | Replace $$\sigma^2$$ by $$s^2$$ and read off the elements of $$(X'X)^{-1}$$. |
| $$W = \dfrac{b_2 - b_3}{\mathrm{se}(b_2 - b_3)}$$ | Numerator under $$H_0$$, where $$\beta_2 - \beta_3 = 0$$. |

Under normal errors $$W \sim t_{n-k}$$; without normality, since $$s^2$$ is consistent, $$W \xrightarrow{d} N(0,1)$$. Reject $$H_0$$ at level $$\alpha$$ if $$\vert W\vert $$ exceeds $$z_{1-\alpha/2}$$ (1.96 at 5 percent).

## Testing the elasticity

In $$\ln Y = \beta_1 + \beta_2\ln X + \varepsilon$$, unit elasticity is $$\beta_2 = 1$$. The test is a one-coefficient test with $$\beta_{20} = 1$$ and is carried out step by step in Section 7.1.

> **Remark.** A $$t$$-test on a *single* coefficient tests the restriction holding all other coefficients free. A significant individual $$t$$-ratio does not imply joint significance and the reverse. When regressors are highly correlated the individual coefficients can all be insignificant while the joint $$F$$-test rejects.

# Past-Year Questions

## Mid-semester 2022, Question 3: testing unit elasticity

> **Question.** The model is $$\ln Y = \beta_1 + \beta_2\ln X + \varepsilon$$ with $$k = 2$$ parameters. $$Y$$ is unit elastic in $$X$$ when $$\beta_2 = 1$$. Describe a test of this hypothesis (a) in a small sample with normal errors and (b) in a large sample without normality.

**Solution.**

*(a) Small sample with normal errors.*

| Step | Action | Justification |
|:--------|:--------------------------|:----------------------------------|
| 1 | Write $$H_0: \beta_2 = 1$$ against $$H_1: \beta_2 \ne 1$$. In matrix form $$R = (0,1)$$ and $$q = 1$$. | Two-sided test of a single linear restriction. |
| 2 | Regress $$\ln Y$$ on a constant and $$\ln X$$: $$b = (X'X)^{-1}X'y$$, residuals $$e$$. | OLS (Lecture Note 1, Section 2.2). |
| 3 | $$s^2 = e'e/(n-2)$$ and $$\mathrm{se}(b_2) = \sqrt{s^2[(X'X)^{-1}]_{22}} = s\big/\sqrt{\sum_i(\ln X_i - \overline{\ln X})^2}$$. | Unbiased variance estimator (Lecture Note 1, Section 3.4); the $$(2,2)$$ element of $$(X'X)^{-1}$$ for a constant and one regressor is $$1/\sum_i(\ln X_i - \overline{\ln X})^2$$. |
| 4 | $$t = (b_2 - 1)/\mathrm{se}(b_2)$$. Under $$H_0$$ and A1 to A6, $$t \sim t_{n-2}$$. | Lecture Note 1, Section 3.5. |
| 5 | Reject $$H_0$$ at level $$\alpha$$ if $$\vert t\vert  > t_{1-\alpha/2,\,n-2}$$. | Two-sided test. |

Equivalently, reject if 1 lies outside the interval $$b_2 \pm t_{1-\alpha/2,\,n-2}\,\mathrm{se}(b_2)$$. The $$F$$ version, $$F = t^2$$ with 1 and $$n-2$$ degrees of freedom, is identical.

*(b) Large sample, errors not normal.* Normality is no longer needed. By Lecture Note 2, Sections 3.2 and 3.3, $$t = (b_2 - 1)/\mathrm{se}(b_2) \xrightarrow{d} N(0,1)$$ under $$H_0$$. Use the same steps with normal critical values: reject if $$\vert t\vert  > z_{1-\alpha/2}$$ (1.96 at 5 percent), or equivalently if 1 lies outside $$b_2 \pm 1.96\,\mathrm{se}(b_2)$$. The test is approximate in finite samples and its size tends to $$\alpha$$ as $$n$$ grows.

> **Intuition.** The slope in a log-log regression is the elasticity, so asking whether demand or output is unit elastic is the same as asking whether the slope equals one. The test measures how many standard errors the estimate lies from one.

## Mid-semester 2024, Question 2: testing that two coefficients are equal

> **Question.** The OLS coefficient vector $$b$$ is asymptotically normal. Construct a test of whether the second and third variables have the same effect, and state the decision rule.

**Solution.** From Lecture Note 2, Section 3.2, $$b$$ is approximately $$N\big(\beta, (\sigma^2/n)Q^{-1}\big)$$. The hypothesis is $$H_0: \beta_2 = \beta_3$$ against $$H_1: \beta_2 \ne \beta_3$$, which is $$R\beta = q$$ with $$R = (0,1,-1,0,\dots,0)$$ and $$q = 0$$.

The difference $$b_2 - b_3$$ is a linear combination of asymptotically normal variables, so it is asymptotically normal, with variance $$\operatorname{Var}(b_2) + \operatorname{Var}(b_3) - 2\operatorname{Cov}(b_2,b_3) = R\sigma^2(X'X)^{-1}R'$$ (Section 6.2). The unknown $$\sigma^2$$ is replaced by the consistent estimator $$s^2$$ (Lecture Note 2, Section 3.3). The statistic is

$$
W = \frac{(b_2 - b_3) - (\beta_2 - \beta_3)}{\mathrm{se}(b_2 - b_3)} \xrightarrow{d} N(0,1)\ \text{under } H_0,
$$

$$
\mathrm{se}(b_2 - b_3) = \sqrt{s^2\Big([(X'X)^{-1}]_{22} + [(X'X)^{-1}]_{33} - 2[(X'X)^{-1}]_{23}\Big)} .
$$

Under $$H_0$$ the numerator reduces to $$b_2 - b_3$$. Using $$s^2$$ in place of $$\sigma^2$$ gives a $$t_{n-k}$$ distribution when errors are normal, and since $$s^2$$ is consistent the statistic is asymptotically standard normal without normality.

**Decision rule.** Reject $$H_0$$ at level $$\alpha$$ if $$\vert W\vert  > z_{1-\alpha/2}$$ (1.96 at 5 percent), and do not reject otherwise. Rejection means the two variables have different effects.

> **Intuition.** The difference of two estimated coefficients is small when they are close, but the question is whether it is small *relative to its own noise*. The covariance term corrects for the fact that the two estimates are typically correlated; ignoring it can make the standard error too large or too small.

## Final examination 2022, Question 3: a squared regressor

> **Question.** The model is $$y_i = a + b_1x_{1i} + b_2x_{2i} + b_3x_{3i} + b_4x_{1i}^2 + \varepsilon_i$$. (a) Does it satisfy the OLS assumptions? (b) How would you test whether the relationship between $$x_1$$ and $$y$$ is non-linear?

**Solution.**

*(a) The OLS assumptions.*

- **Linearity in the parameters: yes.** OLS requires the model to be linear in the coefficients, not in the variables, and $$x_{1i}^2$$ is simply another regressor.
- **No perfect multicollinearity: satisfied** provided $$x_{1i}$$ takes more than two distinct values. $$x_{1i}$$ and $$x_{1i}^2$$ are strongly correlated but are not an exact linear function of each other, so the rank condition holds. High but imperfect correlation inflates standard errors without violating any assumption (centring $$x_1$$ before squaring reduces it). If $$x_1$$ were a dummy, $$x_1^2 = x_1$$ and the rank condition would fail.
- **Exogeneity, random sampling and homoskedasticity** are statements about $$\varepsilon$$ and the data, so they cannot be read from the equation. If $$E[\varepsilon\mid x_1,x_2,x_3] = 0$$, the model satisfies them.

The coefficient $$b_1$$ is not the marginal effect of $$x_1$$, because $$x_1$$ cannot move while $$x_1^2$$ stays fixed. The marginal effect is

$$
\frac{\partial y}{\partial x_1} = b_1 + 2b_4x_1,
$$

which varies with $$x_1$$; $$b_1$$ alone is the effect of $$x_1$$ only at $$x_1 = 0$$.

*(b) Testing for non-linearity in $$x_1$$.* The relationship is linear in $$x_1$$ exactly when $$b_4 = 0$$. Test

$$
H_0:b_4 = 0\quad\text{against}\quad H_1:b_4\ne0, \qquad t = \frac{\hat b_4}{\operatorname{se}(\hat b_4)}\sim t_{n-5}\ \text{under }H_0
$$

with normal errors (asymptotically $$N(0,1)$$ otherwise; use heteroskedasticity-robust standard errors if needed). There are five estimated parameters, so the degrees of freedom are $$n - 5$$. Reject $$H_0$$ if $$\vert t\vert $$ exceeds the critical value: the relationship is then non-linear, concave if $$b_4<0$$ and convex if $$b_4>0$$, with a turning point at $$x_1 = -b_1/(2b_4)$$. If the test does not reject, drop $$x_1^2$$ and treat the relationship as linear. To test whether $$x_1$$ matters at all, use the $$F$$-test of $$H_0:b_1 = b_4 = 0$$ with two restrictions. To check for non-linearity of unknown form, add higher powers ($$x_1^3$$) and run a joint $$F$$-test, or use the RESET test.

> **Intuition.** The squared term lets the slope change with the level of $$x_1$$. If the data show no change in slope beyond sampling noise, a straight line is enough.

# Summary {-}

A dummy variable shifts the intercept for a group, so its coefficient is the conditional-mean difference between the group and the base category at the same value of the other regressors. In a log model the exact proportional effect is $$e^{\beta}-1$$, close to $$\beta$$ only when $$\beta$$ is small. A constant plus a full set of $$m$$ dummies violates the full-rank assumption; dropping one dummy or dropping the constant gives the same fit. Seasonal dummies are equivalent to seasonally adjusting both variables before regressing, by the Frisch-Waugh-Lovell theorem.

In a log-log model the slope is the elasticity, and in a semi-log model it is the proportional change per unit of the regressor. An interaction makes the marginal effect depend on the other variable: $$\partial y/\partial x = \beta_2 + \beta_4w$$, with variance $$\operatorname{Var}(b_2) + w^2\operatorname{Var}(b_4) + 2w\operatorname{Cov}(b_2,b_4)$$. A squared regressor gives the slope $$b_1 + 2b_4x_1$$, a turning point at $$-b_1/(2b_4)$$, and a test of non-linearity by the $$t$$-ratio on $$b_4$$. Equality of two coefficients is tested by $$(b_2-b_3)/\mathrm{se}(b_2-b_3)$$, whose standard error requires the covariance of the two estimates; unit elasticity is tested by $$(b_2 - 1)/\mathrm{se}(b_2)$$, using the $$t_{n-2}$$ distribution under normality and $$N(0,1)$$ in large samples.
