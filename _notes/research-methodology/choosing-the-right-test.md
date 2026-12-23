---
layout: single
title: "Choosing the Right Test"
date: 2026-12-09
subject: "Research Methodology"
toc: true
wide: true
order: 8
---

Research methodology notes: a decision guide to the statistical tests

**Contents**

- 1 Mathematical Preliminaries
- 2 Step 1: Check the Data Before Choosing
- 3 Step 2: Find the Question in the Table
- 4 Step 3: Report Honestly
- 5 Worked Cases
- Summary

## 1 Mathematical Preliminaries

This note adds no new theory. It lists the statistics from the other notes, so that the choice of a test can be matched to the formula that results. Each formula is used here without derivation; the note where it is derived is given.

| Statistic | Formula | Meaning | Derived in | Used in |
| --- | --- | --- | --- | --- |
| $$z$$ for a mean | $$z=\dfrac{\bar x-\mu_0}{\sigma/\sqrt n}$$ | Distance of the sample mean from the benchmark in standard errors | Classical Parametric Tests, Section 3.1 | Section 3 |
| $$t$$ for a mean | $$t=\dfrac{\bar x-\mu_0}{s/\sqrt n}$$, $$n-1$$ df | Same, with $$\sigma$$ estimated | Classical Parametric Tests, Section 3.3 | Section 3 |
| Pooled $$t$$ | $$t=\dfrac{\bar x_1-\bar x_2}{s_p\sqrt{1/n_1+1/n_2}}$$, $$n_1+n_2-2$$ df | Difference of two independent means with equal variances | Classical Parametric Tests, Section 4.3 | Section 3 |
| Paired $$t$$ | $$t=\dfrac{\bar D}{s_D/\sqrt n}$$, $$n-1$$ df | Mean of the paired differences | Classical Parametric Tests, Section 5 | Section 3 |
| $$z$$ for a proportion | $$z=\dfrac{\hat p-p}{\sqrt{pq/n}}$$ | Distance of a sample share from a claimed share | Classical Parametric Tests, Section 6 | Section 3 |
| $$F$$ for two variances | $$F=s_1^2/s_2^2$$ | Ratio of two sample variances | Classical Parametric Tests, Section 7.2 | Section 3 |
| Correlation $$t$$ | $$t=r\sqrt{\dfrac{n-2}{1-r^2}}$$ | Tests whether a correlation is zero | Classical Parametric Tests, Section 8.1 | Section 3 |
| One-way $$F$$ | $$F=MS_B/MS_W$$ | Between-group over within-group variation | Analysis of Variance, Section 3.3 | Section 3 |
| Pearson $$\chi^2$$ | $$\chi^2=\sum(O-E)^2/E$$ | Observed against expected counts | Chi-Square Test, Section 3 | Section 3 |
| Variance $$\chi^2$$ | $$\chi^2=(n-1)s^2/\sigma_0^2$$ | Sample variance against a benchmark | Chi-Square Test, Section 11 | Section 3 |
| McNemar | $$\chi^2=(b-c)^2/(b+c)$$ | Change in a paired binary outcome | Chi-Square Test, Section 10 | Section 3 |
| Kruskal-Wallis | $$H=\frac{12}{n(n+1)}\sum R_i^2/n_i-3(n+1)$$ | Rank version of one-way ANOVA | Non-Parametric Tests, Section 4.2 | Section 3 |
| Spearman | $$r_s=1-6\sum d^2/[n(n^2-1)]$$ | Rank correlation | Non-Parametric Tests, Section 6.1 | Section 3 |

## 2 Step 1: Check the Data Before Choosing

1. **Scale of measurement.** Nominal or ordinal data point to non-parametric or chi-square methods; interval or ratio data open the parametric family (Data Sources, Measurement and Scaling note).
2. **Normality.** For numerical outcomes, run a normality test (Shapiro-Wilk is the usual choice for small samples) and look at a histogram or Q-Q plot (Hypothesis Testing and Normality note, Section 4). If the data are clearly non-normal and the sample is small, use the rank-based alternative. With a large sample, the Central Limit Theorem often rescues the parametric test.
3. **Sample size and knowledge of the variance.** Is $$\sigma$$ known? Is the sample small? These decide $$z$$ against $$t$$.
4. **Independence.** Are the observations independent, or are they repeated measures on the same units?

## 3 Step 2: Find the Question in the Table

