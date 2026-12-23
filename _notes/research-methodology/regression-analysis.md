---
layout: single
title: "Regression Analysis"
date: 2026-12-09
subject: "Research Methodology"
toc: true
wide: true
order: 13
---

Research methodology notes: framing and interpreting a regression equation

**Contents**

- 1 Mathematical Preliminaries
- 2 What Regression Is
- 3 Derivation of the Least-Squares Line
- 4 The Role of the Intercept
- 5 Why Controls Are Needed: Omitted-Variable Bias
- 6 Choosing the Functional Form
- 7 Framing a Regression Equation
- Summary

## 1 Mathematical Preliminaries

Each entry gives a result used later without derivation, its meaning, and the sections where it is used.

### 1.1 Covariance and variance

$$\operatorname{Cov}(X,Y)=E\left[(X-E X)(Y-E Y)\right],\qquad\operatorname{Var}(X)=\operatorname{Cov}(X,X)$$

Covariance measures whether two variables move together. Its sample version is $$\sum(x_i-\bar x)(y_i-\bar y)/(n-1)$$. Covariance is linear in each argument, and the covariance of a variable with a constant is zero. Used in Sections 3, 5 and 7.4.

### 1.2 Least squares

The least-squares estimates $$\hat\beta_0,\hat\beta_1$$ minimise the sum of squared residuals $$\sum\hat u_i^2$$, where $$\hat u_i=Y_i-\hat\beta_0-\hat\beta_1X_i$$. The minimum is found by setting the derivatives with respect to each coefficient to zero. Used in Sections 3 and 4.

### 1.3 Logarithms

$$\ln(ab)=\ln a+\ln b,\qquad\frac{d\ln X}{dX}=\frac1X,\qquad\ln(1+g)\approx g\ \text{for small }g$$

The natural logarithm turns ratios into differences, and a small change in $$\ln X$$ is a proportional change in $$X$$. The approximation follows from the series $$\ln(1+g)=g-g^2/2+g^3/3-\cdots$$. Used in Section 6.

### 1.4 Exponential and logarithm are inverses

$$e^{\ln X}=X,\qquad\ln(e^{b})=b$$

Used in Section 6.

### 1.5 Singular matrices

A system of linear equations $$X'X\,b=X'Y$$ has a unique solution only if the columns of $$X$$ are not perfectly linearly related; otherwise $$X'X$$ cannot be inverted and the coefficients are not identified. Used in Section 4.

### 1.6 Demeaning

$$\ddot x_{it}=x_{it}-\bar x_i,\qquad\bar x_i=\frac1T\sum_{t=1}^Tx_{it}$$

&#8203;$$i$$ indexes the unit, $$t$$ indexes time and $$T$$ is the number of periods. Used in Section 7.

## 2 What Regression Is

Regression analysis models and estimates the relationship between variables. It determines how a **dependent variable** (the outcome to be explained or predicted) changes when one or more **independent variables** (predictors) change.

The standard form is multiple linear regression:
$$Y_i=\beta_0+\beta_1X_{1i}+\beta_2X_{2i}+\cdots+\beta_kX_{ki}+u_i.\qquad(2.1)$$

&#8203;$$i$$ labels the observation. $$Y_i$$ is the outcome. $$X_{ji}$$ is predictor $$j$$ for observation $$i$$. $$\beta_0$$ is the intercept. $$\beta_j$$ is the slope on predictor $$j$$: the change in $$Y$$ associated with a one-unit rise in $$X_j$$, holding the other predictors fixed. $$u_i$$ is the error term: everything that moves $$Y$$ and is not in the model.

The form changes with the data.

| Data type | Equation | What it is |
| --- | --- | --- |
| Cross-section | $$Y_i=\beta_0+\beta_1X_i+u_i$$ | Many units at one point in time |
| Time series | $$Y_t=\beta_0+\beta_1X_t+u_t$$ | One unit over time |
| Panel | $$Y_{it}=\beta_0+\beta_1X_{it}+u_{it}$$ | Many units over time |

### 2.1 Three versions of the same model

