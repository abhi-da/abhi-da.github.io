---
layout: single
title: "Analysis of Variance (ANOVA)"
date: 2026-12-09
subject: "Research Methodology"
toc: true
wide: true
order: 12
---

Research methodology notes

**Contents**

- 1 Mathematical Preliminaries
- 2 Why Several $$t$$-Tests Are Not Enough
- 3 One-Way ANOVA
- 4 Two-Way ANOVA
- 5 Reading Two-Way Output
- 6 Other Members of the ANOVA Family
- Summary

## 1 Mathematical Preliminaries

Each entry gives a result used later without derivation, its meaning, and the sections where it is used.

### 1.1 Deviations from a mean sum to zero

$$\sum_{i=1}^{n}(x_i-\bar x)=0$$

&#8203;$$x_i$$ is the $$i$$-th observation and $$\bar x$$ is the sample mean. Positive and negative deviations cancel exactly. Used in Sections 3.2 and 4.2.

### 1.2 Expected squared deviation

$$E\left[\sum_{i=1}^{n}(x_i-\bar x)^2\right]=(n-1)\sigma^2$$

&#8203;$$\sigma^2$$ is the population variance. This is why the sample variance divides by $$n-1$$. Used in Section 3.3.

### 1.3 Chi-square and $$F$$ distributions

$$\frac{\sum_{i=1}^n(x_i-\bar x)^2}{\sigma^2}\sim\chi^2_{n-1}\ \text{(normal sample)},\qquad F_{\nu_1,\nu_2}=\frac{\chi^2_{\nu_1}/\nu_1}{\chi^2_{\nu_2}/\nu_2}\ \text{(independent chi-squares)}$$

&#8203;$$\nu_1$$ and $$\nu_2$$ are degrees of freedom. The $$F$$ distribution takes only non-negative values and is right-skewed. Used in Sections 3.3 and 5.

### 1.4 Probability of at least one false alarm

$$P(\text{at least one Type I error in }m\text{ independent tests})=1-(1-\alpha)^m$$

$$\alpha$$ is the level of each test. Derived in Section 2. Used in Section 2.

### 1.5 Number of pairs

$$\binom k2=\frac{k(k-1)}{2}$$

The number of ways to choose 2 of $$k$$ groups. Used in Section 2.

## 2 Why Several $$t$$-Tests Are Not Enough

To compare $$k$$ group means by two-sample tests, every pair must be compared.

| Line | Justification |
| --- | --- |
| $$m=\dfrac{k(k-1)}2\qquad(2.1)$$ | Number of pairs among $$k$$ groups (Section 1.5) |
| $$P(\text{no Type I error in one test})=1-\alpha\qquad(2.2)$$ | Complement of a Type I error |
| $$P(\text{no Type I error in }m\text{ tests})=(1-\alpha)^m\qquad(2.3)$$ | Independent tests: multiply the probabilities |
| $$P(\text{at least one Type I error})=1-(1-\alpha)^m\qquad(2.4)$$ | Complement of (2.3) |

**Numerical check.** With four layouts, $$k=4$$, $$m=6$$ and $$\alpha=0.05$$: $$1-0.95^6=1-0.7351=0.265$$. The chance of at least one false alarm is about 26.5%, not 5%. For $$k=2$$, $$m=1$$ and (2.4) gives $$\alpha$$, as it should.

> **Remark.** The pairwise tests share data, so they are not exactly independent, and (2.4) is an approximation. It shows the correct direction and rough size of the inflation. One overall test on all groups keeps the error rate at $$\alpha$$.

**Assumptions of ANOVA.**

- *Independence:* observations within and between groups are independent.
- *Normality:* the outcome is approximately normal within each group.
- *Homogeneity of variance:* the spread within each group is roughly equal. The $$F$$-test of two variances (Classical Parametric Tests note, Section 7.2) can check this for two groups.

## 3 One-Way ANOVA

One-way ANOVA tests whether the means of $$k\ge3$$ independent groups differ. $$H_0$$: all group means are equal. $$H_1$$: at least one group mean differs.

