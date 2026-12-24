---
layout: single
title: "Chapter 11. Symmetric Matrices, Quadratic Forms and the Singular Value Decomposition"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "III. Linear algebra"
toc: true
order: 13
---

Symmetric matrices are the best-behaved square matrices, and they are the ones that arise most often: Hessians of objective functions, covariance matrices, the matrix $$X^T X$$ in regression. The spectral theorem says that a real symmetric matrix can always be diagonalised by an orthogonal change of basis. This gives a complete classification of quadratic forms, the test for positive definiteness used in second-order conditions, and, extended to rectangular matrices, the singular value decomposition, the most useful matrix factorisation in applied work.

**Books.** Axler, *Linear Algebra Done Right*, Chapter 7; Strang, *Linear Algebra and Its Applications*, Chapters 6–7; Horn and Johnson, *Matrix Analysis*, Chapters 4 and 7; Trefethen and Bau, *Numerical Linear Algebra*, Lectures 4–5; Golub and Van Loan, *Matrix Computations*, Chapters 2 and 8; Magnus and Neudecker, *Matrix Differential Calculus*; Simon and Blume, *Mathematics for Economists*, Chapters 16 and 30; Sundaram, *A First Course in Optimization Theory*, Chapter 1.

*Prerequisites: Chapters 8, 9 and 10 (Schur form, orthogonal matrices).*

---

## 1. The spectral theorem

> **Theorem 1 (eigenvalues of a symmetric matrix are real).** If $$A$$ is a real symmetric $$n \times n$$ matrix, all its eigenvalues are real.
>
> *Proof.* Let $$A v = \lambda v$$ with $$v \in \mathbb{C}^n$$ nonzero, and write $$v^* = \bar v^T$$. Then $$v^* A v = \lambda v^* v = \lambda \lVert v \rVert^2$$. The number $$v^* A v$$ is its own complex conjugate: $$\overline{v^* A v} = v^T A \bar v = (v^T A \bar v)^T = \bar v^T A^T v = v^* A v$$ (using $$A$$ real and symmetric). So $$v^* A v$$ is real and $$\lambda = v^* A v / \lVert v \rVert^2$$ is real. $$\blacksquare$$

> **Theorem 2 (orthogonality of eigenvectors).** Eigenvectors of a real symmetric matrix belonging to different eigenvalues are orthogonal.
>
> *Proof.* If $$A u = \lambda u$$ and $$A v = \mu v$$ with $$\lambda \ne \mu$$, then $$\lambda u^T v = (A u)^T v = u^T A v = \mu u^T v$$, so $$(\lambda - \mu) u^T v = 0$$ and $$u^T v = 0$$. $$\blacksquare$$