| Name | Equation | Meaning |
| --- | --- | --- |
| Population regression model (PRM) | $$Y_i=\beta_0+\beta_1X_{1i}+\cdots+u_i$$ | The true, unobserved relationship in the whole population |
| Sample regression model (SRM) | $$Y_i=\hat\beta_0+\hat\beta_1X_{1i}+\cdots+\hat u_i$$ | The observed $$Y_i$$ in the sample, with estimated coefficients and residuals |
| Sample regression function (SRF) | $$\hat Y_i=\hat\beta_0+\hat\beta_1X_{1i}+\cdots+\hat\beta_kX_{ki}$$ | The fitted values on the estimated line; it has no error term |

The residual $$\hat u_i=Y_i-\hat Y_i$$ is the gap between the observed value and the fitted value.

## 3 Derivation of the Least-Squares Line

Consider the bivariate model $$Y_i=\beta_0+\beta_1X_i+u_i$$ with $$n$$ observations. $$S(b_0,b_1)=\sum_{i=1}^n(Y_i-b_0-b_1X_i)^2$$ is the sum of squared residuals for trial values $$b_0$$ and $$b_1$$.

| Line | Justification |
| --- | --- |
| $$\dfrac{\partial S}{\partial b_0}=-2\displaystyle\sum(Y_i-b_0-b_1X_i)=0\qquad(3.1)$$ | First-order condition for $$b_0$$ (Section 1.2) |
| $$\dfrac{\partial S}{\partial b_1}=-2\displaystyle\sum X_i(Y_i-b_0-b_1X_i)=0\qquad(3.2)$$ | First-order condition for $$b_1$$ |
| $$\bar Y=b_0+b_1\bar X\qquad(3.3)$$ | Divide (3.1) by $$-2n$$ |
| $$b_0=\bar Y-b_1\bar X\qquad(3.4)$$ | Solve (3.3) |
| $$\displaystyle\sum X_i(Y_i-\bar Y)=b_1\sum X_i(X_i-\bar X)\qquad(3.5)$$ | Substitute (3.4) into (3.2): $$Y_i-b_0-b_1X_i=(Y_i-\bar Y)-b_1(X_i-\bar X)$$ |
| $$\displaystyle\sum(X_i-\bar X)(Y_i-\bar Y)=b_1\sum(X_i-\bar X)^2\qquad(3.6)$$ | Replace $$X_i$$ by $$X_i-\bar X$$ on both sides of (3.5); this changes each side by $$\bar X\sum(Y_i-\bar Y)=0$$ and $$\bar X\sum(X_i-\bar X)=0$$ |
| $$\hat\beta_1=\dfrac{\sum(X_i-\bar X)(Y_i-\bar Y)}{\sum(X_i-\bar X)^2}=\dfrac{\widehat{\operatorname{Cov}}(X,Y)}{\widehat{\operatorname{Var}}(X)}\qquad(3.7)$$ | Solve (3.6); the denominator is positive unless all $$X_i$$ are equal (Section 1.1) |
| $$\hat\beta_0=\bar Y-\hat\beta_1\bar X\qquad(3.8)$$ | Equation (3.4) |

**Numerical check.** For $$X=1,2,3,4$$ and $$Y=2,3,5,6$$: $$\bar X=2.5$$, $$\bar Y=4$$, $$\sum(X_i-\bar X)(Y_i-\bar Y)=3+0.5+0.5+3=7$$ and $$\sum(X_i-\bar X)^2=5$$. Then $$\hat\beta_1=1.4$$ and $$\hat\beta_0=4-1.4(2.5)=0.5$$. The fitted values $$1.9,3.3,4.7,6.1$$ give residuals $$0.1,-0.3,0.3,-0.1$$, which sum to zero as (3.1) requires.

> **Intuition.** The slope is the covariance of $$X$$ and $$Y$$ expressed in units of the variance of $$X$$. The line passes through the point of means $$(\bar X,\bar Y)$$, as (3.3) shows.

> **Remark.** Equation (3.7) is undefined if every $$X_i$$ is the same: with no variation in $$X$$ the data cannot reveal how $$Y$$ responds to $$X$$.

## 4 The Role of the Intercept

### 4.1 What the intercept does

