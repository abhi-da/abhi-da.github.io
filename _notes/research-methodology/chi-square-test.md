---
layout: single
title: "The Chi-Square Test"
date: 2026-12-09
subject: "Research Methodology"
toc: true
wide: true
order: 11
---

Research methodology notes

**Contents**

- 1 Mathematical Preliminaries
- 2 When the Test Is Needed
- 3 Derivation of the Test Statistic
- 4 Goodness of Fit
- 5 Independence and Homogeneity
- 6 Worked Example: Independence
- 7 Assumptions and Interpretation
- 8 Strength of Association
- 9 Cases Where the Test Is Not Appropriate
- 10 McNemar's Test for Paired Binary Outcomes
- 11 A Second Use: Testing a Population Variance
- 12 Practice Problems
- Summary

## 1 Mathematical Preliminaries

This section lists the results used later without derivation. Each entry gives the formula, its meaning, and where it is used.

### 1.1 Expected value and variance of a binomial count

$$E(O)=np,\qquad \operatorname{Var}(O)=np(1-p)$$

A count $$O$$ of successes in $$n$$ independent trials, each with success probability $$p$$, has mean $$np$$ and variance $$np(1-p)$$. Used in Section 3.

### 1.2 Independence of events

$$P(A\cap B)=P(A)\,P(B)$$

Two events are independent when the probability of both occurring equals the product of their separate probabilities. Used in Section 5.

### 1.3 Standardisation

$$Z=\frac{X-E(X)}{\sqrt{\operatorname{Var}(X)}}$$

Subtracting the mean and dividing by the standard deviation gives a variable with mean 0 and variance 1. Used in Sections 3 and 11.

### 1.4 The chi-square distribution

$$Z_1^2+Z_2^2+\cdots+Z_k^2\sim\chi^2_k$$

The sum of $$k$$ squared independent standard normal variables follows a chi-square distribution with $$k$$ degrees of freedom. It takes only non-negative values and is right-skewed. Used in Sections 3, 5 and 11.

### 1.5 Degrees of freedom

Degrees of freedom equal the number of values that can vary freely once the constraints on them are imposed. Used in Sections 3, 4, 5 and 11.

### 1.6 Critical value and p-value

$$p=P\left(\chi^2_{df}\ge \chi^2_{\text{observed}}\right)$$

The p-value is the right-tail probability of obtaining a statistic at least as large as the one observed when the null hypothesis is true. The null is rejected when $$p\le\alpha$$. Used in Sections 6, 7 and 11.

### 1.7 Summation notation

$$\sum_{i=1}^{k} a_i=a_1+a_2+\cdots+a_k$$

Here $$i$$ labels the category and $$k$$ is the number of categories. Used throughout.

## 2 When the Test Is Needed

The test applies when the outcome is a **count in a category**, for example how many firms report environmental spending or how many households use each cooking fuel. It does not apply to a continuous outcome such as average electricity spending.

The terms used are listed below.

| Term | Meaning |
| --- | --- |
| Categorical variable | Values name groups (ownership, sector, adoption status) |
| Frequency | The number of units in a category or combination of categories |
| Contingency table | A cross-tabulation of counts for two or more categorical variables |
| Observed count $$O$$ | The count actually in the sample |
| Expected count $$E$$ | The count that would be seen if the null hypothesis were true |

The test asks whether the gap between $$O$$ and $$E$$ is larger than ordinary sampling variation can explain.

## 3 Derivation of the Test Statistic

The statistic is
$$\chi^2=\sum\frac{(O-E)^2}{E}.\tag{3.0}$$

Consider $$k$$ categories. $$i$$ labels the category. $$n$$ is the total number of units. $$p_i$$ is the probability, under the null hypothesis, that a unit falls in category $$i$$. $$O_i$$ is the observed count in category $$i$$.

