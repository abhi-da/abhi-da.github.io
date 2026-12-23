---
layout: single
title: "Factor Analysis"
date: 2026-12-09
subject: "Research Methodology"
toc: true
wide: true
order: 14
---

Research methodology notes

**Contents**

- 1 Mathematical Preliminaries
- 2 The problem it solves
- 3 Two types
- 4 Assumptions and main terms
- 5 Steps in exploratory factor analysis
- 6 Confirmatory factor analysis in five steps
- 7 The Factor Model
- 8 Consequences of the Model
- 9 Counting Parameters in Confirmatory Factor Analysis
- Summary

## 1 Mathematical Preliminaries

Each entry gives a result used later without derivation, its meaning, and the sections where it is used.

### 1.1 Variance and covariance of linear combinations

$$\operatorname{Var}(aX+bY)=a^2\operatorname{Var}(X)+b^2\operatorname{Var}(Y)+2ab\operatorname{Cov}(X,Y)$$

&#8203;$$a$$ and $$b$$ are constants. For independent variables the covariance is zero. For standardised variables (mean 0, variance 1) the covariance equals the correlation. Used in Sections 7 and 8.

### 1.2 Correlation matrix

$$R=[r_{jk}],\qquad r_{jj}=1,\qquad r_{jk}=r_{kj}$$

&#8203;$$j$$ and $$k$$ index the $$p$$ observed variables and $$r_{jk}$$ is the correlation between variables $$j$$ and $$k$$. Used in Sections 4, 5 and 8.

### 1.3 Eigenvalues and the trace

$$\sum_{j=1}^{p}\lambda_j=\operatorname{tr}(R)$$

An eigenvalue $$\lambda_j$$ of $$R$$ measures the variance captured by the $$j$$-th principal direction. The sum of the eigenvalues of a square matrix equals the sum of its diagonal entries (its trace). Used in Section 8.2.

### 1.4 Orthogonal matrices

$$TT'=I$$

A matrix $$T$$ with this property rotates axes without changing lengths. Here $$T'$$ is the transpose and $$I$$ the identity matrix. Used in Section 8.3.

### 1.5 Bartlett's test of sphericity

$$\chi^2=-\left[n-1-\frac{2p+5}{6}\right]\ln\vert R\vert ,\qquad df=\frac{p(p-1)}{2}$$

&#8203;$$n$$ is the sample size, $$p$$ the number of variables and $$\vert R\vert $$ the determinant of the correlation matrix. The null hypothesis is that $$R$$ is the identity matrix, so that no variables are correlated. Used in Section 4.

### 1.6 Counting distinct elements of a covariance matrix

A symmetric $$p\times p$$ matrix has $$p(p+1)/2$$ distinct entries. Used in Section 9.



## 2 The problem it solves

Suppose you want to know how a district's "Standard of Living" affects emigration across 300 districts. No column has that name. You have nine indicators: clean drinking water, hours of electricity, pucca (concrete) houses, indoor sanitation, female literacy, primary school dropout rate, infant mortality, rural road density and internet or smartphone access.

- Using **one indicator** gives a distorted picture (a district may have good roads only because a national highway passes through it).
- Putting **all nine into OLS** causes multicollinearity, because water, sanitation, housing and literacy all rise and fall together.

Factor analysis does three things: it **discovers hidden structure** (here two clusters: water, electricity, sanitation and housing move together; female literacy, dropouts and infant mortality move together), **filters out local quirks** such as the highway effect, and **builds clean index scores** (for example Factor 1: Basic Physical Infrastructure; Factor 2: Health and Education). You then regress emigration on the two factor scores.

## 3 Two types

|  | Exploratory (EFA) | Confirmatory (CFA) |
| --- | --- | --- |
| Goal | Discover hidden groupings | Test an existing theory |
| Starting point | No prior assumption about how items group | You specify the number of factors and which items belong to which |
| Use when | Building a relation from scratch | Validating a known relation between observed items and an unobserved factor |
| Example | 15 new survey questions on household behaviour reveal 3 factors: Inflation Anxiety, Wealth and Asset Optimism, Income Stability | Theory says development has two factors, Health (infant mortality, life expectancy, hospital beds) and Education (literacy, enrolment, teacher-student ratio); CFA tests the fit |

## 4 Assumptions and main terms