> **Theorem 3 (spectral theorem).** Let $$A$$ be a real symmetric $$n \times n$$ matrix. Then there is an orthogonal matrix $$Q$$ ($$Q^T Q = I$$) and a real diagonal matrix $$\Lambda = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$$ with
>
> $$
> A = Q \Lambda Q^T = \sum_{i=1}^n \lambda_i\, q_i q_i^T,
> $$
>
> where $$q_1, \dots, q_n$$, the columns of $$Q$$, form an orthonormal basis of eigenvectors of $$A$$. Conversely every matrix of this form is symmetric.
>
> *Proof.* By induction on $$n$$; $$n = 1$$ is trivial. By Theorem 1, $$A$$ has a real eigenvalue $$\lambda_1$$ with a unit eigenvector $$q_1 \in \mathbb{R}^n$$. Extend to an orthonormal basis $$q_1, \dots, q_n$$ and let $$Q_1$$ have these columns. Then $$Q_1^T A Q_1$$ is symmetric and its first column is $$Q_1^T A q_1 = \lambda_1 Q_1^T q_1 = \lambda_1 e_1$$. By symmetry its first row is $$\lambda_1 e_1^T$$ too, so
>
> $$
> Q_1^T A Q_1 = \begin{pmatrix} \lambda_1 & 0 \\ 0 & A' \end{pmatrix}
> $$
>
> with $$A'$$ symmetric of size $$n - 1$$. By induction $$A' = Q' \Lambda' Q'^T$$. Then $$Q = Q_1 \operatorname{diag}(1, Q')$$ and $$\Lambda = \operatorname{diag}(\lambda_1, \Lambda')$$ work. $$\blacksquare$$

(Alternatively: the Schur form $$U^* A U = T$$ of Theorem 7, Chapter 10, is triangular, and since $$A$$ is Hermitian $$T$$ is also Hermitian, hence diagonal.)

Consequences. Every symmetric matrix is diagonalisable, with real eigenvalues, **even with repeated eigenvalues**: algebraic and geometric multiplicities always agree. The eigenspaces are mutually orthogonal and $$\mathbb{R}^n$$ is their orthogonal direct sum. The decomposition $$A = \sum \lambda_i q_i q_i^T$$ writes $$A$$ as a weighted sum of orthogonal projections onto the eigenlines: $$A x = \sum \lambda_i \langle q_i, x \rangle q_i$$. Functions of $$A$$ are computed on the eigenvalues: $$A^k = Q \Lambda^k Q^T$$, $$A^{-1} = Q \Lambda^{-1} Q^T$$, $$A^{1/2} = Q \Lambda^{1/2} Q^T$$ (when $$\lambda_i \ge 0$$), $$\det A = \prod \lambda_i$$, $$\operatorname{tr} A = \sum \lambda_i$$.

> **Example 1.** $$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$$ has eigenvalues $$3$$ and $$1$$ with unit eigenvectors $$q_1 = (1, 1)^T / \sqrt 2$$, $$q_2 = (1, -1)^T / \sqrt 2$$ (orthogonal automatically). So
>
> $$
> A = 3 \cdot \tfrac12 \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} + 1 \cdot \tfrac12 \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}.
> $$
>
> The two terms are the projections onto the diagonal $$x_1 = x_2$$ and onto the anti-diagonal, weighted by $$3$$ and $$1$$.

> **Rayleigh quotient.** For symmetric $$A$$ with eigenvalues $$\lambda_1 \ge \dots \ge \lambda_n$$, write $$x = Q y$$ (so $$y_i = \langle q_i, x \rangle$$ and $$\lVert y \rVert = \lVert x \rVert$$). Then
>
> $$
> \frac{x^T A x}{x^T x} = \frac{\sum_i \lambda_i y_i^2}{\sum_i y_i^2} \in [\lambda_n, \lambda_1],
> $$
>
> so $$\lambda_1 = \max_{x \ne 0} x^T A x / x^T x$$ and $$\lambda_n = \min_{x \ne 0} x^T A x / x^T x$$, attained at the corresponding eigenvectors. (The Courant–Fischer theorem gives the other eigenvalues as max–min problems.) This is the basis of principal components analysis (Section 5).

---

## 2. Quadratic forms and definiteness

A **quadratic form** on $$\mathbb{R}^n$$ is $$q(x) = x^T A x = \sum_{i,j} a_{ij} x_i x_j$$. Only the symmetric part of $$A$$ matters, since $$x^T A x = x^T \frac{A + A^T}{2} x$$, so we always take $$A$$ symmetric. For $$n = 2$$: $$q(x, y) = a x^2 + 2 b x y + c y^2$$ with $$A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$$.

> **Definition 1.** A symmetric matrix $$A$$ (or its quadratic form) is
> * **positive definite** (PD) if $$x^T A x > 0$$ for all $$x \ne 0$$;
> * **positive semidefinite** (PSD) if $$x^T A x \ge 0$$ for all $$x$$;
> * **negative definite** (ND) / **negative semidefinite** (NSD) if $$-A$$ is PD / PSD;
> * **indefinite** if $$x^T A x$$ takes both positive and negative values.

