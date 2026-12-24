---
layout: single
title: "Chapter 8. Determinants"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "III. Linear algebra"
toc: true
order: 10
---

The determinant of a square matrix is a single number that tells you whether the matrix is invertible, by what factor the associated linear map scales volume, and (in Chapter 10) what the product of the eigenvalues is. In economics, determinants appear in Cramer's rule for comparative statics, in the Jacobian of a change of variables, and in the leading principal minors used to test second-order conditions. We define the determinant by three properties, show how to compute it, and prove the product rule.

**Books.** Axler, *Linear Algebra Done Right*, Chapter 10 (determinants without permutations); Hoffman and Kunze, Chapter 5; Strang, Chapter 5; Lang, *Linear Algebra*, Chapter VII; Simon and Blume, Chapter 9.

*Prerequisites: Chapters 6 and 7.*

---

## 1. Definition and the three properties

For an $$n \times n$$ matrix $$A$$ write its rows as $$a_1, \dots, a_n$$. The determinant $$\det A$$ is the unique function of the rows satisfying:

> **(D1) Normalisation.** $$\det I = 1$$.
>
> **(D2) Alternating.** Swapping two rows changes the sign of the determinant. (Hence a matrix with two equal rows has determinant $$0$$.)
>
> **(D3) Multilinear.** The determinant is linear in each row separately: if row $$i$$ is $$s u + t v$$ then $$\det$$ is $$s$$ times the determinant with $$u$$ in row $$i$$ plus $$t$$ times the determinant with $$v$$ in row $$i$$, the other rows being unchanged.

> **Theorem 1 (existence and uniqueness).** There is exactly one function $$\det : \mathbb{R}^{n \times n} \to \mathbb{R}$$ with (D1)–(D3). It is given by the **Leibniz formula**
>
> $$
> \det A = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma)\, a_{1 \sigma(1)} a_{2 \sigma(2)} \cdots a_{n \sigma(n)},
> $$
>
> where the sum is over all $$n!$$ permutations $$\sigma$$ of $$\{1, \dots, n\}$$ and $$\operatorname{sgn}(\sigma) = \pm 1$$ according to whether $$\sigma$$ is a product of an even or odd number of swaps.

*Why.* Expand each row $$a_i = \sum_j a_{ij} e_j$$ and use multilinearity to get a sum of terms $$a_{1 j_1} \cdots a_{n j_n} \det(e_{j_1}; \dots; e_{j_n})$$. If two of the $$j$$s coincide the determinant has two equal rows and is $$0$$ by (D2). Otherwise $$j = \sigma$$ is a permutation and $$\det(e_{\sigma(1)}; \dots; e_{\sigma(n)}) = \operatorname{sgn}(\sigma)$$ by (D2) and (D1). This shows uniqueness; one checks the formula satisfies (D1)–(D3).

> **Small cases.** For $$2 \times 2$$: $$\det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$$. For $$3 \times 3$$ (the rule of Sarrus): $$aei + bfg + cdh - ceg - bdi - afh$$ for the matrix with rows $$(a, b, c), (d, e, f), (g, h, i)$$.

The formula has $$n!$$ terms, so it is useless for computation when $$n$$ is large: $$20! \approx 2.4 \times 10^{18}$$. Section 3 gives an efficient method.

---

## 2. Properties