| Assumption | Rule of thumb |
| --- | --- |
| Adequate sample size | At least 100 to 300 respondents, and 5 to 10 observations per variable (a 20-question survey needs 100 to 200 people) |
| Enough, but not too much, correlation | Most correlations at least 0.30 (roughly 0.30 to 0.85); none near 0.90 or higher (redundant). Check with **KMO** (0.60 or above, 0.80+ ideal) and **Bartlett's test of sphericity** (must be significant, p < 0.05) |
| Linear relationships | Observed variables relate linearly to the factors |
| Interval or ratio data | Ordinal Likert data is widely used if there are at least 5 categories and no heavy skew |
| No extreme outliers | Outliers distort correlations |
| Normality | EFA is fairly forgiving; CFA strictly assumes multivariate normality |

| Term | Plain meaning |
| --- | --- |
| Observed (manifest) variable | The actual survey item or measurement in your data |
| Latent variable (factor) | The hidden theme inferred from how items group (for example "brand loyalty") |
| Factor loading | Value from −1 to +1 showing how strongly an item relates to a factor |
| Cross-loading | An item loading heavily on two or more factors, which makes it ambiguous and a candidate for removal |
| Eigenvalue | How much total variance a factor explains; keep factors above 1.0 |
| Scree plot | Line graph of eigenvalues from largest to smallest; keep factors to the left of the "elbow" where the curve flattens |
| Communality | Share of an item's variance explained by all factors together; below about 0.30 means a poor fit |
| Uniqueness | The opposite: variance specific to that item, including random error |
| Orthogonal rotation | Keeps factors at 90 degrees, assuming they are uncorrelated |
| Oblique rotation | Lets factors correlate, often more realistic (anxiety and depression) |
| Factor score | A composite score for each respondent on each factor, useful for later regression or clustering |

*Scree plot example:* if the curve bends sharply at Factor 4, keep the 3 factors to its left; the flat tail after the elbow is mostly noise.

## 5 Steps in exploratory factor analysis

1. **Check suitability.** Scan the correlation matrix; run KMO (above 0.60) and Bartlett's test (p < 0.05).
2. **Choose an extraction method.** *Principal axis factoring (PAF)* suits skewed or non-normal data. It splits each variable into common variance (the shared signal) and unique and error variance (noise), strips the noise first, and extracts factors from the shared part only. *Maximum likelihood (ML)* suits normal data and gives formal tests; it finds the loadings that make the observed correlation matrix most probable.
3. **Decide how many factors.** Kaiser's criterion (eigenvalue above 1), the scree plot elbow, or **parallel analysis** (keep only factors stronger than those from random data).
4. **Rotate.** Rotation sharpens results so each variable belongs mainly to one factor. Orthogonal is simple but rare in real economics; oblique is preferred in economics because factors such as education and health are correlated.
5. **Interpret and name.** Group variables with strong loadings (above 0.40 or 0.50) on the same factor, drop cross-loading or weak items, and name each factor using theory and judgement.
6. **Create factor scores** (optional) for use in OLS regression or an index.

## 6 Confirmatory factor analysis in five steps

*Running example: multidimensional household poverty.* Factor 1, Material Deprivation: lack of electricity, poor housing material, lack of clean water. Factor 2, Human Capital Deprivation: years of schooling, child school attendance, access to basic healthcare.

| Step | What happens |
| --- | --- |
| 1. Specify the model | Use theory to say which indicators belong to which latent factor. Each indicator has an **error term** (specific variance from other real causes plus random measurement error). The two factors are allowed to **covary**; an ideal covariance range is 0.30 to 0.80, and above 0.85 to 0.90 suggests the factors are really one |
| 2. Identify the model | Check there are enough known pieces to estimate the unknowns. With 6 variables there are 6 × 7 / 2 = 21 unique variances and covariances. Unknowns: 4 free loadings (one per factor is fixed at 1.0 to set the scale), 6 error variances, 2 factor variances, 1 covariance = 13. Degrees of freedom = 21 − 13 = 8, which is above 0, so the model is **over-identified** and testable |
| 3. Estimate | Use software (R, Stata, Mplus) with an algorithm, usually maximum likelihood |
| 4. Evaluate fit | Check loadings and fit indices (table below) |
| 5. Modify | If fit is poor, inspect modification indices, but change the model only when it makes theoretical sense |

### 6.1 Fit measures