### 3.1 Notation

- &#8203;$$i=1,\dots,k$$ labels the group and $$k$$ is the number of groups.
- &#8203;$$j=1,\dots,n_i$$ labels the observation within group $$i$$, and $$n_i$$ is the size of group $$i$$.
- &#8203;$$X_{ij}$$ is observation $$j$$ in group $$i$$.
- $$N=\sum n_i$$ is the total number of observations.
- &#8203;$$\bar X_i$$ is the mean of group $$i$$ and $$\bar X$$ is the grand mean of all $$N$$ observations.

### 3.2 Splitting the variation

| Line | Justification |
| --- | --- |
| $$X_{ij}-\bar X=(X_{ij}-\bar X_i)+(\bar X_i-\bar X)\qquad(3.1)$$ | Add and subtract $$\bar X_i$$ |
| $$(X_{ij}-\bar X)^2=(X_{ij}-\bar X_i)^2+(\bar X_i-\bar X)^2+2(X_{ij}-\bar X_i)(\bar X_i-\bar X)\qquad(3.2)$$ | Square (3.1) |
| $$\displaystyle\sum_{j=1}^{n_i}(X_{ij}-\bar X_i)=0\qquad(3.3)$$ | Deviations from the group mean sum to zero (Section 1.1) |
| $$\displaystyle\sum_{j}2(X_{ij}-\bar X_i)(\bar X_i-\bar X)=2(\bar X_i-\bar X)\sum_j(X_{ij}-\bar X_i)=0\qquad(3.4)$$ | $$(\bar X_i-\bar X)$$ does not depend on $$j$$, so it factors out; then apply (3.3) |
| $$\displaystyle\sum_{j}(X_{ij}-\bar X)^2=\sum_j(X_{ij}-\bar X_i)^2+n_i(\bar X_i-\bar X)^2\qquad(3.5)$$ | Sum (3.2) over $$j$$; the middle term does not depend on $$j$$ so it appears $$n_i$$ times; the cross term vanishes by (3.4) |
| $$SS_T=SS_W+SS_B\qquad(3.6)$$ | Sum (3.5) over $$i$$, with $$SS_T=\sum\sum(X_{ij}-\bar X)^2$$, $$SS_W=\sum\sum(X_{ij}-\bar X_i)^2$$ and $$SS_B=\sum n_i(\bar X_i-\bar X)^2$$ |

&#8203;$$SS_T$$ is the total variation. $$SS_B$$ is the variation between group means and is the signal. $$SS_W$$ is the variation of individuals about their own group mean and is the noise.

### 3.3 Why the ratio follows an $$F$$ distribution

Assume every group has mean $$\mu_i$$ and common variance $$\sigma^2$$.

| Line | Justification |
| --- | --- |
| $$E\left[\sum_j(X_{ij}-\bar X_i)^2\right]=(n_i-1)\sigma^2\qquad(3.7)$$ | Expected squared deviation within group $$i$$ (Section 1.2) |
| $$E(SS_W)=\sum_i(n_i-1)\sigma^2=(N-k)\sigma^2\qquad(3.8)$$ | Sum (3.7) over groups; $$\sum(n_i-1)=N-k$$ |
| $$MS_W=\dfrac{SS_W}{N-k},\quad E(MS_W)=\sigma^2\qquad(3.9)$$ | Divide (3.8) by its degrees of freedom |
| Under $$H_0$$ all $$\mu_i=\mu$$, so the $$k$$ group means are $$k$$ draws with mean $$\mu$$ and variance $$\sigma^2/n_i$$ | Variance of a sample mean |
| $$E(SS_B)=(k-1)\sigma^2\qquad(3.10)$$ | Under $$H_0$$, $$SS_B$$ is $$k$$ squared deviations of group means about the grand mean, with one constraint (they average to the grand mean); the same argument as (3.7) with $$k$$ means gives $$k-1$$ |
| $$MS_B=\dfrac{SS_B}{k-1},\quad E(MS_B)=\sigma^2\ \text{under }H_0\qquad(3.11)$$ | Divide (3.10) by its degrees of freedom |
| $$F=\dfrac{MS_B}{MS_W}\sim F_{k-1,\,N-k}\qquad(3.12)$$ | Under $$H_0$$ and normality $$SS_B/\sigma^2\sim\chi^2_{k-1}$$ and $$SS_W/\sigma^2\sim\chi^2_{N-k}$$ independently; take the ratio of each divided by its degrees of freedom (Section 1.3) |