| Line | Justification |
| --- | --- |
| $$E_i=np_i\qquad(3.1)$$ | Expected value of a binomial count (Section 1.1) |
| $$\operatorname{Var}(O_i)=np_i(1-p_i)\qquad(3.2)$$ | Variance of a binomial count (Section 1.1) |
| $$Z_i=\dfrac{O_i-E_i}{\sqrt{np_i(1-p_i)}}\qquad(3.3)$$ | Standardisation of $$O_i$$ using (3.1) and (3.2) (Section 1.3) |
| $$Z_i^2\approx\chi^2_1\qquad(3.4)$$ | For large $$E_i$$ the binomial count is approximately normal, and a squared standard normal is $$\chi^2_1$$ (Section 1.4) |
| $$\displaystyle\sum_i Z_i^2(1-p_i)=\sum_i\frac{(O_i-E_i)^2}{np_i}\qquad(3.5)$$ | Substitute (3.3) into the left side; $$(1-p_i)$$ cancels the same factor in the denominator |
| $$\displaystyle\sum_i Z_i^2(1-p_i)=\sum_i\frac{(O_i-E_i)^2}{E_i}\qquad(3.6)$$ | Replace $$np_i$$ by $$E_i$$ using (3.1); this is (3.0) |
| $$\displaystyle\sum_i O_i=n\qquad(3.7)$$ | The categories are exhaustive, so the counts must add to the total |
| $$\chi^2\sim\chi^2_{k-1}\qquad(3.8)$$ | The constraint (3.7) removes one free count; Pearson's limiting result gives $$k-1$$ degrees of freedom |

The step from (3.5) to (3.8) is Pearson's theorem and is used here as a standard result.

> **Intuition.** Subtracting gives the gap between what was observed and what was expected. Squaring stops positive and negative gaps from cancelling. Dividing by $$E$$ makes each gap relative to its expected size, since a gap of 10 matters more when 20 were expected than when 2,000 were expected. A larger $$\chi^2$$ means a bigger departure from the null hypothesis.

> **Remark.** The approximation in (3.4) requires expected counts that are not too small. A common rule of thumb, not a theorem, is that most expected counts should be at least 5.

## 4 Goodness of Fit

The data are one categorical variable. The null hypothesis is that the population proportions equal specified values $$p_{i}$$.

$$E_i=np_i,\qquad df=k-1-m,$$

where $$m$$ is the number of parameters estimated from the data to obtain the $$p_i$$ (usually $$m=0$$).

### 4.1 Worked example

A benchmark distribution gives cooking fuel shares of 40% LPG/PNG, 30% electricity, 20% biomass and 10% other. A survey of $$n=300$$ households finds 150, 60, 60 and 30.

| Line | Justification |
| --- | --- |
| $$E_1=300(0.40)=120$$ | (3.1) with $$p_1=0.40$$ |
| $$E_2=300(0.30)=90,\ E_3=300(0.20)=60,\ E_4=300(0.10)=30$$ | (3.1) for the other categories |
| $$\dfrac{(150-120)^2}{120}=7.5$$ | One term of (3.0) |
| $$\dfrac{(60-90)^2}{90}=10.0$$ | One term of (3.0) |
| $$\dfrac{(60-60)^2}{60}=0,\ \dfrac{(30-30)^2}{30}=0$$ | One term of (3.0) |
| $$\chi^2=7.5+10.0+0+0=17.5$$ | Sum of the terms, equation (3.0) |
| $$df=4-1=3$$ | Equation (3.8) |

The 5% critical value for 3 degrees of freedom is 7.815 and the p-value is about 0.0006. Since $$p<0.05$$, the null hypothesis is rejected: the sample distribution differs from the benchmark.

> **Check.** The observed counts add to $$150+60+60+30=300=n$$, and the expected counts add to $$120+90+60+30=300$$. Both totals must agree, otherwise (3.7) is violated.

> **Intuition.** Almost all of the discrepancy comes from two categories: LPG/PNG is used more than the benchmark implies and electricity less. Categories that match the benchmark contribute nothing.

## 5 Independence and Homogeneity

Two categorical variables are cross-tabulated. $$i=1,\dots,r$$ labels the row category. $$j=1,\dots,c$$ labels the column category. $$O_{ij}$$ is the observed count in cell $$(i,j)$$. $$R_i$$ is the row total, $$C_j$$ is the column total and $$n$$ is the grand total.

### 5.1 Expected counts under independence

| Line | Justification |
| --- | --- |
| $$P(\text{row } i,\text{ column } j)=P(\text{row } i)\,P(\text{column } j)\qquad(5.1)$$ | Definition of independence (Section 1.2) |
| $$\hat P(\text{row } i)=R_i/n,\quad\hat P(\text{column } j)=C_j/n\qquad(5.2)$$ | Estimate each marginal probability by its sample share |
| $$E_{ij}=n\cdot\dfrac{R_i}{n}\cdot\dfrac{C_j}{n}\qquad(5.3)$$ | Expected count is $$n$$ times the probability (5.1), using (5.2) |
| $$E_{ij}=\dfrac{R_iC_j}{n}\qquad(5.4)$$ | Cancel one factor of $$n$$ in (5.3) |