- **It is the starting value:** the predicted $$Y$$ when every predictor equals zero.
- **It guarantees zero-mean residuals.** Equation (3.1) states $$\sum\hat u_i=0$$ whenever an intercept is in the model. Goodness-of-fit measures such as $$R^2$$ rely on this property. Without an intercept $$\sum\hat u_i$$ need not be zero, the usual $$R^2$$ formula no longer applies and the reported value can be inflated.
- **It protects the slope.** Without an intercept the line is pinned to the origin and must tilt to reach the data, so $$\hat\beta_1$$ can be a poor estimate of the true relationship.
- **It defines the reference group.** With dummy variables, $$\beta_0$$ is the average outcome when all dummies are zero.

**Check of the bias in the slope.** Suppose the true line is $$Y=10+X$$ and $$X$$ takes the values $$1,\dots,4$$. Through the origin the least-squares slope is $$\sum X_iY_i/\sum X_i^2=(11+24+39+56)/30=4.33$$, far from the true slope 1.

### 4.2 Dummy variables with and without an intercept

A categorical variable with $$K$$ categories (for example four seasons) is entered as dummy variables $$D_1,\dots,D_K$$, where $$D_{ki}=1$$ if observation $$i$$ is in category $$k$$, and $$0$$ otherwise.

**Dummy-variable trap.** If all $$K$$ dummies and an intercept are included:

| Line | Justification |
| --- | --- |
| $$D_{1i}+D_{2i}+\cdots+D_{Ki}=1\qquad(4.1)$$ | Each observation is in exactly one category |
| The column of dummies sums to the intercept column of ones | Equation (4.1) |
| $$X'X$$ cannot be inverted and the coefficients are not identified | Perfectly linearly related columns (Section 1.5) |

The remedy is one of two choices.

**Choice A: intercept and $$K-1$$ dummies.** Omit one category, the reference. $$\beta_0$$ is the average of the reference category. Each dummy coefficient is the difference between that category's average and the reference average.

**Choice B: no intercept and all $$K$$ dummies.** Each coefficient equals the average of its own category. To see this, let $$b_k$$ be the coefficient of $$D_k$$:

| Line | Justification |
| --- | --- |
| $$S=\displaystyle\sum_i\left(Y_i-\sum_kb_kD_{ki}\right)^2=\sum_k\sum_{i\in k}(Y_i-b_k)^2\qquad(4.2)$$ | Each observation has exactly one non-zero dummy (4.1) |
| $$\dfrac{\partial S}{\partial b_k}=-2\displaystyle\sum_{i\in k}(Y_i-b_k)=0\qquad(4.3)$$ | Differentiate (4.2); only category $$k$$ involves $$b_k$$ |
| $$\hat b_k=\bar Y_k\qquad(4.4)$$ | Solve (4.3); $$\bar Y_k$$ is the mean of $$Y$$ in category $$k$$ |

**Numerical check.** Group A has outcomes 2 and 4 (mean 3). Group B has outcomes 6 and 10 (mean 8). Choice A (reference A): $$\hat\beta_0=3$$ and the coefficient on $$D_B$$ is $$8-3=5$$. Choice B: the coefficients are $$3$$ and $$8$$. Both reproduce the same fitted values, so the two choices are the same model written differently.

### 4.3 When dropping the intercept is appropriate

- **Accounting or physical identities**, where zero input must give zero output by definition across the data range. For example, total revenue predicted from units sold at a fixed price.
- **Full dummy saturation** (Choice B above).
- **First-differenced panel equations** without a time trend (Section 7.2). Differencing removes the permanent individual term, and the constant drops out unless one is added deliberately to capture a linear time trend.

## 5 Why Controls Are Needed: Omitted-Variable Bias

The research question is how a training programme affects earnings. $$T_i$$ is the amount of training, $$M_i$$ is the person's motivation (unobserved), $$\beta_1$$ is the true effect of training and $$\gamma$$ is the effect of motivation on earnings. The true model is $$\text{Earnings}_i=\beta_0+\beta_1T_i+\gamma M_i+\epsilon_i$$.

