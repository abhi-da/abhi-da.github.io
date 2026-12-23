---
layout: single
title: "Non-Parametric Tests"
date: 2026-12-09
subject: "Research Methodology"
toc: true
wide: true
order: 10
---

Research methodology notes: rank-based alternatives to the $$t$$-test, ANOVA and Pearson correlation

**Contents**

- 1 Mathematical Preliminaries
- 2 When to Use a Rank-Based Test
- 3 Mann-Whitney $$U$$ Test
- 4 Kruskal-Wallis $$H$$ Test
- 5 Wilcoxon Signed-Rank Test
- 6 Spearman's Rank Correlation
- 7 Other Rank-Based and Related Tools
- Summary

## 1 Mathematical Preliminaries

Each entry gives a result used later without derivation, its meaning, and the sections where it is used.

### 1.1 Sums of integers and of squares

$$\sum_{r=1}^{n}r=\frac{n(n+1)}2,\qquad\sum_{r=1}^{n}r^2=\frac{n(n+1)(2n+1)}6$$

&#8203;$$r$$ is a rank from 1 to $$n$$. Used in Sections 3.2, 4, 5 and 6.

### 1.2 Variance of one rank

$$\operatorname{Var}(r)=\frac{n^2-1}{12}$$

If a rank is equally likely to be any of $$1,\dots,n$$, its mean is $$(n+1)/2$$ and its variance is $$(n^2-1)/12$$. Derived from (1.1) in Section 6.1. Used in Sections 5 and 6.

### 1.3 Counting combinations

$$\binom{N}{n}=\frac{N!}{n!\,(N-n)!}$$

The number of ways to choose $$n$$ items from $$N$$. Used in Sections 3.4 and 5.

### 1.4 Variance of a sample mean without replacement

$$\operatorname{Var}(\bar x)=\frac{\sigma^2}{m}\cdot\frac{N-m}{N-1}$$

&#8203;$$m$$ is the number of items drawn from $$N$$. Derived in the Classical Parametric Tests note, Section 3.2. Used in Section 5.

### 1.5 The chi-square distribution

The sum of $$k-1$$ approximately independent squared standard normal variables follows $$\chi^2_{k-1}$$. Used in Section 5.

### 1.6 Pearson correlation

$$r=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum(x_i-\bar x)^2\sum(y_i-\bar y)^2}}$$

Used in Section 6.

## 2 When to Use a Rank-Based Test

Non-parametric tests replace raw values by their ranks. They suit skewed data, outliers, small samples and ordinal scales, because ranks are unaffected by how extreme the largest values are.

| Situation | Parametric test | Non-parametric alternative |
| --- | --- | --- |
| Two independent groups | Independent-samples $$t$$-test | Mann-Whitney $$U$$ (Section 3) |
| Three or more independent groups | One-way ANOVA | Kruskal-Wallis $$H$$ (Section 4) |
| Two paired samples | Paired $$t$$-test | Wilcoxon signed-rank (Section 5) |
| Relationship between two variables | Pearson correlation | Spearman rank correlation (Section 6) |

> **Remark.** Rank tests need more observations than parametric tests to reach the same power when the parametric assumptions hold, but they remain valid when those assumptions fail.

## 3 Mann-Whitney $$U$$ Test

The test compares two independent groups when the data are highly skewed or have large outliers. $$H_0$$: the two groups come from the same distribution. Every value is converted to a rank, and the rank sums are compared.

### 3.1 Notation

&#8203;$$n_1$$ and $$n_2$$ are the group sizes and $$N=n_1+n_2$$. $$R_1$$ and $$R_2$$ are the sums of the pooled ranks in groups 1 and 2.

### 3.2 Steps and derivation of $$U$$

1. Pool both groups and rank all $$N$$ values from 1 (smallest). Tied values receive the average of the ranks they occupy.
2. Separate the ranks and compute $$R_1$$ and $$R_2$$.
3. Compute $$U_1$$ and $$U_2$$ as below. $$U=\min(U_1,U_2)$$.

$$U_1=n_1n_2+\frac{n_1(n_1+1)}2-R_1,\qquad U_2=n_1n_2+\frac{n_2(n_2+1)}2-R_2$$

The term $$n_1(n_1+1)/2$$ is the smallest possible rank sum of group 1, so $$R_1-n_1(n_1+1)/2$$ counts the pairs, one observation from each group, in which the group 1 value is the larger. Then $$U_1$$ is the number of pairs in which the group 2 value is larger.