If $$H_0$$ is false, $$E(MS_W)$$ is still $$\sigma^2$$ but $$E(MS_B)=\sigma^2+\dfrac{\sum n_i(\mu_i-\mu)^2}{k-1}$$ is larger, so $$F$$ is expected to exceed 1. The test rejects $$H_0$$ when $$F$$ exceeds the upper $$\alpha$$ point of $$F_{k-1,N-k}$$.

> **Intuition.** Dividing a sum of squares by its degrees of freedom turns it into an average variance. Under $$H_0$$ both mean squares estimate the same $$\sigma^2$$, so their ratio is near 1. When group means truly differ, only $$MS_B$$ grows.

> **Remark.** The test is one-sided in the $$F$$ distribution because only a large $$F$$ indicates differences. A significant $$F$$ shows that at least one group differs, not which one; a follow-up (post-hoc) comparison with an adjustment for multiple tests, such as the Bonferroni correction $$\alpha/m$$, identifies the pairs.

### 3.4 Worked example

Three teaching methods, three students each. Method A: 4, 5, 6. Method B: 6, 7, 8. Method C: 8, 9, 10.

| Line | Justification |
| --- | --- |
| $$\bar X_A=5,\ \bar X_B=7,\ \bar X_C=9,\ \bar X=7$$ | Group means and grand mean |
| $$SS_B=3(5-7)^2+3(7-7)^2+3(9-7)^2=24$$ | Definition in (3.6) |
| $$SS_W=\left[(-1)^2+0+1^2\right]\times3=6$$ | Each group has deviations $$-1,0,1$$ about its mean |
| $$SS_T=\sum(X_{ij}-7)^2=24+6=30$$ | Equation (3.6) |
| $$\sum(X_{ij}-7)^2=9+4+1+1+0+1+1+4+9=30$$ | Direct check of $$SS_T$$ |
| $$MS_B=24/(3-1)=12,\quad MS_W=6/(9-3)=1$$ | Equations (3.9) and (3.11) |
| $$F=12/1=12$$ | Equation (3.12) with $$(2,6)$$ degrees of freedom |

The 5% critical value for $$(2,6)$$ degrees of freedom is 5.14 and $$p=0.008$$, so $$H_0$$ is rejected: at least one method differs. The share of total variation due to the method is $$SS_B/SS_T=24/30=0.80$$.

Applications: average household income across four regions; GDP growth across free-market, mixed and state-directed economies; unemployment duration across technology, manufacturing and hospitality workers; fall in purchasing power from inflation across low-, middle- and high-income households.

## 4 Two-Way ANOVA

Two-way ANOVA studies how two categorical factors together affect one continuous outcome. For example, test scores may depend on Factor A (teaching method: online or in person) and Factor B (weekly study hours: low or high). It runs three $$F$$-tests.

| Effect | Null hypothesis | Question |
| --- | --- | --- |
| Main effect of A | Means of all levels of A are equal | Does teaching method alone change scores? |
| Main effect of B | Means of all levels of B are equal | Do study hours alone change scores? |
| Interaction $$A\times B$$ | The effect of A is the same at every level of B | Does the effect of teaching method depend on study hours? |

### 4.1 Notation

- &#8203;$$a$$ and $$b$$ are the numbers of levels of A and B.
- &#8203;$$n$$ is the number of observations in each cell (each combination of A and B), and $$N=abn$$.
- &#8203;$$Y_{ijk}$$ is observation $$k$$ in the cell with level $$i$$ of A and level $$j$$ of B.
- &#8203;$$\bar Y_{ij}$$ is the cell mean, $$\bar Y_{i\cdot}$$ the mean of level $$i$$ of A, $$\bar Y_{\cdot j}$$ the mean of level $$j$$ of B, and $$\bar Y$$ the grand mean.