| Line | Justification |
| --- | --- |
| $$\text{Earnings}_i=\beta_0+\beta_1T_i+v_i,\quad v_i=\gamma M_i+\epsilon_i\qquad(5.1)$$ | Motivation is omitted, so it joins the error |
| $$\hat\beta_1=\dfrac{\widehat{\operatorname{Cov}}(T,\text{Earnings})}{\widehat{\operatorname{Var}}(T)}\qquad(5.2)$$ | Equation (3.7) |
| $$\widehat{\operatorname{Cov}}(T,\text{Earnings})=\beta_1\widehat{\operatorname{Var}}(T)+\gamma\widehat{\operatorname{Cov}}(T,M)+\widehat{\operatorname{Cov}}(T,\epsilon)\qquad(5.3)$$ | Covariance is linear (Section 1.1) |
| $$\hat\beta_1\to\beta_1+\gamma\,\dfrac{\operatorname{Cov}(T,M)}{\operatorname{Var}(T)}\qquad(5.4)$$ | Divide (5.3) by $$\widehat{\operatorname{Var}}(T)$$; $$\operatorname{Cov}(T,\epsilon)=0$$ by assumption |

The second term in (5.4) is the bias. It is zero only if motivation does not affect earnings ($$\gamma=0$$) or is unrelated to training ($$\operatorname{Cov}(T,M)=0$$).

**Numerical check.** If $$\beta_1=2$$, $$\gamma=3$$ and $$\operatorname{Cov}(T,M)/\operatorname{Var}(T)=0.4$$, the estimate converges to $$2+3(0.4)=3.2$$, overstating the effect of training by 60%.

> **Intuition.** More motivated people both enrol and earn more. The regression credits to training some of what motivation did.

> **Remark.** Adding observable controls (education, age) removes the part of the bias that works through them. Bias through unobservable traits requires the methods of Section 7.

## 6 Choosing the Functional Form

| Form | Equation | Meaning of $$\beta_1$$ |
| --- | --- | --- |
| Level-level | $$Y=\beta_0+\beta_1X+\epsilon$$ | A one-unit rise in $$X$$ changes $$Y$$ by $$\beta_1$$ units |
| Log-level | $$\ln Y=\beta_0+\beta_1X+\epsilon$$ | A one-unit rise in $$X$$ changes $$Y$$ by about $$100\beta_1\%$$ |
| Level-log | $$Y=\beta_0+\beta_1\ln X+\epsilon$$ | A 1% rise in $$X$$ changes $$Y$$ by about $$\beta_1/100$$ units |
| Log-log | $$\ln Y=\beta_0+\beta_1\ln X+\epsilon$$ | A 1% rise in $$X$$ changes $$Y$$ by about $$\beta_1\%$$ (an elasticity) |

### 6.1 Derivations

| Line | Justification |
| --- | --- |
| $$\ln Y_1-\ln Y_0=\beta_1\,\Delta X\qquad(6.1)$$ | Log-level model at two values of $$X$$, differing by $$\Delta X$$; subtract |
| $$\ln\dfrac{Y_1}{Y_0}=\ln(1+g)\approx g\qquad(6.2)$$ | $$g=(Y_1-Y_0)/Y_0$$ is the proportional change; $$\ln(1+g)\approx g$$ for small $$g$$ (Section 1.3) |
| $$g\approx\beta_1\Delta X\qquad(6.3)$$ | Combine (6.1) and (6.2): for $$\Delta X=1$$ the change is about $$100\beta_1\%$$ |
| $$g=e^{\beta_1\Delta X}-1\qquad(6.4)$$ | Exact version: apply $$e^{(\cdot)}$$ to (6.1) (Section 1.4) |
| $$Y_1-Y_0=\beta_1(\ln X_1-\ln X_0)\approx\beta_1\dfrac{\Delta X}{X_0}\qquad(6.5)$$ | Level-log model; $$\ln X_1-\ln X_0\approx\Delta X/X_0$$ (Section 1.3) |
| $$\Delta X/X_0=0.01\ \Rightarrow\ \Delta Y\approx\beta_1/100\qquad(6.6)$$ | A 1% rise in $$X$$ in (6.5) |
| $$\ln Y_1-\ln Y_0=\beta_1(\ln X_1-\ln X_0)\qquad(6.7)$$ | Log-log model at two values of $$X$$ |
| $$\dfrac{\%\Delta Y}{\%\Delta X}\approx\beta_1\qquad(6.8)$$ | By (6.2) the left side of (6.7) is about the proportional change in $$Y$$ and the right-hand logarithm is about that of $$X$$ |