| Line | Justification |
| --- | --- |
| $$R_1+R_2=\dfrac{N(N+1)}2\qquad(3.1)$$ | The pooled ranks are $$1,\dots,N$$ (Section 1.1) |
| $$U_1+U_2=2n_1n_2+\dfrac{n_1(n_1+1)+n_2(n_2+1)}2-\dfrac{N(N+1)}2\qquad(3.2)$$ | Add the definitions of $$U_1$$ and $$U_2$$ and use (3.1) |
| $$\dfrac{N(N+1)}2=\dfrac{n_1^2+2n_1n_2+n_2^2+n_1+n_2}2\qquad(3.3)$$ | Expand with $$N=n_1+n_2$$ |
| $$U_1+U_2=2n_1n_2-n_1n_2\qquad(3.4)$$ | Substitute (3.3) into (3.2); the terms in $$n_1^2$$, $$n_2^2$$, $$n_1$$ and $$n_2$$ cancel |
| $$U_1+U_2=n_1n_2\qquad(3.5)$$ | Simplify (3.4) |

Equation (3.5) shows that $$U$$ lies between 0 and $$n_1n_2/2$$. $$U=0$$ means one group lies entirely above the other, with no overlap, which is the strongest evidence against $$H_0$$. $$U=n_1n_2/2$$ means the groups are thoroughly mixed.

### 3.3 Worked example

Time on page (minutes). Old layout A: 2, 5, 7. New layout B: 10, 14, 18.

| Line | Justification |
| --- | --- |
| Ranks: $$2\to1,\ 5\to2,\ 7\to3,\ 10\to4,\ 14\to5,\ 18\to6$$ | Pooled ranking |
| $$R_1=1+2+3=6,\quad R_2=4+5+6=15$$ | Rank sums; check $$6+15=21=6\cdot7/2$$ by (3.1) |
| $$U_1=9+6-6=9$$ | $$n_1n_2=9$$, $$n_1(n_1+1)/2=6$$ |
| $$U_2=9+6-15=0$$ | Same formula for group 2 |
| $$U_1+U_2=9=n_1n_2$$ | Check with (3.5) |
| $$U=0$$ | The smaller value |

### 3.4 Exact p-value

Under $$H_0$$ every assignment of the $$N=6$$ ranks to the groups is equally likely. The number of ways to choose which 3 of the 6 ranks belong to group 1 is $$\binom63=20$$ (Section 1.3). $$U=0$$ occurs only when group 2 holds the ranks $$\{4,5,6\}$$, which is a single arrangement. Hence $$P(U=0)=1/20=0.05$$ and $$P(U=9)=0.05$$ for the opposite extreme.

- One-sided p-value: $$0.05$$, which is statistically significant at the 5% level.
- Two-sided p-value: $$2\times0.05=0.10$$, which is **not statistically significant** at the 5% level.

> **Remark.** With three observations per group, even perfect separation gives a two-sided p-value of 0.10. A two-sided test cannot reach significance at 5% with so few observations, which shows how little power very small samples have. The direction of the test must be fixed before the data are seen.

> **Intuition.** $$U$$ counts how often a value from one group beats a value from the other. If the groups are alike this happens about half the time, giving $$U\approx n_1n_2/2$$; if one group dominates the count approaches 0.

Applications: starting salaries of economics graduates from two universities; crop yields of farmers using a new micro-fertiliser against a control group.

## 4 Kruskal-Wallis $$H$$ Test

The test is the counterpart of one-way ANOVA. It needs at least three independent groups. For two groups use the Mann-Whitney test.

### 4.1 Notation

&#8203;$$k$$ is the number of groups, $$n_i$$ the size of group $$i$$, $$n=\sum n_i$$ the total, $$R_i$$ the sum of pooled ranks in group $$i$$, and $$\bar R_i=R_i/n_i$$ the mean rank of group $$i$$. $$H_0$$: all groups come from the same distribution.

### 4.2 Derivation of $$H$$

Under $$H_0$$ the ranks are assigned to groups at random, so each observation's rank is equally likely to be any of $$1,\dots,n$$ (Section 1.2).