> **Theorem 4 (eigenvalue test).** A symmetric matrix is PD iff all eigenvalues are positive; PSD iff all are $$\ge 0$$; ND iff all are negative; NSD iff all are $$\le 0$$; indefinite iff it has eigenvalues of both signs.
>
> *Proof.* With $$A = Q \Lambda Q^T$$ and $$y = Q^T x$$: $$x^T A x = \sum_i \lambda_i y_i^2$$, and $$x \ne 0 \iff y \ne 0$$. If all $$\lambda_i > 0$$, the sum is positive for $$y \ne 0$$. If some $$\lambda_k \le 0$$, take $$x = q_k$$ to get $$x^T A x = \lambda_k \le 0$$. The other cases are the same. $$\blacksquare$$

The change of variables $$y = Q^T x$$ is a rotation of coordinates to the principal axes; in these coordinates the quadratic form is a sum of squares $$\sum \lambda_i y_i^2$$. The level set $$\{x : x^T A x = 1\}$$ is an ellipse (in two dimensions) when $$A$$ is PD, with semi-axes $$1 / \sqrt{\lambda_i}$$ along the eigenvectors, and a hyperbola when $$A$$ is indefinite.

> **Theorem 5 (Sylvester's criterion).** Let $$A$$ be symmetric with leading principal minors $$D_k = \det A_{[1..k]}$$ (determinant of the upper-left $$k \times k$$ block).
>
> (a) $$A$$ is PD iff $$D_k > 0$$ for all $$k = 1, \dots, n$$.
>
> (b) $$A$$ is ND iff $$(-1)^k D_k > 0$$ for all $$k$$, i.e. $$D_1 < 0, D_2 > 0, D_3 < 0, \dots$$
>
> (c) $$A$$ is PSD iff **all** principal minors (not only the leading ones) are $$\ge 0$$; NSD iff all principal minors of order $$k$$ have sign $$(-1)^k$$ or are zero.
>
> *Proof of (a).* ($$\Rightarrow$$) If $$A$$ is PD then so is each leading block $$A_{[1..k]}$$ (restrict $$x$$ to vectors with the last $$n - k$$ entries zero). Its eigenvalues are positive, so its determinant (their product) is positive. ($$\Leftarrow$$) Suppose all $$D_k > 0$$. Gaussian elimination without row exchanges then has pivots $$d_k = D_k / D_{k-1} > 0$$ (with $$D_0 = 1$$), because the $$k$$-th pivot is the ratio of consecutive leading minors (Chapter 7). By symmetry the LU factorisation is $$A = L D L^T$$ with $$L$$ unit lower triangular and $$D = \operatorname{diag}(d_1, \dots, d_n)$$. Then $$x^T A x = (L^T x)^T D (L^T x) = \sum d_k z_k^2 > 0$$ for $$z = L^T x \ne 0$$, i.e. for $$x \ne 0$$. Part (b) is (a) applied to $$-A$$. $$\blacksquare$$

*Warning.* For semidefiniteness the leading minors are not enough. $$A = \begin{pmatrix} 0 & 0 \\ 0 & -1 \end{pmatrix}$$ has $$D_1 = 0$$, $$D_2 = 0$$, both $$\ge 0$$, but $$A$$ is NSD, not PSD: the principal minor from the second diagonal entry is $$-1 < 0$$.

> **Example 2.** (a) $$A = \begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}$$: $$D_1 = 2$$, $$D_2 = 3$$, $$D_3 = 4$$. All positive, so $$A$$ is positive definite. (Eigenvalues $$2 - \sqrt 2, 2, 2 + \sqrt 2$$.)
>
> (b) $$B = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$$: $$D_1 = 1 > 0$$, $$D_2 = -3 < 0$$. Eigenvalues $$3, -1$$: indefinite.
>
> (c) The quadratic form $$q(x, y) = x^2 + 4xy + 5y^2$$ has matrix $$\begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix}$$ with $$D_1 = 1$$, $$D_2 = 1$$: positive definite. Indeed $$q = (x + 2y)^2 + y^2$$ (completing the square is the same as elimination).