### 5.2 Degrees of freedom

| Line | Justification |
| --- | --- |
| $$rc$$ cells | The table has $$r$$ rows and $$c$$ columns |
| $$1$$ constraint from the total | $$\sum O_{ij}=n$$, as in (3.7) |
| $$r-1$$ parameters estimated from the row totals | The $$r$$ row probabilities add to one, so $$r-1$$ are free |
| $$c-1$$ parameters estimated from the column totals | The $$c$$ column probabilities add to one, so $$c-1$$ are free |
| $$df=rc-1-(r-1)-(c-1)\qquad(5.5)$$ | Cells minus constraints and estimated parameters |
| $$df=rc-r-c+1=(r-1)(c-1)\qquad(5.6)$$ | Expand and factorise (5.5) |

### 5.3 Homogeneity

Homogeneity applies when there are $$r$$ separate samples of sizes $$R_i$$ and one categorical outcome with $$c$$ categories. The null hypothesis is that the outcome distribution is identical in all $$r$$ groups.

| Line | Justification |
| --- | --- |
| $$\hat p_j=C_j/n\qquad(5.7)$$ | Under the null the common share of category $$j$$ is estimated by the pooled share |
| $$E_{ij}=R_i\hat p_j=\dfrac{R_iC_j}{n}\qquad(5.8)$$ | Expected count is the group size times the pooled share; this equals (5.4) |
| $$r(c-1)$$ free proportions | Each group has $$c$$ proportions that add to one |
| $$c-1$$ estimated common proportions | The pooled shares in (5.7) |
| $$df=r(c-1)-(c-1)=(r-1)(c-1)\qquad(5.9)$$ | Free proportions minus estimated ones; this equals (5.6) |

> **Intuition.** Independence and homogeneity use identical arithmetic. The difference lies in the sampling design. Independence has one sample with two variables measured on each unit. Homogeneity has separate samples, for example rural and urban households, with one outcome compared across them.

### 5.4 Summary of the three forms

| Form | Data | Null hypothesis | Expected count | Degrees of freedom |
| --- | --- | --- | --- | --- |
| Goodness of fit | One categorical variable | Population proportions equal the specified ones | $$np_i$$ | $$k-1$$ (fewer if parameters are estimated) |
| Independence | Two categorical variables, one sample | The variables are independent | $$R_iC_j/n$$ | $$(r-1)(c-1)$$ |
| Homogeneity | One categorical outcome, several samples | Distribution identical in all groups | $$R_iC_j/n$$ | $$(r-1)(c-1)$$ |

## 6 Worked Example: Independence

Are ownership (public or private) and meeting a renewable purchase obligation (RPO) associated across 100 distribution companies?

| Ownership | Met RPO | Did not meet RPO | Total |
| --- | --- | --- | --- |
| Public | 36 | 24 | 60 |
| Private | 18 | 22 | 40 |
| Total | 54 | 46 | 100 |

| Line | Justification |
| --- | --- |
| $$E_{11}=60(54)/100=32.4$$ | (5.4), public and met |
| $$E_{12}=60(46)/100=27.6$$ | (5.4), public and not met |
| $$E_{21}=40(54)/100=21.6$$ | (5.4), private and met |
| $$E_{22}=40(46)/100=18.4$$ | (5.4), private and not met |
| $$\dfrac{(36-32.4)^2}{32.4}=0.400$$ | One term of (3.0) |
| $$\dfrac{(24-27.6)^2}{27.6}=0.470$$ | One term of (3.0) |
| $$\dfrac{(18-21.6)^2}{21.6}=0.600$$ | One term of (3.0) |
| $$\dfrac{(22-18.4)^2}{18.4}=0.704$$ | One term of (3.0) |
| $$\chi^2=0.400+0.470+0.600+0.704=2.174$$ | Sum of the four terms |
| $$df=(2-1)(2-1)=1$$ | Equation (5.6) |

The 5% critical value for 1 degree of freedom is 3.841 and the p-value is about 0.14. The result is **not statistically significant** at the 5% level, so independence is not rejected. Descriptively, 60% of public companies and 45% of private companies met the obligation, a gap of 15 percentage points, but the test does not show this gap to be statistically significant.

### 6.1 A shortcut for $$2\times2$$ tables

Label the cells $$a,b$$ (first row) and $$c,d$$ (second row), so that $$n=a+b+c+d$$.