**Numerical check.** In a log-level model with $$\hat\beta_1=0.12$$ on a training dummy ($$\Delta X=1$$): the approximation (6.3) gives 12%, and the exact value (6.4) is $$e^{0.12}-1=12.7\%$$. The approximation is good for small coefficients and deteriorates for large ones. In a log-log demand model with $$\hat\beta_1=-1.5$$, a 1% price rise reduces quantity demanded by about 1.5%.

> **Intuition.** A coefficient on a logged variable is a percentage effect, because equal steps on a log scale are equal proportional changes: a rise from 10,000 to 100,000 moves the log as far as a rise from 1,000,000 to 10,000,000.

Use of each form: level-level for variables on natural linear scales; log-level when $$Y$$ is right-skewed (wages, house prices); level-log for diminishing returns to $$X$$; log-log for a constant elasticity. A squared term, such as $$\text{Age}^2$$ in $$\ln\text{Earnings}=\cdots+\beta_3\text{Age}+\beta_4\text{Age}^2$$, lets the effect rise early and flatten or fall later, with the turning point at $$\text{Age}=-\beta_3/(2\beta_4)$$ (the point where the derivative $$\beta_3+2\beta_4\text{Age}$$ equals zero).

## 7 Framing a Regression Equation

Framing translates a research question into a mathematical structure: the unit of analysis, the outcome, the main predictor, valid controls and the error. The running question is how a training programme affects earnings. The model is built up in seven levels, where each level removes a weakness of the previous one.

| Level | Name | Goal | Remaining weakness |
| --- | --- | --- | --- |
| 1 | Bivariate baseline | Raw association between training and earnings at one time | Unobserved motivation sits in the error and biases $$\beta_1$$ (Section 5) |
| 2 | Control variables | Remove bias from observable confounders | Earnings are right-skewed; age does not raise earnings in a straight line forever |
| 3 | Functional form | Fit curvature and skewness (logs, quadratic) | Assumes the same percentage boost for everyone |
| 4 | Interactions | Test whether the effect differs across subgroups | Unmeasured permanent traits remain in the error |
| 5 | Panel with fixed effects | Follow the same people over time | Time-varying self-selection |
| 6 | Difference-in-differences | Use a policy change in one region against an untreated one | Needs similar prior trends in both regions |
| 7 | Instrumental variables | Isolate variation caused by a random nudge | Needs a valid instrument |

### 7.1 Levels 1 to 4

**Level 1.** $$\text{Earnings}_i=\beta_0+\beta_1\text{Training}_i+\epsilon_i$$. A cross-section of individuals observed once. $$\beta_0$$ is baseline earnings at zero training and $$\beta_1$$ is the change in average earnings per unit of training.

**Level 2.** $$\text{Earnings}_i=\beta_0+\beta_1\text{Training}_i+\beta_2\text{Education}_i+\beta_3\text{Age}_i+\epsilon_i$$. Each coefficient is now the effect of that variable holding the others fixed.

**Level 3.** $$\ln(\text{Earnings}_i)=\beta_0+\beta_1\text{Training}_i+\beta_2\text{Education}_i+\beta_3\text{Age}_i+\beta_4\text{Age}_i^2+\epsilon_i$$. The log gives $$\beta_1$$ a percentage meaning (Section 6) and compresses extreme earners.

**Level 4.**
$$\ln(\text{Earnings}_i)=\beta_0+\beta_1\text{Training}_i+\beta_2\text{Female}_i+\beta_3(\text{Training}_i\times\text{Female}_i)+X_i'\gamma+\epsilon_i\qquad(7.1)$$

| Line | Justification |
| --- | --- |
| $$\text{Female}_i=0$$: effect of training $$=\beta_1\qquad(7.2)$$ | Set the dummy to zero in (7.1) |
| $$\text{Female}_i=1$$: effect of training $$=\beta_1+\beta_3\qquad(7.3)$$ | Set the dummy to one; the interaction term contributes $$\beta_3\text{Training}_i$$ |
| Difference in the effect between women and men $$=\beta_3\qquad(7.4)$$ | Subtract (7.2) from (7.3) |

&#8203;$$X_i'\gamma$$ bundles the controls. $$\beta_1$$ is the training effect for men, and $$\beta_3$$ shows how much more or less women gain.

### 7.2 Level 5: panel data and fixed effects