> **Facts used constantly.**
> * For any real matrix $$B$$, $$B^T B$$ is PSD ($$x^T B^T B x = \lVert Bx \rVert^2 \ge 0$$), and PD iff $$B$$ has independent columns. So $$X^T X$$ (Chapter 9) is PD when $$X$$ has full column rank, and covariance matrices are PSD.
> * The sum of PSD matrices is PSD; $$A$$ PD implies $$A^{-1}$$ PD; if $$A$$ is PD and $$C$$ invertible then $$C^T A C$$ is PD.
> * A PD matrix has a **Cholesky factorisation** $$A = L L^T$$ with $$L$$ lower triangular with positive diagonal (from $$A = L_0 D L_0^T$$, take $$L = L_0 D^{1/2}$$).

> **Cholesky algorithm.** $$l_{jj} = \sqrt{a_{jj} - \sum_{k<j} l_{jk}^2}$$ and, for $$i > j$$, $$l_{ij} = \left(a_{ij} - \sum_{k<j} l_{ik} l_{jk}\right) / l_{jj}$$. For $$A = \begin{pmatrix} 4 & 2 \\ 2 & 3 \end{pmatrix}$$: $$l_{11} = 2$$, $$l_{21} = 2/2 = 1$$, $$l_{22} = \sqrt{3 - 1} = \sqrt 2$$, so $$L = \begin{pmatrix} 2 & 0 \\ 1 & \sqrt 2 \end{pmatrix}$$ and $$L L^T = \begin{pmatrix} 4 & 2 \\ 2 & 3 \end{pmatrix}$$. ✓ To simulate $$x \sim N(\mu, \Sigma)$$ with $$\Sigma = L L^T$$: draw $$z \sim N(0, I)$$ and set $$x = \mu + L z$$, since $$\operatorname{Var}(Lz) = L L^T = \Sigma$$.

### Second-order conditions

For a twice continuously differentiable $$f : \mathbb{R}^n \to \mathbb{R}$$ with $$\nabla f(x^*) = 0$$, Taylor's theorem (Chapter 12) gives $$f(x^* + h) = f(x^*) + \tfrac12 h^T H(x^*) h + o(\lVert h \rVert^2)$$, where $$H$$ is the Hessian. Thus $$x^*$$ is a strict local minimum if $$H(x^*)$$ is PD, a strict local maximum if ND, a saddle point if indefinite, and the test is inconclusive if $$H$$ is only semidefinite (for example $$f = x^4$$ has $$H = 0$$ at its minimum while $$f = x^3$$ has $$H = 0$$ at an inflection point). Globally, $$f$$ is convex iff its Hessian is PSD everywhere (Chapter 13).

> **Constrained second-order conditions.** In an optimisation problem with constraint $$g(x) = 0$$, the Hessian of the Lagrangian needs to be definite only on the **tangent space** $$\{h : \nabla g(x^*)^T h = 0\}$$, not on all of $$\mathbb{R}^n$$. For two variables and one constraint, with $$\mathcal L = f - \lambda g$$, the test uses the **bordered Hessian**
>
> $$
> \bar H = \begin{pmatrix} 0 & g_x & g_y \\ g_x & \mathcal L_{xx} & \mathcal L_{xy} \\ g_y & \mathcal L_{xy} & \mathcal L_{yy} \end{pmatrix}.
> $$
>
> A critical point is a strict local **maximum** if $$\det \bar H > 0$$ and a strict local **minimum** if $$\det \bar H < 0$$. (In general, with $$m$$ constraints, one checks the signs of the last $$n - m$$ leading principal minors of the bordered Hessian; see Chapter 14.) For utility maximisation with a linear budget, $$\det \bar H > 0$$ is the familiar condition that indifference curves are strictly convex to the origin.

---

## 3. The singular value decomposition

The spectral theorem applies to symmetric (square) matrices. For an arbitrary $$m \times n$$ matrix $$A$$ we use the symmetric matrices $$A^T A$$ ($$n \times n$$) and $$A A^T$$ ($$m \times m$$), both PSD with the same nonzero eigenvalues.