| Line | Justification |
| --- | --- |
| $$a-E_{11}=a-\dfrac{(a+b)(a+c)}{n}\qquad(6.1)$$ | Definition of the gap, using (5.4) |
| $$a-E_{11}=\dfrac{a(a+b+c+d)-(a+b)(a+c)}{n}\qquad(6.2)$$ | Write $$a$$ over the common denominator $$n$$ and substitute $$n=a+b+c+d$$ |
| $$a-E_{11}=\dfrac{ad-bc}{n}\qquad(6.3)$$ | Expand the numerator of (6.2); the terms $$a^2$$, $$ab$$ and $$ac$$ cancel |
| $$\lvert O_{ij}-E_{ij}\rvert=\dfrac{\lvert ad-bc\rvert}{n}\ \text{for all four cells}\qquad(6.4)$$ | Row and column totals are fixed, so the other three gaps equal (6.3) in absolute value |
| $$\displaystyle\sum_{ij}\frac{1}{E_{ij}}=n\left(\frac1{R_1}+\frac1{R_2}\right)\left(\frac1{C_1}+\frac1{C_2}\right)\qquad(6.5)$$ | Use $$1/E_{ij}=n/(R_iC_j)$$ from (5.4) and factorise the sum |
| $$\displaystyle\sum_{ij}\frac1{E_{ij}}=\frac{n^3}{R_1R_2C_1C_2}\qquad(6.6)$$ | $$\frac1{R_1}+\frac1{R_2}=\frac{n}{R_1R_2}$$ and likewise for columns |
| $$\chi^2=\dfrac{(ad-bc)^2}{n^2}\cdot\dfrac{n^3}{R_1R_2C_1C_2}\qquad(6.7)$$ | Factor the common squared gap (6.4) out of (3.0) and use (6.6) |
| $$\chi^2=\dfrac{n(ad-bc)^2}{R_1R_2C_1C_2}\qquad(6.8)$$ | Simplify (6.7) |

Applying (6.8) to the example: $$ad-bc=36(22)-24(18)=792-432=360$$, so $$\chi^2=100(360)^2/(60\cdot40\cdot54\cdot46)=12{,}960{,}000/5{,}961{,}600=2.174$$, which agrees with the cell-by-cell calculation.

> **Intuition.** The statistic is large when the cross-products $$ad$$ and $$bc$$ differ substantially, that is, when the odds of being in the first column differ between the two rows. It also grows in proportion to $$n$$: the same percentages in a larger sample give stronger evidence.

> **Remark.** Row percentages compare compliance within ownership groups. Column percentages compare ownership mix within compliance categories. They answer different questions, so the table must be read in the direction that matches the research question.

## 7 Assumptions and Interpretation

The following assumptions apply.

- The data are counts of independent units in mutually exclusive and exhaustive categories, and each unit appears in one cell only.
- The sampling design supports the population claim.
- Expected counts are large enough for the approximation in (3.4) to hold.
- Categories and coding rules are defensible and applied consistently.

| Outcome | Conclusion |
| --- | --- |
| $$p\le\alpha$$ | Reject the null hypothesis: evidence of a departure from the benchmark or of an association |
| $$p>\alpha$$ | Fail to reject the null hypothesis: there is not enough evidence against it. This is not proof that it is true |

Statistical significance is not the same as importance, and an association is not causation.

## 8 Strength of Association

The statistic (3.0) does not measure strength, because it grows with $$n$$. Effect sizes remove this dependence.

### 8.1 Derivation of the phi coefficient and Cramér's V

| Line | Justification |
| --- | --- |
| $$\chi^2_{\max}=n\ \text{for a }2\times2\text{ table}\qquad(8.1)$$ | Under perfect association $$b=c=0$$ and $$a=d=n/2$$; (6.8) gives $$n(n^2/4)^2/(n/2)^4=n$$ |
| $$\varphi=\sqrt{\chi^2/n}\qquad(8.2)$$ | Divide by the maximum (8.1) and take the square root, so that $$0\le\varphi\le1$$ |
| $$\chi^2_{\max}=n\min(r-1,c-1)\ \text{for an }r\times c\text{ table}\qquad(8.3)$$ | Standard generalisation of (8.1) |
| $$V=\sqrt{\dfrac{\chi^2}{n\min(r-1,c-1)}}\qquad(8.4)$$ | Divide by the maximum (8.3) and take the square root; this is Cramér's V |
| $$C=\sqrt{\dfrac{\chi^2}{\chi^2+n}}\qquad(8.5)$$ | Coefficient of contingency |

For the example: $$\varphi=V=\sqrt{2.174/100}=0.147$$ and $$C=\sqrt{2.174/102.174}=0.146$$.