| Line | Justification |
| --- | --- |
| $$E(\bar R_i)=\dfrac{n+1}2\qquad(4.1)$$ | Mean of the ranks $$1,\dots,n$$ (Section 1.1) |
| $$\operatorname{Var}(\bar R_i)=\dfrac{n^2-1}{12\,n_i}\cdot\dfrac{n-n_i}{n-1}\qquad(4.2)$$ | Variance of one rank (Section 1.2) divided by $$n_i$$, times the finite-population factor because ranks are drawn without replacement (Section 1.4) |
| $$\operatorname{Var}(\bar R_i)=\dfrac{(n+1)(n-n_i)}{12\,n_i}\qquad(4.3)$$ | Simplify (4.2): $$(n^2-1)/(n-1)=n+1$$ |
| $$Z_i^2=\dfrac{\left(\bar R_i-\frac{n+1}2\right)^2\,12\,n_i}{(n+1)(n-n_i)}\qquad(4.4)$$ | Square the standardised mean rank using (4.1) and (4.3) |
| $$H=\displaystyle\sum_i\left(1-\frac{n_i}{n}\right)Z_i^2\qquad(4.5)$$ | Weight each $$Z_i^2$$ by $$(1-n_i/n)$$ to correct for the dependence among the groups, in the same way as for the chi-square test of counts |
| $$H=\dfrac{12}{n(n+1)}\displaystyle\sum_i n_i\left(\bar R_i-\frac{n+1}2\right)^2\qquad(4.6)$$ | Substitute (4.4) into (4.5); $$(1-n_i/n)=(n-n_i)/n$$ cancels $$(n-n_i)$$ |
| $$\displaystyle\sum_i n_i\left(\bar R_i-\frac{n+1}2\right)^2=\sum_i\frac{R_i^2}{n_i}-(n+1)\sum_iR_i+\frac{n(n+1)^2}4\qquad(4.7)$$ | Expand the square; $$n_i\bar R_i=R_i$$ and $$\sum n_i=n$$ |
| $$\displaystyle\sum_iR_i=\frac{n(n+1)}2\qquad(4.8)$$ | All ranks are assigned to some group (Section 1.1) |
| $$\displaystyle\sum_i n_i\left(\bar R_i-\frac{n+1}2\right)^2=\sum_i\frac{R_i^2}{n_i}-\frac{n(n+1)^2}4\qquad(4.9)$$ | Substitute (4.8) into (4.7): $$-\frac{n(n+1)^2}2+\frac{n(n+1)^2}4=-\frac{n(n+1)^2}4$$ |
| $$H=\dfrac{12}{n(n+1)}\displaystyle\sum_i\frac{R_i^2}{n_i}-3(n+1)\qquad(4.10)$$ | Multiply (4.9) by $$12/[n(n+1)]$$; $$\frac{12}{n(n+1)}\cdot\frac{n(n+1)^2}4=3(n+1)$$ |
| $$H\approx\chi^2_{k-1}\qquad(4.11)$$ | The $$k$$ standardised mean ranks satisfy one constraint (the weighted mean rank is fixed), leaving $$k-1$$ free (Section 1.5) |

Tied values receive the average of the ranks they occupy. Reject $$H_0$$ when $$H$$ exceeds the chi-square critical value with $$k-1$$ degrees of freedom.

> **Intuition.** $$H$$ measures how far each group's average rank lies from the average rank of the whole sample, scaled so that a chi-square table applies. If a group's values are systematically high, its average rank is high and $$H$$ is large.

> **Remark.** A significant result shows that at least one group differs, not which. The chi-square reference distribution is an approximation, adequate when each group has at least about five observations.

### 4.3 Worked example

Starting salaries (lakh rupees) at three colleges. College 1: 2, 3, 4. College 2: 5, 6, 7. College 3: 8, 9, 10. There are no ties.

| Line | Justification |
| --- | --- |
| Ranks: 1–3, 4–6 and 7–9 for the three colleges | The values are already in increasing order |
| $$R_1=6,\ R_2=15,\ R_3=24$$ | Group rank sums; check $$6+15+24=45=9\cdot10/2$$ by (4.8) |
| $$\sum R_i^2/n_i=(36+225+576)/3=279$$ | Group totals squared over group sizes |
| $$H=\dfrac{12}{9\times10}(279)-3(10)=37.2-30=7.2$$ | Equation (4.10) |
| Check by (4.6): $$\bar R=2,5,8$$ and $$(n+1)/2=5$$, so $$\frac{12}{90}\cdot3\left(9+0+9\right)=7.2$$ | Equation (4.6) |