> **Theorem 6 (SVD).** Let $$A$$ be a real $$m \times n$$ matrix of rank $$r$$. Then there are orthogonal matrices $$U$$ ($$m \times m$$) and $$V$$ ($$n \times n$$) and numbers $$\sigma_1 \ge \dots \ge \sigma_r > 0$$ such that
>
> $$
> A = U \Sigma V^T = \sum_{i=1}^r \sigma_i\, u_i v_i^T,
> $$
>
> where $$\Sigma$$ is $$m \times n$$ with $$\sigma_1, \dots, \sigma_r$$ on its diagonal and zeros elsewhere. The $$\sigma_i$$ are the **singular values**, $$u_i$$ the **left** and $$v_i$$ the **right singular vectors**. The singular values are unique, and $$\sigma_i^2$$ are the nonzero eigenvalues of $$A^T A$$ (and of $$A A^T$$).
>
> *Proof.* $$A^T A$$ is symmetric PSD of rank $$r$$ (Chapter 9: $$N(A^T A) = N(A)$$). By the spectral theorem, $$A^T A = V \operatorname{diag}(\sigma_1^2, \dots, \sigma_r^2, 0, \dots, 0) V^T$$ with $$V$$ orthogonal and $$\sigma_i > 0$$. Let $$v_i$$ be the columns of $$V$$. For $$i \le r$$ put $$u_i = A v_i / \sigma_i$$. These are orthonormal: $$u_i^T u_j = v_i^T A^T A v_j / (\sigma_i \sigma_j) = \sigma_j^2 v_i^T v_j / (\sigma_i \sigma_j) = \delta_{ij}$$. Extend $$u_1, \dots, u_r$$ to an orthonormal basis of $$\mathbb{R}^m$$. For $$i \le r$$, $$A v_i = \sigma_i u_i$$; for $$i > r$$, $$\lVert A v_i \rVert^2 = v_i^T A^T A v_i = 0$$, so $$A v_i = 0$$. Hence $$A V = U \Sigma$$, which is $$A = U \Sigma V^T$$. $$\blacksquare$$

*Geometry.* A matrix maps the unit sphere to an ellipsoid. The right singular vectors $$v_i$$ are the orthogonal directions in the domain that are mapped to the principal axes $$\sigma_i u_i$$ of the ellipsoid: **every linear map is a rotation ($$V^T$$), then a stretch along the axes ($$\Sigma$$), then another rotation ($$U$$)**. The singular vectors give orthonormal bases of the four fundamental subspaces (Chapter 7): $$v_1, \dots, v_r$$ span the row space, $$v_{r+1}, \dots, v_n$$ the null space, $$u_1, \dots, u_r$$ the column space and $$u_{r+1}, \dots, u_m$$ the left null space.

> **Example 3.** $$A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$$. Then $$A^T A = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$$ with trace $$3$$ and determinant $$1$$, so its eigenvalues are $$\sigma_{1,2}^2 = \dfrac{3 \pm \sqrt 5}{2}$$. So $$\sigma_1 = \dfrac{1 + \sqrt 5}{2} \approx 1.618$$ and $$\sigma_2 = \dfrac{\sqrt 5 - 1}{2} \approx 0.618$$ (since $$\sigma_1^2 = (3 + \sqrt 5)/2$$). Check: $$\sigma_1 \sigma_2 = 1 = \lvert \det A \rvert$$. The unit circle is mapped by this shear to an ellipse with semi-axes $$1.618$$ and $$0.618$$.