| Measure | What it tells you | Rule of thumb |
| --- | --- | --- |
| Standardised factor loading | How strongly an indicator reflects the factor; squaring it gives the share of that indicator's variance explained (0.80 squared = 0.64, so 64%) | Above 0.50, ideally above 0.70 |
| CFI (Comparative Fit Index) | How much better the model is than a baseline where no variables are related | 0.90 or 0.95 and above |
| TLI (Tucker-Lewis Index) | Like CFI but penalises unnecessary complexity | 0.90 or 0.95 and above |
| RMSEA | Amount of mismatch, adjusted for degrees of freedom; lower is better | Below 0.06 or 0.08 |

**Modification indices.** A large value (for example 24.5) for linking the errors of "lack of electricity" and "lack of clean water" suggests a shared outside cause such as a village infrastructure shortage. A large value (18.2) for an arrow from Material Deprivation to Healthcare Access suggests that item is not purely human capital. **Crucial rule:** change the model only for strong theoretical reasons. Chasing better numbers turns a confirmatory analysis into an exploratory one, and the revised model must then be tested on a new sample. Many economists prefer to drop a messy cross-loading item rather than keep the cross-loading arrow.



## 7 The Factor Model

Sections 2 to 6 describe factor analysis in words. This section states the model they rest on and derives its main consequences.

### 7.1 Setting up the model

For one respondent, let $$x_j$$ be the standardised value of observed variable $$j$$ ($$j=1,\dots,p$$). Let $$f_m$$ be the value of latent factor $$m$$ ($$m=1,\dots,q$$, with $$q<p$$). Let $$\lambda_{jm}$$ be the loading of variable $$j$$ on factor $$m$$, and $$e_j$$ the unique part of variable $$j$$ (specific causes plus measurement error).

$$x_j=\lambda_{j1}f_1+\cdots+\lambda_{jq}f_q+e_j\qquad(7.1)$$

Four assumptions are made.

1. Each $$f_m$$ has mean 0 and variance 1. This fixes the scale of the factor.
2. Each $$e_j$$ has mean 0 and variance $$\psi_j$$, called the uniqueness.
3. The unique parts are uncorrelated with the factors and with each other.
4. In this section the factors are uncorrelated with each other (orthogonal).

### 7.2 One factor: the correlation between two variables

Take $$q=1$$, so $$x_j=\lambda_jf+e_j$$.

| Line | Justification |
| --- | --- |
| $$\operatorname{Cov}(x_j,x_k)=\operatorname{Cov}(\lambda_jf+e_j,\ \lambda_kf+e_k)\qquad(7.2)$$ | Substitute (7.1) for both variables, $$j\ne k$$ |
| $$\operatorname{Cov}(x_j,x_k)=\lambda_j\lambda_k\operatorname{Var}(f)\qquad(7.3)$$ | Expand (7.2) (Section 1.1); all covariances involving $$e_j$$ or $$e_k$$ are zero by assumption 3 |
| $$r_{jk}=\lambda_j\lambda_k\qquad(7.4)$$ | $$\operatorname{Var}(f)=1$$ by assumption 1, and for standardised variables the covariance is the correlation |
| $$\operatorname{Var}(x_j)=\lambda_j^2+\psi_j=1\qquad(7.5)$$ | Variance of (7.1) (Section 1.1); $$x_j$$ is standardised |
| $$\psi_j=1-\lambda_j^2\qquad(7.6)$$ | Rearrange (7.5) |

Equation (7.5) splits the variance of each variable into a shared part $$\lambda_j^2$$ (its communality, Section 4) and a unique part $$\psi_j$$ (its uniqueness). Equation (7.6) shows that the two add to one.

**Recovering loadings from three variables.** Multiplying (7.4) for pairs $$(1,2)$$ and $$(1,3)$$ and dividing by the pair $$(2,3)$$:

| Line | Justification |
| --- | --- |
| $$\dfrac{r_{12}\,r_{13}}{r_{23}}=\dfrac{(\lambda_1\lambda_2)(\lambda_1\lambda_3)}{\lambda_2\lambda_3}\qquad(7.7)$$ | Equation (7.4) for each pair |
| $$\lambda_1^2=\dfrac{r_{12}\,r_{13}}{r_{23}}\qquad(7.8)$$ | Cancel $$\lambda_2\lambda_3$$ in (7.7) |