With 2 degrees of freedom the 5% critical value is 5.991 and $$p=0.027$$, so at least one college differs.

Applications: starting salaries across five colleges; household consumption across three rural regions after an infrastructure project.

## 5 Wilcoxon Signed-Rank Test

The test is the counterpart of the paired $$t$$-test. It uses both the direction (sign) and the size (rank) of each paired difference.

### 5.1 Steps and distribution of the statistic

1. &#8203;$$H_0$$: the median difference is zero. $$H_1$$: it is not.
2. Compute $$D=B-A$$ for every pair.
3. Drop pairs with $$D=0$$ and reduce $$n$$ accordingly.
4. Rank the absolute differences from 1 (smallest) to $$n$$. Ties receive the average rank.
5. Attach the signs again. $$T^+$$ is the sum of ranks of positive differences and $$T^-$$ is the sum of ranks of negative differences.
6. The statistic is $$W=\min(T^+,T^-)$$. A small $$W$$ is evidence against $$H_0$$.

| Line | Justification |
| --- | --- |
| $$T^++T^-=\dfrac{n(n+1)}2\qquad(5.1)$$ | Every rank is attached to exactly one sign (Section 1.1) |
| Under $$H_0$$ each difference is equally likely to be positive or negative | The distribution of differences is symmetric about zero |
| There are $$2^n$$ equally likely sign patterns | Each of the $$n$$ ranks is positive or negative |
| $$P(T^-\le w)=\dfrac{\#\{\text{patterns with }T^-\le w\}}{2^n}\qquad(5.2)$$ | Exact one-sided p-value by counting patterns |

### 5.2 Worked example

Weekly hours of six workers before (A) and after (B) a minimum-wage rise. A: 10, 12, 9, 14, 11, 13. B: 12, 15, 9, 18, 10, 17.

| Line | Justification |
| --- | --- |
| $$D=+2,+3,0,+4,-1,+4$$ | $$B-A$$ for each worker |
| Drop the zero, so $$n=5$$ | Step 3 |
| $$\lvert D\rvert=2,3,4,1,4$$ with ranks $$2,3,4.5,1,4.5$$ | The two values of 4 share ranks 4 and 5, so each receives 4.5 |
| $$T^+=2+3+4.5+4.5=14,\quad T^-=1$$ | Rank sums by sign; check $$14+1=15=5\cdot6/2$$ by (5.1) |
| $$W=1$$ | The smaller value |
| Patterns with $$T^-\le1$$: all positive ($$T^-=0$$) and only rank 1 negative ($$T^-=1$$), so 2 of $$2^5=32$$ | Equation (5.2) |
| One-sided $$p=2/32=0.0625$$, two-sided $$p=0.125$$ | Double for the two-sided test |

The result is **not statistically significant**: five pairs are too few to be convincing, even though four of five workers increased their hours.

Applications: hours within firms before and after a minimum-wage rise; savings rates before and after a tax reform; productivity under fixed pay and under bonus pay; yields of the same plots before and after a drought-resistant seed.

## 6 Spearman's Rank Correlation

Spearman's coefficient measures the strength and direction of a monotonic relationship between two ranked variables: whether they rise and fall together, not necessarily at a constant rate. Because it uses ranks it resists outliers and suits ordinal data.

### 6.1 Derivation

&#8203;$$x_i$$ and $$y_i$$ are the ranks of observation $$i$$ on the two variables, $$i=1,\dots,n$$, and $$d_i=x_i-y_i$$. Apply the Pearson formula (Section 1.6) to the ranks.

| Line | Justification |
| --- | --- |
| $$\bar x=\bar y=\dfrac{n+1}2\qquad(6.1)$$ | Mean of the ranks $$1,\dots,n$$ (Section 1.1) |
| $$S=\displaystyle\sum(x_i-\bar x)^2=\sum x_i^2-n\bar x^2\qquad(6.2)$$ | Expand the square; $$\sum x_i=n\bar x$$ |
| $$S=\dfrac{n(n+1)(2n+1)}6-\dfrac{n(n+1)^2}4\qquad(6.3)$$ | Substitute (6.1) and the sum of squares (Section 1.1) |
| $$S=\dfrac{n(n+1)}{12}\left[2(2n+1)-3(n+1)\right]\qquad(6.4)$$ | Common denominator 12; factor out $$n(n+1)$$ |
| $$S=\dfrac{n(n^2-1)}{12}\qquad(6.5)$$ | Simplify the bracket: $$4n+2-3n-3=n-1$$, and $$(n+1)(n-1)=n^2-1$$ |
| $$\sum(y_i-\bar y)^2=S\qquad(6.6)$$ | The $$y$$ ranks are also $$1,\dots,n$$ |
| $$d_i=(x_i-\bar x)-(y_i-\bar y)\qquad(6.7)$$ | The means (6.1) are equal and cancel |
| $$\sum d_i^2=S+S-2\sum(x_i-\bar x)(y_i-\bar y)\qquad(6.8)$$ | Square (6.7) and sum, using (6.2) and (6.6) |
| $$\sum(x_i-\bar x)(y_i-\bar y)=S-\dfrac12\sum d_i^2\qquad(6.9)$$ | Solve (6.8) |
| $$r_s=\dfrac{S-\frac12\sum d_i^2}{\sqrt{S\cdot S}}=1-\dfrac{\sum d_i^2}{2S}\qquad(6.10)$$ | Pearson formula with (6.6) and (6.9) |
| $$r_s=1-\dfrac{6\sum d_i^2}{n(n^2-1)}\qquad(6.11)$$ | Substitute (6.5) into (6.10) |

The same derivation gives the variance of a single rank used in Section 1.2: $$S/n=(n^2-1)/12$$.

**Limiting cases.** If the rankings agree exactly, every $$d_i=0$$ and $$r_s=1$$. If they are exactly reversed, $$\sum d_i^2=4S$$ and $$r_s=-1$$ (for $$n=3$$, ranks $$(1,2,3)$$ against $$(3,2,1)$$ give $$d=-2,0,2$$, so $$\sum d^2=8$$ and $$r_s=1-48/24=-1$$).

### 6.2 Worked example

Five countries are ranked 1 to 5 on GDP per capita and ranked 2, 1, 4, 3, 5 on a literacy index.

| Line | Justification |
| --- | --- |
| $$d=-1,+1,-1,+1,0$$ | Rank differences |
| $$\sum d^2=4$$ | Sum of squares |
| $$r_s=1-\dfrac{6(4)}{5(24)}=0.80$$ | Equation (6.11) |

A strong positive association. To test it, the $$5!=120$$ equally likely orderings under $$H_0$$ include $$8$$ with $$\sum d^2\le4$$, so the exact one-sided p-value is $$8/120=0.067$$ and the two-sided p-value is $$0.133$$. The association is **not statistically significant** at 5%.

> **Intuition.** Spearman's coefficient is Pearson's correlation computed on ranks. It equals 1 whenever one variable always rises with the other, even if the relationship is curved.

Applications: country ranks on GDP per capita against literacy; a corruption ranking against rank in attracting foreign investment; employee-happiness rank against productivity; consumers' preference ranks against prices.

## 7 Other Rank-Based and Related Tools

| Tool | Used for |
| --- | --- |
| Friedman test | Three or more related groups or conditions over time; the rank-based counterpart of repeated-measures ANOVA |
| Kendall's tau | Correlation for small datasets or datasets with many tied ranks |
| Data Envelopment Analysis | Estimating production frontiers and technical efficiency across operating units; a frontier-efficiency method, not a hypothesis test |
| Chi-square test of independence | Association between two categorical variables using frequencies (see the Chi-Square Test note) |

## Summary

Non-parametric tests replace values by ranks and so remain valid for skewed, small or ordinal data. The Mann-Whitney statistic counts the pairs in which one group's value beats the other's, with $$U_1+U_2=n_1n_2$$ and exact p-values obtained by counting the $$\binom{N}{n_1}$$ equally likely rank assignments. The Kruskal-Wallis statistic $$H=\frac{12}{n(n+1)}\sum R_i^2/n_i-3(n+1)$$ is a weighted sum of squared standardised mean ranks with a chi-square reference distribution on $$k-1$$ degrees of freedom. The Wilcoxon statistic compares positive and negative rank sums over $$2^n$$ sign patterns. Spearman's coefficient $$r_s=1-6\sum d_i^2/[n(n^2-1)]$$ is Pearson's correlation applied to ranks. With very small samples none of these tests can reach statistical significance at 5% two-sided in the examples given.