> **Properties.**
> * $$\operatorname{rank} A$$ is the number of nonzero singular values.
> * The **spectral (operator) norm** is $$\lVert A \rVert_2 = \max_{\lVert x \rVert = 1} \lVert A x \rVert = \sigma_1$$; the **Frobenius norm** is $$\lVert A \rVert_F = \sqrt{\sum a_{ij}^2} = \sqrt{\sum \sigma_i^2}$$.
> * For square invertible $$A$$, $$\lvert \det A \rvert = \prod \sigma_i$$ and the **condition number** is $$\kappa(A) = \sigma_1 / \sigma_n$$. It measures the sensitivity of the solution of $$A x = b$$: a relative error $$\varepsilon$$ in $$b$$ can produce a relative error as large as $$\kappa(A) \varepsilon$$ in $$x$$. Also $$\kappa(A^T A) = \kappa(A)^2$$, the reason for avoiding the normal equations (Chapter 9).
> * For symmetric $$A$$, the singular values are $$\lvert \lambda_i \rvert$$; for symmetric PSD $$A$$ the SVD is the spectral decomposition.

> **Theorem 7 (Eckart–Young).** Among all matrices of rank at most $$k$$, the closest to $$A$$ (in the spectral norm and in the Frobenius norm) is the truncated SVD $$A_k = \sum_{i=1}^k \sigma_i u_i v_i^T$$, and $$\lVert A - A_k \rVert_2 = \sigma_{k+1}$$, $$\lVert A - A_k \rVert_F^2 = \sum_{i > k} \sigma_i^2$$.

(Proof: Horn and Johnson, Theorem 7.4.9.1, or Trefethen and Bau, Lecture 5.) It says that the best low-rank approximation to a data matrix keeps the largest singular values; it justifies image compression, latent-factor models, and **principal components analysis**.

### The pseudoinverse and minimum-norm least squares

> **Definition 2.** The **Moore–Penrose pseudoinverse** of $$A = U \Sigma V^T$$ is $$A^+ = V \Sigma^+ U^T = \sum_{i=1}^r \sigma_i^{-1} v_i u_i^T$$, where $$\Sigma^+$$ inverts the nonzero singular values and transposes the shape.

> **Theorem 8.** For every $$A$$ and $$y$$, $$\hat\beta = A^+ y$$ is the solution of the least squares problem $$\min_\beta \lVert y - A \beta \rVert$$ with the smallest norm $$\lVert \beta \rVert$$ among all minimisers. If $$A$$ has full column rank, $$A^+ = (A^T A)^{-1} A^T$$; if $$A$$ is square and invertible, $$A^+ = A^{-1}$$. Also $$A A^+$$ is the orthogonal projection onto $$C(A)$$ and $$A^+ A$$ is the orthogonal projection onto $$C(A^T)$$.

*Proof sketch.* The minimisers are the solutions of $$A^T A \beta = A^T y$$, a set of the form $$\beta_0 + N(A)$$ (Chapter 7, Theorem 1). The smallest-norm element is the one orthogonal to $$N(A)$$, i.e. the one in the row space $$C(A^T) = \operatorname{span}(v_1, \dots, v_r)$$. In coordinates $$\beta = V c$$ and $$y = U d$$ the problem becomes $$\min \sum_{i \le r} (\sigma_i c_i - d_i)^2 + \sum_{i > r} d_i^2$$, solved by $$c_i = d_i / \sigma_i$$ for $$i \le r$$ and $$c_i = 0$$ for $$i > r$$ (the zero choice minimises $$\lVert c \rVert$$). $$\blacksquare$$

So when regressors are perfectly collinear ($$X^T X$$ singular) the pseudoinverse picks one particular solution, the one with the smallest sum of squared coefficients. Statistical software that "drops" collinear variables does something different but equivalent for fitted values.

> **Example 4 (ridge regression through the SVD).** With $$X = U \Sigma V^T$$, ridge regression minimises $$\lVert y - X \beta \rVert^2 + \lambda \lVert \beta \rVert^2$$ and gives $$\hat\beta_\lambda = (X^T X + \lambda I)^{-1} X^T y = \sum_i \dfrac{\sigma_i}{\sigma_i^2 + \lambda} (u_i^T y)\, v_i$$, whereas OLS has $$\sum_i \sigma_i^{-1} (u_i^T y) v_i$$. Ridge multiplies the component along $$v_i$$ by the **shrinkage factor** $$\sigma_i^2 / (\sigma_i^2 + \lambda) \in (0, 1)$$: directions with small singular values (the poorly determined, nearly collinear directions) are shrunk the most, which stabilises the estimate. For $$\lambda > 0$$ the matrix $$X^T X + \lambda I$$ is PD and always invertible.