> **Remark.** $$C$$ never reaches 1, and its maximum depends on the table size, so it should not be compared across tables of different dimensions. Cramér's V is usually preferred. Neither measure has a direction.

### 8.2 Where the result comes from

The overall test does not say which cells drive the result. Inspect the observed and expected counts together with the standardised residuals $$(O-E)/\sqrt{E}$$: a large positive value means more units than expected, and a large negative value means fewer. Cell-by-cell follow-up creates multiple-testing concerns.

## 9 Cases Where the Test Is Not Appropriate

| Situation | Better choice |
| --- | --- |
| Continuous outcome (tariff, productivity, emissions) | $$t$$-test, ANOVA, regression or a non-parametric test |
| Ordinal outcome (low, medium, high) | Trend test or ordinal regression, since chi-square ignores the ordering |
| Paired binary outcome (same units before and after) | McNemar's test (Section 10) |
| Control for other variables needed | Logistic regression (binary outcome) or log-linear models (multiway tables) |
| Complex survey data (strata, clusters, weights) | Survey-adjusted tests such as Rao-Scott corrections |

Common errors are: using percentages or means as if they were counts; treating repeated firm-year or household-year observations as independent; claiming causality; reporting only the p-value; using chi-square for a continuous outcome because normality failed; ignoring the ordering of categories; and merging categories after seeing the results to obtain significance.

A reporting template: "A Pearson chi-square test of independence examined the association between X and Y among [sample]. The association was [significant / not significant], $$\chi^2$$(df, N) = ..., p = ... Cramér's V = ... The pattern shows that ..."

## 10 McNemar's Test for Paired Binary Outcomes

The same $$n$$ units are classified twice, for example connected or not connected to the grid before and after a subsidy. Let $$b$$ be the number of units that changed from yes to no, and $$c$$ the number that changed from no to yes. Units that did not change carry no information about change.

| Line | Justification |
| --- | --- |
| $$b\sim\text{Binomial}\left(b+c,\tfrac12\right)\qquad(10.1)$$ | Under the null of no net change, each changing unit is equally likely to move either way |
| $$E(b)=\dfrac{b+c}2,\quad\operatorname{Var}(b)=\dfrac{b+c}4\qquad(10.2)$$ | Binomial mean and variance (Section 1.1) with $$n=b+c$$ and $$p=\tfrac12$$ |
| $$z=\dfrac{b-(b+c)/2}{\sqrt{(b+c)/4}}\qquad(10.3)$$ | Standardisation of $$b$$ using (10.2) (Section 1.3) |
| $$z=\dfrac{b-c}{\sqrt{b+c}}\qquad(10.4)$$ | Simplify (10.3): numerator $$=(b-c)/2$$, denominator $$=\sqrt{b+c}/2$$ |
| $$\chi^2=z^2=\dfrac{(b-c)^2}{b+c},\quad df=1\qquad(10.5)$$ | Square (10.4) and use $$Z^2\sim\chi^2_1$$ (Section 1.4) |

**Numerical example** (illustrative numbers). If 30 households moved from not connected to connected ($$c=30$$) and 10 moved the other way ($$b=10$$), then $$\chi^2=(10-30)^2/40=10$$. The critical value for 1 degree of freedom is 3.841 and $$p\approx0.0016$$, so the change is statistically significant.

> **Intuition.** Only the households that changed status are informative. If the subsidy had no effect, movements in either direction would be equally likely, so a large imbalance between $$b$$ and $$c$$ is evidence of a real shift.

## 11 A Second Use: Testing a Population Variance

The same distribution also tests whether a normal population's variance equals a stated value $$\sigma_0^2$$. This use is distinct from the Pearson test above.

&#8203;$$x_i$$ is the $$i$$-th observation, $$\mu$$ the population mean, $$\bar x$$ the sample mean, $$s^2$$ the sample variance and $$n$$ the sample size.