| Question | Parametric choice | If non-normal or ordinal |
| --- | --- | --- |
| **One numerical variable against a benchmark** | | |
| Is the mean different from a stated value? | $$z$$-test (known $$\sigma$$ or large $$n$$); $$t$$-test (unknown $$\sigma$$, small $$n$$); add the finite population correction for a small fixed population | Large $$n$$: the $$z$$-test still works. Small $$n$$: Wilcoxon signed-rank applied to the differences from the benchmark |
| **Comparing groups on a numerical outcome** | | |
| Two independent groups | $$z$$ (large or known variance) or pooled $$t$$ (small, equal variances) | Mann-Whitney $$U$$ |
| Two related groups (before and after) | Paired $$t$$-test | Wilcoxon signed-rank |
| Three or more independent groups | One-way ANOVA | Kruskal-Wallis $$H$$ |
| Three or more related measurements | Repeated-measures ANOVA | Friedman test |
| Two factors at once | Two-way ANOVA (check the interaction first) | Not applicable |
| Hold a covariate fixed | ANCOVA | Not applicable |
| Several outcomes at once | MANOVA | Not applicable |
| **Spread** | | |
| One variance against a benchmark | Chi-square test of a variance | Not applicable |
| Equality of two variances | $$F$$-test (larger variance on top) | Not applicable |
| **Categories and proportions** | | |
| One proportion against a claim; two proportions | $$z$$-test for proportions (large $$n$$) | Not applicable |
| One categorical variable against a known distribution | Chi-square goodness of fit | Not applicable |
| Two categorical variables in one sample | Chi-square test of independence (add Cramér's $$V$$) | Not applicable |
| Same categorical outcome in separate samples | Chi-square test of homogeneity | Not applicable |
| Same units, binary outcome, before and after | McNemar's test | Not applicable |
| **Relationships** | | |
| Strength of a linear relationship | Pearson $$r$$, tested with a $$t$$-test ($$n-2$$ df) | Spearman $$r_s$$ or Kendall's tau |
| Relationship holding a third variable fixed | Partial correlation ($$t$$-test, $$n-k$$ df) | Not applicable |
| Several predictors of one outcome | Multiple correlation $$R$$ ($$F$$-test) and multiple regression | Not applicable |
| Prediction, controls, causal designs | Regression (OLS, fixed effects, difference-in-differences, IV) | Not applicable |
| Many correlated survey items | Factor analysis (exploratory, then confirmatory) | Not applicable |

### 3.1 The three questions in order

The choice follows from three questions asked in this order.

1. What kind of variable is the outcome?
2. How many groups or variables are compared?
3. Are the groups independent, or are the same units measured again?

> **Intuition.** The table is a lookup on those three answers. Once the outcome type, the number of groups and the pairing are known, usually one parametric test and one rank-based test remain, and the data decide between them through the normality check.

## 4 Step 3: Report Honestly

- State the null hypothesis, the test, the statistic, the degrees of freedom and the p-value.
- Choose one-sided or two-sided before looking at the data.
- Say "not statistically significant" when $$p\ge0.05$$; do not describe it as proof of no effect.
- Add an effect size, because significance depends on the sample size and importance does not.
- With many tests on the same data, remember that false alarms accumulate: the chance of at least one is $$1-(1-\alpha)^m$$ (Analysis of Variance note, Section 2). This is the reason ANOVA exists and the reason pre-registration matters (Research Ethics note, Section 4.4).

## 5 Worked Cases

> **Example.** Case 1. Daily earnings of 250 delivery riders, right-skewed, compared with a minimum-wage benchmark. The sample is large and the variance unknown, so the $$z$$-test uses the sample standard deviation: $$z=(\bar x-\mu_0)/(s/\sqrt n)$$ (Classical Parametric Tests, Section 3.4).

> **Example.** Case 2. Starting salaries from three colleges with extreme outliers and 8 students each. The sample is small and skewed, with three independent groups, so the Kruskal-Wallis test applies (Non-Parametric Tests, Section 4).

> **Example.** Case 3. Savings rates of the same 30 households before and after a tax reform, with differences clearly not normal. The data are paired, so the Wilcoxon signed-rank test applies (Non-Parametric Tests, Section 5).

## Summary

The test follows from three questions asked in order: what kind of variable the outcome is, how many groups or variables are compared, and whether the groups are independent or the same units measured again. A check of scale, normality, sample size and independence then decides between a parametric test and its rank-based counterpart. Results are reported with the statistic, degrees of freedom, p-value and an effect size, and a result with $$p\ge0.05$$ is described as not statistically significant, not as proof of no effect.