---

## 4. Matrix calculus

For a scalar function of a vector, the gradient is the column vector $$\nabla f = (\partial f / \partial x_i)$$. The following rules are proved by writing out the sums.

| $$f(x)$$ | $$\nabla f$$ | Hessian |
|---|---|---|
| $$a^T x$$ | $$a$$ | $$0$$ |
| $$x^T A x$$ | $$(A + A^T) x$$ | $$A + A^T$$ |
| $$x^T A x$$, $$A$$ symmetric | $$2 A x$$ | $$2A$$ |
| $$\lVert y - X \beta \rVert^2$$ (in $$\beta$$) | $$-2 X^T (y - X \beta)$$ | $$2 X^T X$$ |
| $$\ln \det A$$ (in $$A$$, symmetric PD) | $$A^{-1}$$ | (not needed here) |

Proof of the second row: $$x^T A x = \sum_{i,j} a_{ij} x_i x_j$$, and $$\partial / \partial x_k$$ gives $$\sum_j a_{kj} x_j + \sum_i a_{ik} x_i = ((A + A^T) x)_k$$. The fourth row, set to zero, yields the normal equations. In the next chapter the gradient is generalised to the derivative of a vector-valued function (the Jacobian matrix).

---

## 5. Principal components

Let $$X$$ be an $$n \times p$$ data matrix whose columns have been centred (mean zero). The **sample covariance matrix** is $$S = X^T X / (n - 1)$$, symmetric PSD. By the spectral theorem $$S = V \Lambda V^T$$. The columns $$v_k$$ of $$V$$ are the **principal directions** and the eigenvalues $$\lambda_1 \ge \dots \ge \lambda_p \ge 0$$ are the variances along them: the variance of the linear combination $$X v$$ is $$v^T S v$$, and by the Rayleigh quotient result

$$
\max_{\lVert v \rVert = 1} \operatorname{Var}(X v) = \lambda_1,
$$

attained at $$v_1$$ (the first principal component); $$v_2$$ maximises the variance among directions orthogonal to $$v_1$$, and so on. The SVD of $$X$$ delivers all of this at once: $$X = U \Sigma V^T$$ gives $$S = V (\Sigma^2 / (n-1)) V^T$$, so $$\lambda_k = \sigma_k^2 / (n-1)$$, and the principal component scores are $$X V = U \Sigma$$. By Eckart–Young the rank-$$k$$ approximation $$X_k$$ keeps the fraction $$\sum_{i \le k} \lambda_i / \sum_i \lambda_i$$ of the total variance. In economics this is the factor-model idea (a few common factors explain many price or macro series), the first step of diffusion-index forecasting, and a tool for diagnosing multicollinearity (tiny $$\lambda_p$$ means nearly collinear regressors).

---

## Exercises