| Line | Justification |
| --- | --- |
| $$\displaystyle\sum_{i=1}^n\left(\frac{x_i-\mu}{\sigma}\right)^2\sim\chi^2_n\qquad(11.1)$$ | Each term is a squared standard normal (Sections 1.3 and 1.4) |
| $$\displaystyle\sum(x_i-\mu)^2=\sum(x_i-\bar x)^2+n(\bar x-\mu)^2\qquad(11.2)$$ | Add and subtract $$\bar x$$ inside each term; the cross term sums to zero |
| $$\displaystyle\sum_{i=1}^n\frac{(x_i-\bar x)^2}{\sigma^2}\sim\chi^2_{n-1}\qquad(11.3)$$ | In (11.2) the term $$n(\bar x-\mu)^2/\sigma^2$$ is a single squared standard normal and accounts for one degree of freedom |
| $$\displaystyle\sum(x_i-\bar x)^2=(n-1)s^2\qquad(11.4)$$ | Definition of the sample variance $$s^2$$ |
| $$\chi^2=\dfrac{(n-1)s^2}{\sigma_0^2},\quad df=n-1\qquad(11.5)$$ | Substitute (11.4) into (11.3) with $$\sigma^2=\sigma_0^2$$ under the null |

**Numerical example** (illustrative numbers). With $$n=26$$ weekly price observations and $$s^2=1.8\sigma_0^2$$, $$\chi^2=25(1.8)=45$$. The upper 5% critical value for 25 degrees of freedom is 37.65 and $$p\approx0.008$$, so the variance is statistically significantly larger than the baseline.

| | Variance test | Pearson chi-square test |
| --- | --- | --- |
| Data | Quantitative observations (for example weights) | Frequencies in categories |
| Question | Is the population variance equal to $$\sigma_0^2$$? | Does a distribution fit a benchmark, or are two categorical variables associated? |
| Conditions | Random, independent sample from a **normal** population | Independent units; adequate expected counts |
| Degrees of freedom | $$n-1$$ | Depends on the table |

> **Remark.** The variance test is sensitive to departures from normality, unlike tests of the mean. Check normality first.

## 12 Practice Problems

### 12.1 Problem 1: identifying outcomes that suit a count-based test

> **Question.** Which of the following is about counts in categories?
>
> - (A) Does the proportion of firms reporting environmental expenditure differ across industry groups?
> - (B) Is the type of economic activity associated with the state in which a factory is located?
> - (C) Does electricity expenditure differ between public and private firms?

**Solution.**

| Question | Counts in categories? | Reasoning |
| --- | --- | --- |
| A | Yes | Each firm falls in a category (reports or does not report) and the groups are categories (industry). This is a test of homogeneity or independence (Section 5). |
| B | Yes | Both variables are categorical, so counts fill a two-way table. This is a test of independence (Section 5.1). |
| C | No | Electricity expenditure is a continuous amount. Use a $$t$$-test, ANOVA, regression or a non-parametric test (Section 9). |

> **Intuition.** The type of the outcome variable decides the test. Chi-square needs the outcome to be a category, not an amount, even when the explanatory variable (ownership in C) is categorical.

### 12.2 Problem 2: choosing the test

> **Question.** Choose the appropriate test.
>
> - (A) 300 households: does primary cooking fuel follow the distribution reported in the previous census?
> - (B) 500 firms surveyed once: is export status associated with ownership type?
> - (C) Separate samples of rural and urban households: compare electricity-access categories (no connection, intermittent, reliable).
> - (D) The same 150 households interviewed before and after a subsidy: the outcome is connected or not connected.

**Solution.**

| Scenario | Test | Reasoning |
| --- | --- | --- |
| A | Goodness of fit | One categorical variable compared with a stated benchmark; $$df=k-1$$ (Section 4) |
| B | Independence | One sample, two categorical variables; $$df=(r-1)(c-1)$$ (Section 5.2) |
| C | Homogeneity | Separate samples, one categorical outcome with three categories, two groups; $$df=(2-1)(3-1)=2$$ (Section 5.3) |
| D | McNemar's test | The same units measured twice on a binary outcome, so ordinary chi-square does not apply (Section 10) |

> **Intuition.** The design, not the arithmetic, separates the forms. One sample against a benchmark is goodness of fit; one sample with two variables is independence; several samples with one outcome is homogeneity; paired measurements on the same units call for McNemar's test.

## Summary

The chi-square test compares observed counts with the counts expected under a null hypothesis, using $$\chi^2=\sum(O-E)^2/E$$. The expected counts are $$np_i$$ for goodness of fit and $$R_iC_j/n$$ for independence and homogeneity, and the degrees of freedom are $$k-1$$ and $$(r-1)(c-1)$$ respectively, each obtained by subtracting the constraints on the counts. The statistic measures evidence, not strength, so Cramér's V or the phi coefficient is reported alongside it. A paired binary outcome calls for McNemar's test, $$(b-c)^2/(b+c)$$, and a variance for a normal population is tested with $$(n-1)s^2/\sigma_0^2$$.