**Numerical check.** Let $$r_{12}=0.48$$, $$r_{13}=0.48$$ and $$r_{23}=0.36$$. Then $$\lambda_1^2=0.48(0.48)/0.36=0.64$$, so $$\lambda_1=0.8$$. From (7.4), $$\lambda_2=0.48/0.8=0.6$$ and $$\lambda_3=0.6$$. Check: $$\lambda_2\lambda_3=0.36=r_{23}$$ as required. The uniquenesses are $$1-0.64=0.36$$, $$1-0.36=0.64$$ and $$0.64$$.

> **Intuition.** If one hidden factor drives several items, their pairwise correlations are products of their loadings. Items that load strongly on the factor are strongly correlated with each other, which is why clusters of correlated items reveal a factor.

> **Remark.** With three variables and one factor the model has exactly as many parameters (three loadings) as correlations (three), so it fits perfectly and cannot be tested. A test needs more variables than this (Section 9).

### 7.3 Several factors: communality

With $$q$$ orthogonal factors, repeating the steps of Section 7.2 gives

$$\operatorname{Var}(x_j)=\sum_{m=1}^{q}\lambda_{jm}^2+\psi_j=1,\qquad h_j^2=\sum_{m=1}^{q}\lambda_{jm}^2\qquad(7.9)$$

where $$h_j^2$$ is the communality of variable $$j$$. The step uses assumption 4: the factors are uncorrelated, so the cross terms vanish. If the factors are correlated (oblique), the cross terms $$2\lambda_{jm}\lambda_{jn}\operatorname{Cov}(f_m,f_n)$$ are added and $$h_j^2$$ is no longer the sum of squared loadings.

**Numerical check.** An item with loadings 0.8 and 0.3 on two orthogonal factors has $$h^2=0.64+0.09=0.73$$ and uniqueness $$0.27$$. It lies above the threshold of 0.30 given in Section 4.

## 8 Consequences of the Model

### 8.1 Why high loadings and the 0.30 correlation rule are linked

By (7.4), two items that both load at least $$0.55$$ on a common factor have a correlation of at least $$0.55^2\approx0.30$$. This is the origin of the rule that most correlations should be around 0.30 or more; a correlation near zero means the items share no factor.

### 8.2 Eigenvalues and the Kaiser criterion

| Line | Justification |
| --- | --- |
| $$\sum_{j=1}^{p}\lambda_j=\operatorname{tr}(R)\qquad(8.1)$$ | Sum of eigenvalues equals the trace (Section 1.3) |
| $$\operatorname{tr}(R)=p\qquad(8.2)$$ | Each diagonal entry of a correlation matrix is 1 (Section 1.2) |
| $$\sum_{j=1}^{p}\lambda_j=p\qquad(8.3)$$ | Combine (8.1) and (8.2) |
| $$\text{Share of total variance explained by factor }j=\dfrac{\lambda_j}{p}\qquad(8.4)$$ | Divide a factor's variance by the total variance $$p$$ from (8.3) |
| One standardised variable contributes variance $$1$$ | Definition of standardisation |

A factor with $$\lambda_j>1$$ therefore explains more variance than a single original variable, which is the logic of the Kaiser criterion. A factor with $$\lambda_j<1$$ explains less than one variable and is not worth retaining as a summary.

**Numerical check.** For two variables with correlation $$0.6$$, $$R=\begin{pmatrix}1&0.6\\0.6&1\end{pmatrix}$$ has eigenvalues $$1.6$$ and $$0.4$$. They add to $$2=p$$, and the first factor explains $$1.6/2=80\%$$ of the variance.

> **Remark.** The criterion is a rule of thumb. It tends to retain too many factors when $$p$$ is large, which is why the scree plot and parallel analysis are used alongside it.

### 8.3 Rotation does not change the fit

Let $$\Lambda$$ be the $$p\times q$$ matrix of loadings and $$T$$ a $$q\times q$$ orthogonal matrix. A rotation replaces $$\Lambda$$ by $$\Lambda^*=\Lambda T$$.