1. Diagonalise $$A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$$ orthogonally: find $$Q$$ and $$\Lambda$$ and write $$A = \sum \lambda_i q_i q_i^T$$.
2. Classify each form as PD, PSD, ND, NSD or indefinite (use leading minors and check with eigenvalues): (a) $$2x^2 + 6xy + 5y^2$$; (b) $$x^2 + 2xy + y^2$$; (c) $$-x^2 - 2y^2 - 3z^2 + 2xy$$; (d) $$x^2 - 4xy + y^2$$.
3. For which values of $$a$$ is $$\begin{pmatrix} 1 & a & 0 \\ a & 1 & a \\ 0 & a & 1 \end{pmatrix}$$ positive definite?
4. Prove: if $$A$$ is PD then (a) $$a_{ii} > 0$$ for every $$i$$; (b) $$a_{ij}^2 < a_{ii} a_{jj}$$ for $$i \ne j$$ (apply the $$2 \times 2$$ principal minor); (c) $$A^{-1}$$ is PD.
5. Prove that $$B^T B$$ is PSD and that it is PD iff $$B$$ has linearly independent columns. Deduce that a covariance matrix is PSD, and that it is singular iff some nontrivial linear combination of the variables has zero variance.
6. Find the Cholesky factor of $$\begin{pmatrix} 9 & 3 & 3 \\ 3 & 5 & 1 \\ 3 & 1 & 6 \end{pmatrix}$$.
7. Compute the SVD of $$A = \begin{pmatrix} 3 & 0 \\ 4 & 5 \end{pmatrix}$$: find $$A^T A$$, its eigenvalues, $$\sigma_1$$, $$\sigma_2$$, and check $$\sigma_1 \sigma_2 = \lvert \det A \rvert$$ and $$\sigma_1^2 + \sigma_2^2 = \lVert A \rVert_F^2$$.
8. Let $$A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \\ 0 & 0 \end{pmatrix}$$. Find $$A^+$$ and the minimum-norm solution to $$A \beta = (2, 0, 1)^T$$ in the least squares sense.
9. Show that the maximum of $$x^T A x$$ on the unit sphere $$\lVert x \rVert = 1$$ is the largest eigenvalue by using Lagrange's method: the first-order condition is $$A x = \lambda x$$.
10. **Economics.** A consumer maximises $$u(x, y) = x y$$ subject to $$p x + q y = m$$. Use the bordered Hessian of the Lagrangian to verify the second-order condition at the optimum $$(m / 2p, m / 2q)$$.
11. **Economics.** Show that the Hessian of the cost-minimisation Lagrangian for a Cobb–Douglas technology $$f(K, L) = K^{1/2} L^{1/2}$$ is not PSD on $$\mathbb{R}^2$$, yet the second-order condition on the constraint tangent holds.

*Hints.* (1) $$\lambda = 5, 0$$ with $$q_1 = (1, 2)/\sqrt 5$$, $$q_2 = (2, -1)/\sqrt 5$$. (2) (a) $$D_1 = 2$$, $$D_2 = 10 - 9 = 1$$: PD; (b) $$D_1 = 1$$, $$D_2 = 0$$, eigenvalues $$2, 0$$: PSD; (c) $$D_1 = -1$$, $$D_2 = 2 - 1 = 1$$, $$D_3 = -3 \cdot 1 = -3$$: ND; (d) $$D_2 = 1 - 4 < 0$$: indefinite. (3) $$D_1 = 1$$, $$D_2 = 1 - a^2$$, $$D_3 = 1 - 2a^2$$; PD iff $$\lvert a \rvert < 1/\sqrt 2$$. (6) $$L = \begin{pmatrix} 3 & 0 & 0 \\ 1 & 2 & 0 \\ 1 & 0 & \sqrt 5 \end{pmatrix}$$. (7) $$A^T A = \begin{pmatrix} 25 & 20 \\ 20 & 25 \end{pmatrix}$$ with eigenvalues $$45, 5$$, so $$\sigma_1 = 3 \sqrt 5$$, $$\sigma_2 = \sqrt 5$$, product $$15 = \lvert \det A \rvert$$; sum of squares $$50 = 9 + 16 + 25$$. (8) $$A$$ has rank one with $$\sigma_1 = 2$$, $$v_1 = (1,1)/\sqrt 2$$, $$u_1 = (1, 1, 0)/\sqrt 2$$, so $$A^+ = \frac14 \begin{pmatrix} 1 & 1 & 0 \\ 1 & 1 & 0 \end{pmatrix}$$ and $$\hat\beta = A^+ (2, 0, 1)^T = (1/2, 1/2)$$. (10) $$\mathcal L = xy - \lambda (px + qy - m)$$, $$g_x = p$$, $$g_y = q$$, $$\mathcal L_{xx} = \mathcal L_{yy} = 0$$, $$\mathcal L_{xy} = 1$$, so $$\det \bar H = 2 p q > 0$$: a maximum.