> **Theorem 2.** Let $$A, B$$ be $$n \times n$$.
>
> 1. Adding a multiple of one row to another does not change $$\det A$$. Multiplying one row by $$c$$ multiplies $$\det A$$ by $$c$$; hence $$\det(cA) = c^n \det A$$.
> 2. &#8203;$$\det A = 0$$ if some row is zero or if the rows are linearly dependent.
> 3. If $$A$$ is triangular (upper or lower), $$\det A$$ is the product of the diagonal entries.
> 4. &#8203;$$\det A \ne 0$$ if and only if $$A$$ is invertible.
> 5. (**Product rule**) $$\det(AB) = \det A \cdot \det B$$.
> 6. &#8203;$$\det A^T = \det A$$; consequently every statement about rows holds for columns.
> 7. If $$A$$ is invertible, $$\det(A^{-1}) = 1 / \det A$$. Similar matrices have the same determinant: $$\det(P^{-1} A P) = \det A$$.
>
> *Proof.*
> (1) By multilinearity, adding $$c\, a_j$$ to row $$i$$ adds $$c \det(\dots a_j \dots a_j \dots) = 0$$ (two equal rows).
> (2) A dependent row is a combination of the others; subtract the combination (property 1) to get a zero row; a zero row gives $$0$$ by linearity.
> (3) For an upper triangular matrix only the identity permutation contributes a nonzero term in the Leibniz formula (any other permutation has some $$\sigma(i) < i$$, which picks a zero below the diagonal).
> (4) Reduce $$A$$ to echelon form $$U$$ by row operations: swaps and rescalings change the determinant only by nonzero factors and additions not at all, so $$\det A = 0$$ iff $$\det U = 0$$. $$U$$ is triangular, so $$\det U = $$ product of the pivots, which is nonzero iff there are $$n$$ pivots iff $$A$$ is invertible (Chapter 7, Theorem 4).
> (5) If $$B$$ is singular then so is $$AB$$, and both sides are $$0$$. If $$B$$ is invertible, write it as a product of elementary matrices $$E_1 \cdots E_k$$; for an elementary matrix $$\det (E C) = \det E \cdot \det C$$ is immediate from properties (D2), (D3) and 1; repeat $$k$$ times.
> (6) Transposing swaps the roles of $$i$$ and $$\sigma(i)$$ in the Leibniz formula; since $$\operatorname{sgn}(\sigma^{-1}) = \operatorname{sgn}(\sigma)$$ the sum is unchanged.
> (7) $$1 = \det I = \det(A A^{-1}) = \det A \det A^{-1}$$. And $$\det(P^{-1} A P) = \det P^{-1} \det A \det P = \det A$$. $$\blacksquare$$

Property 7 shows that $$\det T$$ is well defined for a linear map $$T : V \to V$$ as the determinant of its matrix in *any* basis.

---

## 3. Computing determinants

### By elimination