$$\ln(\text{Earnings}_{it})=\beta_1\text{Training}_{it}+X_{it}'\gamma+\alpha_i+\delta_t+\epsilon_{it}\qquad(7.5)$$

Person $$i$$ is observed in year $$t$$. $$\alpha_i$$ is an individual fixed effect: each person has their own intercept, absorbing permanent traits such as grit or background. $$\delta_t$$ is a year fixed effect that absorbs shocks affecting everyone in a year, such as a recession. The overall intercept is absorbed in $$\alpha_i$$.

| Line | Justification |
| --- | --- |
| $$\bar y_i=\beta_1\bar x_i+\bar X_i'\gamma+\alpha_i+\bar\delta+\bar\epsilon_i\qquad(7.6)$$ | Average (7.5) over $$t$$ for person $$i$$ (Section 1.6); $$\alpha_i$$ does not vary over $$t$$ |
| $$\ddot y_{it}=\beta_1\ddot x_{it}+\ddot X_{it}'\gamma+\ddot\delta_t+\ddot\epsilon_{it}\qquad(7.7)$$ | Subtract (7.6) from (7.5); $$\alpha_i-\alpha_i=0$$ |

Equation (7.7) no longer contains $$\alpha_i$$, so any permanent trait, observed or not, cannot bias $$\beta_1$$. The same result follows from first differences: subtracting the equation for $$t-1$$ from the equation for $$t$$ gives $$\Delta y_{it}=\beta_1\Delta x_{it}+\cdots$$, with no $$\alpha_i$$.

**Numerical check.** Person $$i$$ earns (in logs) 2.0 untrained in year 1 and 2.3 trained in year 2. Person $$j$$ earns 3.0 untrained in both years. The within-person change for $$i$$ is $$0.3$$ and for $$j$$ is $$0$$, giving a training effect of $$0.3$$ regardless of the difference in their levels (2.0 against 3.0), which a pooled comparison would mistake for part of the effect.

> **Remark.** If people join training because they have just lost a job, the temporary shock sits in $$\epsilon_{it}$$ and fixed effects cannot remove it.

### 7.3 Level 6: difference-in-differences

$$\ln(\text{Earnings}_{ist})=\beta_0+\beta_1(\text{PolicyState}_s\times\text{Post}_t)+X_{ist}'\gamma+\alpha_s+\delta_t+\epsilon_{ist}\qquad(7.8)$$

The interaction equals 1 only for people in the treated state $$s$$ after the policy begins ($$\text{Post}_t=1$$). The state and year fixed effects absorb the standalone effects of the state and of the period.

| Line | Justification |
| --- | --- |
| $$\Delta_{\text{treated}}=\text{After}_T-\text{Before}_T=\delta+\beta_1\qquad(7.9)$$ | Change in the treated state: a common time shock $$\delta$$ plus the policy effect $$\beta_1$$ |
| $$\Delta_{\text{control}}=\text{After}_C-\text{Before}_C=\delta\qquad(7.10)$$ | Change in the untreated state: the common time shock only |
| $$\Delta_{\text{treated}}-\Delta_{\text{control}}=\beta_1\qquad(7.11)$$ | Subtract (7.10) from (7.9); $$\delta$$ cancels |

**Numerical check.** Average earnings in the treated state rise from 100 to 130, so $$\Delta_{\text{treated}}=30$$. In the untreated state they rise from 100 to 110, so $$\Delta_{\text{control}}=10$$. The policy effect is $$30-10=20$$.

**Does the result change if the assumption fails?** Equations (7.9) and (7.10) assume that, without the policy, the two states would have changed by the same amount (parallel trends). Suppose instead the treated state would have risen by $$\delta+\tau$$. Then (7.9) becomes $$\delta+\tau+\beta_1$$ and (7.11) gives $$\beta_1+\tau$$. The estimate is biased by the difference in underlying trends $$\tau$$. For example, if the treated state would have risen 4 points faster anyway, the estimate of 20 would overstate the true effect of 16.

> **Intuition.** The untreated state shows what would have happened without the policy. Subtracting its change removes the part of the rise that was not caused by the policy.

### 7.4 Level 7: instrumental variables (two-stage least squares)

If people self-select into training even after controls, find an instrument $$Z_i$$: a random nudge such as a lottery voucher. $$\text{Training}_i=T_i$$ and $$Y_i=\ln\text{Earnings}_i$$.