### 4.2 Decomposition

| Line | Justification |
| --- | --- |
| $$\bar Y_{ij}-\bar Y=(\bar Y_{i\cdot}-\bar Y)+(\bar Y_{\cdot j}-\bar Y)+(\bar Y_{ij}-\bar Y_{i\cdot}-\bar Y_{\cdot j}+\bar Y)\qquad(4.1)$$ | Add the two main-effect deviations and a remainder; the three terms sum to the left side by cancellation |
| $$\text{Interaction}_{ij}=\bar Y_{ij}-\bar Y_{i\cdot}-\bar Y_{\cdot j}+\bar Y\qquad(4.2)$$ | The remainder in (4.1): the gap between the cell mean and the value predicted by adding the two main effects |
| $$SS_A=bn\sum_i(\bar Y_{i\cdot}-\bar Y)^2\qquad(4.3)$$ | Each level of A contains $$bn$$ observations |
| $$SS_B=an\sum_j(\bar Y_{\cdot j}-\bar Y)^2\qquad(4.4)$$ | Each level of B contains $$an$$ observations |
| $$SS_{AB}=n\sum_i\sum_j(\bar Y_{ij}-\bar Y_{i\cdot}-\bar Y_{\cdot j}+\bar Y)^2\qquad(4.5)$$ | Each cell contains $$n$$ observations |
| $$SS_E=\sum_i\sum_j\sum_k(Y_{ijk}-\bar Y_{ij})^2\qquad(4.6)$$ | Variation within cells, as in (3.6) |
| $$SS_T=SS_A+SS_B+SS_{AB}+SS_E\qquad(4.7)$$ | Square (4.1) and sum; cross terms vanish by the argument of (3.3) and (3.4) |

| Source | Degrees of freedom | Mean square | $$F$$ |
| --- | --- | --- | --- |
| A | $$a-1$$ | $$MS_A=SS_A/(a-1)$$ | $$MS_A/MS_E$$ |
| B | $$b-1$$ | $$MS_B=SS_B/(b-1)$$ | $$MS_B/MS_E$$ |
| $$A\times B$$ | $$(a-1)(b-1)$$ | $$MS_{AB}=SS_{AB}/[(a-1)(b-1)]$$ | $$MS_{AB}/MS_E$$ |
| Error | $$ab(n-1)$$ | $$MS_E=SS_E/[ab(n-1)]$$ | |
| Total | $$N-1$$ | | |

The degrees of freedom add up: $$(a-1)+(b-1)+(a-1)(b-1)+ab(n-1)=ab-1+ab(n-1)=abn-1=N-1$$.

### 4.3 Worked example of an interaction

Average scores, with $$n=10$$ students per cell.

| | High study hours | Low study hours | Row mean |
| --- | --- | --- | --- |
| Online | 80 | 50 | 65 |
| In person | 70 | 65 | 67.5 |
| Column mean | 75 | 57.5 | 66.25 |

| Line | Justification |
| --- | --- |
| Online, high: $$80-65-75+66.25=6.25$$ | Equation (4.2) |
| Online, low: $$50-65-57.5+66.25=-6.25$$ | Equation (4.2) |
| In person, high: $$70-67.5-75+66.25=-6.25$$ | Equation (4.2) |
| In person, low: $$65-67.5-57.5+66.25=6.25$$ | Equation (4.2) |
| $$SS_{AB}=10\times4\times6.25^2=1{,}562.5$$ | Equation (4.5): four cells, each deviation squared $$=39.0625$$ |
| $$SS_A=2(10)\left[(65-66.25)^2+(67.5-66.25)^2\right]=62.5$$ | Equation (4.3), $$bn=20$$ |
| $$SS_B=2(10)\left[(75-66.25)^2+(57.5-66.25)^2\right]=3{,}062.5$$ | Equation (4.4), $$an=20$$ |