Reduce to upper triangular form by row operations, tracking swaps (each flips the sign) and rescalings; then multiply the diagonal. For $$A$$ with $$PA = LU$$ (Chapter 7): $$\det A = (-1)^{\#\text{swaps}} \prod_i u_{ii}$$ since $$L$$ has unit diagonal. This costs about $$n^3$$ operations.

> **Example 1.** $$A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 5 & 2 \\ 1 & 3 & 3 \end{pmatrix}$$ reduces (no swaps) to $$U = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$$ (Chapter 7, Example 3). So $$\det A = 1 \cdot 1 \cdot 2 = 2$$. Check by Sarrus: $$15 + 4 + 6 - 5 - 12 - 6 = 2$$. ✓

### By cofactor expansion

> **Definition.** The **minor** $$M_{ij}$$ is the determinant of the $$(n-1) \times (n-1)$$ matrix obtained from $$A$$ by deleting row $$i$$ and column $$j$$. The **cofactor** is $$C_{ij} = (-1)^{i + j} M_{ij}$$.
>
> **Theorem 3 (Laplace expansion).** For any fixed row $$i$$, $$\det A = \sum_{j=1}^n a_{ij} C_{ij}$$, and for any fixed column $$j$$, $$\det A = \sum_{i=1}^n a_{ij} C_{ij}$$. Expansion along a row with the cofactors of a *different* row gives zero: $$\sum_j a_{kj} C_{ij} = 0$$ for $$k \ne i$$.

The first statement groups the terms of the Leibniz formula by the entry taken from row $$i$$. The second is the determinant of a matrix with two equal rows (row $$i$$ replaced by row $$k$$). Choose the row or column with the most zeros.

> **Example 2.** Expand $$\det \begin{pmatrix} 2 & 0 & 1 \\ 3 & 1 & 4 \\ 5 & 0 & 2 \end{pmatrix}$$ along column 2, which has a single nonzero entry: $$= 1 \cdot (-1)^{2+2} \det \begin{pmatrix} 2 & 1 \\ 5 & 2 \end{pmatrix} = 1 \cdot (4 - 5) = -1$$.

---

## 4. Adjugate, inverse and Cramer's rule

> **Definition.** The **adjugate** (classical adjoint) of $$A$$ is $$\operatorname{adj}(A) = (C_{ij})^T$$, the transpose of the matrix of cofactors.
>
> **Theorem 4.** $$A \operatorname{adj}(A) = \operatorname{adj}(A) A = (\det A) I$$. Hence if $$\det A \ne 0$$,
>
> $$
> A^{-1} = \frac{1}{\det A} \operatorname{adj}(A).
> $$
>
> *Proof.* The $$(i, k)$$ entry of $$A \operatorname{adj}(A)$$ is $$\sum_j a_{ij} C_{kj}$$, which equals $$\det A$$ when $$k = i$$ and $$0$$ when $$k \ne i$$ (Theorem 3). $$\blacksquare$$

> **Theorem 5 (Cramer's rule).** If $$\det A \ne 0$$ the unique solution of $$A x = b$$ is $$x_j = \dfrac{\det A_j}{\det A}$$, where $$A_j$$ is $$A$$ with column $$j$$ replaced by $$b$$.
>
> *Proof.* $$x = A^{-1} b = \frac{1}{\det A} \operatorname{adj}(A) b$$, so $$x_j = \frac{1}{\det A} \sum_i C_{ij} b_i$$, and the sum is the cofactor expansion of $$\det A_j$$ along column $$j$$. $$\blacksquare$$

Cramer's rule is not a good way to compute solutions numerically (it needs $$n + 1$$ determinants), but it is the standard tool for **comparative statics**: it expresses the response of each endogenous variable to a parameter in closed form.

> **Example 3 (comparative statics with Cramer's rule).** A linear macro model has two endogenous variables, income $$Y$$ and the interest rate $$r$$, and one policy parameter $$G$$ (government spending):
>
> $$
> \begin{aligned} (1 - c) Y + b\, r &= A + G && \text{(goods market: } c \text{ = marginal propensity to consume, } b > 0\text{)} \\ k\, Y - h\, r &= M && \text{(money market: } k, h > 0\text{)} \end{aligned}
> $$
>
> The matrix of coefficients is $$\begin{pmatrix} 1 - c & b \\ k & -h \end{pmatrix}$$ with determinant $$\Delta = -(1-c) h - b k < 0$$ when $$0 < c < 1$$. Differentiating with respect to $$G$$ gives a system with right-hand side $$(1, 0)^T$$. By Cramer's rule
>
> $$
> \frac{\partial Y}{\partial G} = \frac{\det \begin{pmatrix} 1 & b \\ 0 & -h \end{pmatrix}}{\Delta} = \frac{-h}{-(1-c)h - bk} = \frac{h}{(1-c)h + bk} > 0,
> $$
>
> $$
> \frac{\partial r}{\partial G} = \frac{\det \begin{pmatrix} 1 - c & 1 \\ k & 0 \end{pmatrix}}{\Delta} = \frac{-k}{-(1-c)h - bk} = \frac{k}{(1-c)h + bk} > 0.
> $$
>
> Higher government spending raises output and the interest rate, and the multiplier $$\partial Y / \partial G$$ is smaller than the simple Keynesian $$1/(1-c)$$ because $$bk > 0$$ (crowding out).

---

## 5. Determinants as volume

> **Theorem 6.** Let $$A$$ be $$n \times n$$ with columns $$a_1, \dots, a_n$$. The parallelepiped $$\{t_1 a_1 + \dots + t_n a_n : 0 \le t_i \le 1\}$$ has volume $$\lvert \det A \rvert$$. More generally the linear map $$x \mapsto Ax$$ multiplies the volume of every region by $$\lvert \det A \rvert$$, and it preserves orientation iff $$\det A > 0$$.

*Why.* The volume function of $$n$$ vectors is multilinear (up to sign), alternating (it vanishes when two vectors coincide, as the figure is flat) and equals $$1$$ on the standard basis. By Theorem 1 those properties determine it up to the sign, which is the determinant. In dimension $$2$$ the area of the parallelogram spanned by $$(a, c)$$ and $$(b, d)$$ is $$\lvert ad - bc \rvert$$.

> **Change of variables.** In multivariable integration and in the change of variables for a probability density, a smooth map $$\phi$$ scales volume locally by $$\lvert \det D\phi \rvert$$, the absolute value of the Jacobian determinant (Chapter 12): $$\int_{\phi(S)} f(y)\, dy = \int_S f(\phi(x)) \lvert \det D\phi(x) \rvert\, dx$$. For a random vector with density $$f_X$$ and $$Y = AX$$, the density is $$f_Y(y) = f_X(A^{-1} y) / \lvert \det A \rvert$$.

---

## 6. Principal minors and the determinant tests of definiteness

For a square matrix $$A$$, a **principal minor** of order $$k$$ is the determinant of the $$k \times k$$ submatrix obtained by keeping the same set of $$k$$ rows and columns. The **leading** principal minors are $$D_1 = a_{11}$$, $$D_2 = \det \begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix}$$, and so on up to $$D_n = \det A$$. In Chapter 11 we prove **Sylvester's criterion**: a symmetric matrix is positive definite iff all leading principal minors are positive; it is negative definite iff $$D_1 < 0, D_2 > 0, D_3 < 0, \dots$$ (signs alternate). This is how the second-order conditions in optimisation are checked.

---

## 7. The characteristic polynomial

For $$A$$ square, $$\det(A - \lambda I)$$ is a polynomial in $$\lambda$$ of degree $$n$$ called the **characteristic polynomial**; its roots are the eigenvalues (Chapter 10). For $$2 \times 2$$ matrices, $$\det(A - \lambda I) = \lambda^2 - (\operatorname{tr} A) \lambda + \det A$$, and in general the coefficient of $$\lambda^{n-1}$$ is $$(-1)^{n-1} \operatorname{tr} A$$ and the constant term is $$\det A$$. We use these facts to show that $$\operatorname{tr} A$$ is the sum and $$\det A$$ the product of the eigenvalues.

---

## Exercises

1. Compute by elimination and by cofactor expansion: $$\det \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 10 \end{pmatrix}$$. What is the determinant of $$\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}$$ and why?
2. Prove that $$\det(AB) = \det(BA)$$ for square $$A, B$$. If $$A$$ is $$n \times n$$ and skew-symmetric ($$A^T = -A$$) with $$n$$ odd, prove $$\det A = 0$$.
3. Evaluate the Vandermonde determinant $$\det \begin{pmatrix} 1 & x_1 & x_1^2 \\ 1 & x_2 & x_2^2 \\ 1 & x_3 & x_3^2 \end{pmatrix}$$ and show it equals $$(x_2 - x_1)(x_3 - x_1)(x_3 - x_2)$$. Deduce that a polynomial of degree $$\le 2$$ is determined by its values at three distinct points.
4. Find $$A^{-1}$$ for $$A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{pmatrix}$$ using the adjugate. Solve $$A x = (1, 2, 3)^T$$ by Cramer's rule.
5. Let $$A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$$. Show that the map $$x \mapsto Ax$$ maps the unit square to a line segment and relate this to $$\det A = 0$$.
6. Show that if $$A$$ is $$n \times n$$ with integer entries and $$\det A = \pm 1$$ then $$A^{-1}$$ also has integer entries.
7. **Economics.** In the IS–LM model of Example 3, find $$\partial Y / \partial M$$ and $$\partial r / \partial M$$ by Cramer's rule (the right-hand side is now $$(0, 1)^T$$). Interpret the signs.
8. **Economics (Jacobian).** If $$(u, v) = (x y, x / y)$$ for $$x, y > 0$$, compute the Jacobian determinant $$\partial(u,v)/\partial(x,y)$$ and use it to show that $$(x, y) \mapsto (u, v)$$ is locally invertible everywhere on $$x, y > 0$$.

*Hints.* (1) The first has $$\det = -3$$; the second is singular because row 3 $$=$$ 2(row 2) $$-$$ row 1. (2) $$\det(AB) = \det A \det B$$. For the skew case $$\det A = \det A^T = \det(-A) = (-1)^n \det A$$. (4) $$\det A = 8$$. (6) Use $$A^{-1} = \operatorname{adj}(A) / \det A$$. (7) With right-hand side $$(0,1)^T$$: $$\partial Y / \partial M = -b / \Delta = b / ((1-c)h + bk) > 0$$ and $$\partial r / \partial M = (1-c)/\Delta = -(1-c) / ((1-c)h + bk) < 0$$: more money lowers the interest rate and raises output. (8) The Jacobian determinant is $$-2x / y$$, which is nonzero for $$x, y > 0$$.