First stage: $$T_i=\pi_0+\pi_1Z_i+X_i'\phi+v_i$$. Second stage: $$Y_i=\beta_0+\beta_1\hat T_i+X_i'\gamma+\epsilon_i$$, where $$\hat T_i$$ is the fitted value from the first stage.

A valid instrument satisfies two conditions.

- **Relevance:** $$\operatorname{Cov}(Z,T)\neq0$$, so the voucher changes training.
- **Exclusion:** $$\operatorname{Cov}(Z,\epsilon)=0$$, so the voucher affects earnings only through training.

Without controls and with one instrument:

| Line | Justification |
| --- | --- |
| $$Y=\beta_0+\beta_1T+\epsilon\qquad(7.12)$$ | Structural equation |
| $$\operatorname{Cov}(Z,Y)=\beta_1\operatorname{Cov}(Z,T)+\operatorname{Cov}(Z,\epsilon)\qquad(7.13)$$ | Covariance with $$Z$$ of both sides of (7.12) (Section 1.1) |
| $$\operatorname{Cov}(Z,Y)=\beta_1\operatorname{Cov}(Z,T)\qquad(7.14)$$ | Exclusion: $$\operatorname{Cov}(Z,\epsilon)=0$$ |
| $$\beta_1=\dfrac{\operatorname{Cov}(Z,Y)}{\operatorname{Cov}(Z,T)}\qquad(7.15)$$ | Solve (7.14); this needs relevance, otherwise the denominator is zero |
| $$\pi_1=\dfrac{\operatorname{Cov}(Z,T)}{\operatorname{Var}(Z)},\quad\hat T=\pi_0+\pi_1Z\qquad(7.16)$$ | Slope of the first stage, from (3.7) |
| $$\dfrac{\operatorname{Cov}(\hat T,Y)}{\operatorname{Var}(\hat T)}=\dfrac{\pi_1\operatorname{Cov}(Z,Y)}{\pi_1^2\operatorname{Var}(Z)}\qquad(7.17)$$ | Slope of the second stage, from (3.7) with $$\hat T=\pi_0+\pi_1Z$$ |
| $$\dfrac{\operatorname{Cov}(\hat T,Y)}{\operatorname{Var}(\hat T)}=\dfrac{\operatorname{Cov}(Z,Y)}{\operatorname{Cov}(Z,T)}\qquad(7.18)$$ | Simplify (7.17) using (7.16): $$\pi_1\operatorname{Var}(Z)=\operatorname{Cov}(Z,T)$$; this equals (7.15) |

**Numerical check.** Suppose winning a voucher raises the chance of training by $$0.5$$ (so $$\operatorname{Cov}(Z,T)/\operatorname{Var}(Z)=0.5$$) and raises log earnings by $$0.06$$ ($$\operatorname{Cov}(Z,Y)/\operatorname{Var}(Z)=0.06$$). By (7.15), $$\beta_1=0.06/0.5=0.12$$, a training effect of about 12%.

> **Intuition.** Only the part of training driven by the lottery is used. That variation cannot be correlated with motivation or job-loss shocks, because the lottery is random.

> **Remark.** The exclusion condition cannot be tested with the data and must be argued from the setting. If the voucher also helped earnings directly, $$\operatorname{Cov}(Z,\epsilon)\neq0$$ and (7.15) is biased.

## Summary

A regression line is the least-squares solution to $$\hat\beta_1=\widehat{\operatorname{Cov}}(X,Y)/\widehat{\operatorname{Var}}(X)$$ and $$\hat\beta_0=\bar Y-\hat\beta_1\bar X$$, and with an intercept the residuals sum to zero. Omitting a variable that affects the outcome and is correlated with the predictor biases the slope by $$\gamma\operatorname{Cov}(T,M)/\operatorname{Var}(T)$$. Logarithms turn coefficients into percentage effects, approximately $$100\beta_1\%$$ in a log-level model. Fixed effects remove permanent traits by demeaning, difference-in-differences removes a common time shock under parallel trends, and instrumental variables recover $$\beta_1=\operatorname{Cov}(Z,Y)/\operatorname{Cov}(Z,T)$$ when the instrument is relevant and excluded from the outcome equation.