| Line | Justification |
| --- | --- |
| $$\Lambda^*\Lambda^{*\prime}=\Lambda TT'\Lambda'\qquad(8.5)$$ | Transpose of a product reverses the order |
| $$\Lambda^*\Lambda^{*\prime}=\Lambda\Lambda'\qquad(8.6)$$ | $$TT'=I$$ (Section 1.4) |
| $$h_j^{2*}=\left[\Lambda^*\Lambda^{*\prime}\right]_{jj}=\left[\Lambda\Lambda'\right]_{jj}=h_j^2\qquad(8.7)$$ | The communality is the $$j$$-th diagonal entry of $$\Lambda\Lambda'$$ by (7.9) |

Rotation changes how the shared variance is divided among the factors and leaves the correlations the model implies, and every communality, unchanged.

**Numerical check.** Rotate the loadings $$(0.8,0.3)$$ through $$30^\circ$$: $$\lambda_1^*=0.8\cos30^\circ+0.3\sin30^\circ=0.843$$ and $$\lambda_2^*=-0.8\sin30^\circ+0.3\cos30^\circ=-0.140$$. Then $$0.843^2+0.140^2=0.730=h^2$$, as in Section 7.3.

> **Intuition.** Rotation is a change of viewpoint. The data are fixed; rotation chooses the viewpoint from which each item loads mainly on one factor, so the factors are easiest to name.

> **Remark.** Because every rotation fits equally well, the choice between orthogonal and oblique rotation is a matter of theory, not of fit. An oblique rotation is not an orthogonal one, so (8.6) does not apply to it, although the same conclusion about fit holds with the factor correlations included.

### 8.4 Bartlett's test: a numerical illustration

With $$n=300$$ respondents, $$p=9$$ indicators and $$\vert R\vert =0.02$$ (illustrative):

$$\chi^2=-\left[299-\tfrac{23}{6}\right]\ln0.02=295.17\times3.912=1154.7,\qquad df=\tfrac{9\cdot8}{2}=36.$$

This is far above the critical value of 50.998, so the null hypothesis that the variables are uncorrelated is rejected, and factor analysis is appropriate. If $$R=I$$, then $$\vert R\vert =1$$ and $$\ln\vert R\vert =0$$, so $$\chi^2=0$$: no correlation, nothing to explain.

## 9 Counting Parameters in Confirmatory Factor Analysis

A model can be tested only if it has fewer parameters than the data provide pieces of information. $$p$$ is the number of observed variables.

| Line | Justification |
| --- | --- |
| $$\text{Information}=\dfrac{p(p+1)}{2}\qquad(9.1)$$ | Distinct variances and covariances of $$p$$ variables (Section 1.6) |
| $$\text{Parameters}=\text{free loadings}+\text{error variances}+\text{factor variances}+\text{factor covariances}\qquad(9.2)$$ | Everything the model must estimate |
| $$df=\dfrac{p(p+1)}{2}-\text{Parameters}\qquad(9.3)$$ | Information minus parameters |

For the household poverty model of Section 6: $$p=6$$, so information is $$6\cdot7/2=21$$. Each factor has three indicators, and one loading per factor is fixed at 1.0 to set the factor's scale, leaving $$2+2=4$$ free loadings. There are 6 error variances, 2 factor variances and 1 covariance. Therefore parameters $$=4+6+2+1=13$$ and $$df=21-13=8$$.

**An alternative way of fixing the scale.** Instead of fixing one loading per factor at 1, fix each factor's variance at 1. Then all 6 loadings are free and the 2 factor variances are not estimated: parameters $$=6+6+0+1=13$$. The degrees of freedom are again $$8$$, so the choice does not change the model's fit or its testability; it changes only the units in which loadings are reported.

**Interpreting $$df$$.** If $$df<0$$ the model is under-identified and cannot be estimated. If $$df=0$$ the model is just identified and fits perfectly, as in the three-variable case of Section 7.2, so no fit test is possible. If $$df>0$$ the model is over-identified and testable, because the model restricts the covariance matrix and the data can contradict the restrictions.

> **Intuition.** Each degree of freedom is one way in which the observed covariances could disagree with the model. Fit indices such as CFI, TLI and RMSEA summarise how far they disagree.

## Summary

Factor analysis explains $$p$$ correlated observed variables by $$q<p$$ latent factors through $$x_j=\sum_m\lambda_{jm}f_m+e_j$$. With one factor the correlation between two items is the product of their loadings, $$r_{jk}=\lambda_j\lambda_k$$, and each item's variance splits into a communality and a uniqueness that add to one. Eigenvalues of the correlation matrix sum to $$p$$, which is why factors with eigenvalues above 1 are retained. Rotation leaves communalities and fit unchanged. A confirmatory model is testable when its degrees of freedom, $$p(p+1)/2$$ minus the number of parameters, are positive, as in the example with $$21-13=8$$.