**Check.** The variation between the four cell means is

$$10\left[13.75^2+(-16.25)^2+3.75^2+(-1.25)^2\right]=4{,}687.5,$$

which equals $$62.5+3{,}062.5+1{,}562.5$$. The decomposition is exact.

Online learning helps considerably when students study many hours (80 against 70) but hurts when they study few (50 against 65). A common description of the table that ignores B would hide this; that is what an interaction means.

> **Intuition.** If the effects of A and B simply added, every interaction term (4.2) would be zero and the lines joining cell means in a plot would be parallel. Non-zero interaction terms mean that the effect of one factor changes with the level of the other.

## 5 Reading Two-Way Output

1. **Check the interaction first.**
2. If the interaction is not statistically significant, the factors act independently and the main effects can be interpreted on their own.
3. If the interaction is statistically significant, a statement about A alone or B alone is misleading. Run a simple-main-effects analysis: test one factor at each level of the other. For the example of Section 4.3, test online against in person separately for high-hours and low-hours students.
4. Report an effect size, because statistical significance is not practical importance.

### 5.1 Partial eta squared

| Line | Justification |
| --- | --- |
| $$\eta_p^2=\dfrac{SS_{\text{Effect}}}{SS_{\text{Effect}}+SS_E}\qquad(5.1)$$ | Share of the variation that is not explained by other effects but is due to this effect |
| $$0\le\eta_p^2\le1\qquad(5.2)$$ | Both sums of squares are non-negative, so the fraction lies between 0 and 1 |
| $$\eta_p^2=0\iff SS_{\text{Effect}}=0\qquad(5.3)$$ | Limiting case: the effect explains nothing |

In the one-way example of Section 3.4, $$SS_E$$ is replaced by $$SS_W=6$$, giving $$24/(24+6)=0.80$$.

> **Remark.** Partial eta squared removes the variation explained by the other factors from the denominator, so values for different effects in the same table do not sum to one.

Applications: consumer spending by income bracket and region; wages by education and gender; crop yield by fertiliser type and irrigation method; retail sales by discount level and advertising medium.

## 6 Other Members of the ANOVA Family

| Type | Variables | Who is in the groups, and an application |
| --- | --- | --- |
| Factorial ANOVA | One continuous outcome; three or more factors | Different people in every combination. Discount tier, store setting and advertising channel on weekly revenue ($$3\times3\times3$$ design) |
| Repeated-measures ANOVA | One continuous outcome; one or more factors | The same people measured repeatedly. The same households tracked over four quarters |
| Mixed ANOVA (split-plot) | One continuous outcome; two or more factors | Some factors between different groups, others within the same people over time. Participants and a control group measured at baseline, 6 and 12 months |
| ANCOVA | One continuous outcome plus one or more continuous control variables | Different people in each group, with outside influences removed statistically. Export growth of subsidised and unsubsidised firms, controlling for baseline firm size |
| MANOVA | Two or more continuous outcomes; one or more factors | Different people in each group, several outcomes at once. Tax cuts against direct spending on GDP growth, inflation and unemployment together |

Different people in each group call for a between-subjects design. The same people measured again call for repeated measures. A mixture of both calls for mixed ANOVA. A background variable to hold fixed calls for ANCOVA. More than one outcome calls for MANOVA.

## Summary

ANOVA compares $$k$$ group means with one test, which keeps the false-alarm rate at $$\alpha$$ instead of the $$1-(1-\alpha)^m$$ produced by $$m$$ pairwise tests. The total sum of squares splits exactly into a between-group part and a within-group part, $$SS_T=SS_B+SS_W$$. Each part divided by its degrees of freedom estimates the common variance $$\sigma^2$$ under the null hypothesis, so $$F=MS_B/MS_W$$ is near 1 when the means are equal and large when they differ. Two-way ANOVA adds a second factor and an interaction term, $$\bar Y_{ij}-\bar Y_{i\cdot}-\bar Y_{\cdot j}+\bar Y$$, which must be examined first; partial eta squared reports the size of an effect.
