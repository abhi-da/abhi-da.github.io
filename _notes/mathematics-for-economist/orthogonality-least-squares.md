---
layout: single
title: "Chapter 9. Inner Products, Orthogonality, Gram–Schmidt, QR and Least Squares"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "III. Linear algebra"
toc: true
order: 11
---

An inner product adds geometry to a vector space: lengths, angles and perpendicularity. With it, the question "what is the closest point of a subspace to a given vector?" has a clean answer, an orthogonal projection, and that answer is exactly what ordinary least squares computes. This chapter proves the projection theorem, builds orthonormal bases by the Gram–Schmidt process, turns the process into the QR factorisation, constructs QR in a numerically stable way with Householder reflections and Givens rotations, and derives least squares from all three viewpoints (calculus, geometry and QR).

**Books.** Axler, *Linear Algebra Done Right*, Chapter 6; Strang, *Linear Algebra and Its Applications*, Chapter 3; Trefethen and Bau, *Numerical Linear Algebra*, Lectures 1–11 (the standard source for Gram–Schmidt, Householder and Givens); Golub and Van Loan, *Matrix Computations*, Chapters 5; Horn and Johnson, *Matrix Analysis*, Chapters 0 and 2; Davidson and MacKinnon, *Econometric Theory and Methods*, Chapter 2 (geometry of OLS); Hansen, *Econometrics*, Chapter 3.

*Prerequisites: Chapters 6 and 7.*

---

## 1. Inner products and norms

> **Definition 1.** An **inner product** on a real vector space $$V$$ is a function $$\langle \cdot, \cdot \rangle : V \times V \to \mathbb{R}$$ that is (i) symmetric: $$\langle u, v \rangle = \langle v, u \rangle$$; (ii) linear in the first argument (hence in both); (iii) positive definite: $$\langle v, v \rangle \ge 0$$ with equality only for $$v = 0$$. The **norm** is $$\lVert v \rVert = \sqrt{\langle v, v \rangle}$$.

> **Examples.** (a) The dot product on $$\mathbb{R}^n$$: $$\langle x, y \rangle = x^T y = \sum x_i y_i$$. (b) The weighted product $$\langle x, y \rangle_W = x^T W y$$ for a symmetric positive definite matrix $$W$$ (the basis of generalised least squares). (c) On $$C[a, b]$$: $$\langle f, g \rangle = \int_a^b f(t) g(t)\, dt$$. (d) On random variables with finite variance: $$\langle X, Y \rangle = E[XY]$$, so that $$\lVert X \rVert^2 = E[X^2]$$ and, for mean-zero variables, orthogonal means uncorrelated.

> **Theorem 1 (Cauchy–Schwarz).** $$\lvert \langle u, v \rangle \rvert \le \lVert u \rVert \, \lVert v \rVert$$, with equality iff $$u$$ and $$v$$ are linearly dependent.
>
> *Proof.* If $$v = 0$$ both sides are $$0$$. Otherwise, for every real $$t$$, $$0 \le \lVert u - t v \rVert^2 = \lVert u \rVert^2 - 2 t \langle u, v \rangle + t^2 \lVert v \rVert^2$$. Put $$t = \langle u, v \rangle / \lVert v \rVert^2$$ to get $$0 \le \lVert u \rVert^2 - \langle u, v \rangle^2 / \lVert v \rVert^2$$. Equality means $$u = t v$$. $$\blacksquare$$

> **Corollary 2 (triangle inequality).** $$\lVert u + v \rVert \le \lVert u \rVert + \lVert v \rVert$$. (Expand $$\lVert u + v \rVert^2 = \lVert u \rVert^2 + 2 \langle u, v \rangle + \lVert v \rVert^2$$ and use Cauchy–Schwarz.) So $$d(u, v) = \lVert u - v \rVert$$ is a metric (Chapter 3).

The **angle** between nonzero $$u, v$$ is $$\theta \in [0, \pi]$$ with $$\cos \theta = \langle u, v \rangle / (\lVert u \rVert \lVert v \rVert)$$; Cauchy–Schwarz guarantees that the right-hand side lies in $$[-1, 1]$$. For random variables this gives the correlation coefficient $$\rho = \operatorname{Cov}(X, Y) / (\sigma_X \sigma_Y)$$ and the fact that $$\lvert \rho \rvert \le 1$$ is Cauchy–Schwarz.

Vectors $$u, v$$ are **orthogonal**, written $$u \perp v$$, if $$\langle u, v \rangle = 0$$. For orthogonal vectors we have the **Pythagorean theorem** $$\lVert u + v \rVert^2 = \lVert u \rVert^2 + \lVert v \rVert^2$$.

---

## 2. Orthogonal sets and orthonormal bases

A list $$q_1, \dots, q_k$$ is **orthonormal** if $$\langle q_i, q_j \rangle = 1$$ when $$i = j$$ and $$0$$ otherwise.

> **Theorem 3.** (a) An orthonormal list is linearly independent. (b) If $$q_1, \dots, q_n$$ is an orthonormal basis of $$V$$ then every $$v$$ satisfies $$v = \sum_{i=1}^n \langle v, q_i \rangle q_i$$ and $$\lVert v \rVert^2 = \sum_i \langle v, q_i \rangle^2$$ (Parseval).
>
> *Proof.* (a) If $$\sum a_i q_i = 0$$, take the inner product with $$q_j$$ to get $$a_j = 0$$. (b) Write $$v = \sum a_i q_i$$ and take the inner product with $$q_j$$ to get $$a_j = \langle v, q_j \rangle$$; then expand $$\lVert v \rVert^2 = \langle v, v \rangle$$. $$\blacksquare$$

So with an orthonormal basis the coordinates are just inner products: no linear system has to be solved. A matrix $$Q$$ with orthonormal columns satisfies $$Q^T Q = I$$. If $$Q$$ is square it is an **orthogonal matrix**: $$Q^{-1} = Q^T$$, $$\lVert Q x \rVert = \lVert x \rVert$$, $$\det Q = \pm 1$$, and products and inverses of orthogonal matrices are orthogonal. Orthogonal maps are exactly the rotations and reflections.

> **Orthogonal complement.** For a subspace $$U \subseteq V$$ let $$U^\perp = \{ v : \langle v, u \rangle = 0 \text{ for all } u \in U \}$$. It is a subspace with $$U \cap U^\perp = \{0\}$$, $$\dim U + \dim U^\perp = \dim V$$ and $$(U^\perp)^\perp = U$$ in finite dimensions. For a matrix, $$N(A) = C(A^T)^\perp$$ and $$N(A^T) = C(A)^\perp$$ (Chapter 7, Theorem 3).

---

## 3. Orthogonal projection

Given $$v \in V$$ and a subspace $$U$$, we want the point of $$U$$ closest to $$v$$.

> **Theorem 4 (projection theorem).** Let $$U$$ be a finite-dimensional subspace of an inner product space $$V$$. Every $$v \in V$$ can be written uniquely as $$v = p + r$$ with $$p \in U$$ and $$r \in U^\perp$$, so $$V = U \oplus U^\perp$$. The vector $$p = P_U v$$ is the unique closest point of $$U$$ to $$v$$:
>
> $$
> \lVert v - p \rVert \le \lVert v - u \rVert \quad \text{for all } u \in U, \text{ with equality iff } u = p.
> $$
>
> *Proof.* Take an orthonormal basis $$q_1, \dots, q_k$$ of $$U$$ (it exists by Gram–Schmidt, Section 4) and put $$p = \sum_i \langle v, q_i \rangle q_i$$. Then $$\langle v - p, q_j \rangle = \langle v, q_j \rangle - \langle v, q_j \rangle = 0$$ for every $$j$$, so $$r = v - p \in U^\perp$$. Uniqueness: if $$p + r = p' + r'$$ then $$p - p' = r' - r \in U \cap U^\perp = \{0\}$$. For minimality, for any $$u \in U$$ the vector $$p - u$$ is in $$U$$, hence orthogonal to $$r$$, and by Pythagoras $$\lVert v - u \rVert^2 = \lVert r \rVert^2 + \lVert p - u \rVert^2 \ge \lVert r \rVert^2$$ with equality iff $$u = p$$. $$\blacksquare$$

> **Projection onto a line.** For a nonzero vector $$a$$, $$P v = \dfrac{\langle v, a \rangle}{\langle a, a \rangle} a$$. In matrix form $$P = \dfrac{a a^T}{a^T a}$$.
>
> **Projection onto the column space of $$A$$.** Let $$A$$ be $$m \times n$$ with linearly independent columns. We look for $$p = A \hat\beta$$ with $$v - A \hat\beta \perp C(A)$$, i.e. $$A^T (v - A \hat\beta) = 0$$. This gives the **normal equations** $$A^T A \hat\beta = A^T v$$. The matrix $$A^T A$$ is invertible (Chapter 7, Exercise 5), so
>
> $$
> \hat\beta = (A^T A)^{-1} A^T v, \qquad P_{C(A)} = A (A^T A)^{-1} A^T.
> $$

> **Theorem 5 (properties of projection matrices).** Let $$P = A (A^T A)^{-1} A^T$$. Then (a) $$P^2 = P$$ (idempotent); (b) $$P^T = P$$ (symmetric); (c) $$P A = A$$ and $$P v = v$$ iff $$v \in C(A)$$; (d) $$\operatorname{tr} P = \operatorname{rank} P = n$$; (e) $$M = I - P$$ is also a symmetric idempotent matrix, the projection onto $$C(A)^\perp = N(A^T)$$, with $$MP = 0$$. Conversely every symmetric idempotent matrix is an orthogonal projection onto its column space.
>
> *Proof of (d).* $$\operatorname{tr}(A (A^T A)^{-1} A^T) = \operatorname{tr}((A^T A)^{-1} A^T A) = \operatorname{tr}(I_n) = n$$ using $$\operatorname{tr}(XY) = \operatorname{tr}(YX)$$. The other parts are direct calculations. $$\blacksquare$$

---

## 4. The Gram–Schmidt process

Given linearly independent vectors $$a_1, \dots, a_n$$ we want an orthonormal list $$q_1, \dots, q_n$$ with the same span at every stage: $$\operatorname{span}(q_1, \dots, q_k) = \operatorname{span}(a_1, \dots, a_k)$$ for each $$k$$.

> **Algorithm (classical Gram–Schmidt).** For $$k = 1, \dots, n$$:
>
> $$
> v_k = a_k - \sum_{j=1}^{k-1} \langle a_k, q_j \rangle\, q_j, \qquad q_k = \frac{v_k}{\lVert v_k \rVert}.
> $$
>
> Idea: subtract from $$a_k$$ its projection onto the span of the previous $$q$$s; what remains is orthogonal to all of them (Theorem 4); then rescale to length one.

> **Theorem 6.** If $$a_1, \dots, a_n$$ are linearly independent, Gram–Schmidt produces an orthonormal list with $$\operatorname{span}(q_1, \dots, q_k) = \operatorname{span}(a_1, \dots, a_k)$$ for every $$k$$. Every finite-dimensional inner product space therefore has an orthonormal basis.
>
> *Proof.* By induction on $$k$$. Suppose $$q_1, \dots, q_{k-1}$$ are orthonormal and span the same space $$U_{k-1}$$ as $$a_1, \dots, a_{k-1}$$. The vector $$v_k = a_k - P_{U_{k-1}} a_k$$ is orthogonal to $$U_{k-1}$$ by Theorem 4, and $$v_k \ne 0$$ since otherwise $$a_k \in U_{k-1}$$ would be a combination of $$a_1, \dots, a_{k-1}$$, contradicting independence. So $$q_k$$ is a unit vector orthogonal to $$q_1, \dots, q_{k-1}$$. Finally $$a_k = \lVert v_k \rVert q_k + \sum_j \langle a_k, q_j \rangle q_j \in \operatorname{span}(q_1, \dots, q_k)$$ and conversely $$q_k \in \operatorname{span}(a_1, \dots, a_k)$$. $$\blacksquare$$

> **Example 1.** Apply Gram–Schmidt to $$a_1 = (1, 1, 0)^T$$, $$a_2 = (1, 0, 1)^T$$, $$a_3 = (0, 1, 1)^T$$.
>
> *Step 1.* $$\lVert a_1 \rVert = \sqrt 2$$, so $$q_1 = \frac{1}{\sqrt 2} (1, 1, 0)^T$$.
>
> *Step 2.* $$\langle a_2, q_1 \rangle = 1/\sqrt 2$$. Then $$v_2 = a_2 - \frac{1}{\sqrt 2} q_1 = (1, 0, 1) - \tfrac12 (1, 1, 0) = (\tfrac12, -\tfrac12, 1)$$. Its squared length is $$\tfrac14 + \tfrac14 + 1 = \tfrac32$$, so $$q_2 = \frac{1}{\sqrt 6} (1, -1, 2)^T$$.
>
> *Step 3.* $$\langle a_3, q_1 \rangle = 1/\sqrt 2$$ and $$\langle a_3, q_2 \rangle = (0 - 1 + 2)/\sqrt 6 = 1/\sqrt 6$$. So $$v_3 = (0,1,1) - \tfrac12 (1,1,0) - \tfrac16 (1,-1,2) = (-\tfrac23, \tfrac23, \tfrac23)$$, of length $$2/\sqrt 3$$, and $$q_3 = \frac{1}{\sqrt 3} (-1, 1, 1)^T$$.
>
> Check: $$q_1 \cdot q_2 = (1 - 1 + 0)/\sqrt{12} = 0$$, $$q_1 \cdot q_3 = (-1 + 1 + 0)/\sqrt 6 = 0$$, $$q_2 \cdot q_3 = (-1 - 1 + 2)/\sqrt{18} = 0$$. ✓

### The QR factorisation

Rearranging Gram–Schmidt, $$a_k = \sum_{j \le k} r_{jk} q_j$$ with $$r_{jk} = \langle a_k, q_j \rangle$$ for $$j < k$$ and $$r_{kk} = \lVert v_k \rVert > 0$$. In matrix form:

> **Theorem 7 (QR factorisation).** Every $$m \times n$$ matrix $$A$$ with linearly independent columns can be written $$A = QR$$, where $$Q$$ is $$m \times n$$ with orthonormal columns and $$R$$ is $$n \times n$$ upper triangular with positive diagonal. The factorisation is unique. (This is the "thin" or "reduced" QR.)

> **Example 1, continued.** For the matrix $$A = (a_1 \; a_2 \; a_3)$$ above,
>
> $$
> R = \begin{pmatrix} \sqrt 2 & 1/\sqrt 2 & 1/\sqrt 2 \\ 0 & \sqrt 6 / 2 & 1/\sqrt 6 \\ 0 & 0 & 2/\sqrt 3 \end{pmatrix}.
> $$
>
> Check the third column: $$\frac{1}{\sqrt 2} q_1 + \frac{1}{\sqrt 6} q_2 + \frac{2}{\sqrt 3} q_3 = (\tfrac12, \tfrac12, 0) + (\tfrac16, -\tfrac16, \tfrac13) + (-\tfrac23, \tfrac23, \tfrac23) = (0, 1, 1) = a_3$$. ✓

Note that if $$A = QR$$ then $$A^T A = R^T R$$, so $$R^T$$ is the Cholesky factor of the Gram matrix $$A^T A$$ (Chapter 11).

### Numerical caveat and modified Gram–Schmidt

In floating-point arithmetic the classical algorithm can lose orthogonality: when $$a_k$$ is nearly in the span of $$q_1, \dots, q_{k-1}$$, the vector $$v_k$$ is the difference of two nearly equal vectors and has few correct digits, and the computed $$q_k$$ is not orthogonal to the earlier ones. The **modified Gram–Schmidt** variant computes the same thing in exact arithmetic but subtracts the projections one at a time, using the updated vector each time: $$v \leftarrow a_k$$; for $$j = 1, \dots, k-1$$: $$r_{jk} = \langle v, q_j \rangle$$, $$v \leftarrow v - r_{jk} q_j$$. It is more stable, but still loses orthogonality for nearly dependent columns. The method of choice in software is Householder reflections (next section).

---

## 5. Householder reflections

Gram–Schmidt builds $$Q$$ by *orthogonalising* the columns of $$A$$. The alternative is to *triangularise* $$A$$ by multiplying on the left by a sequence of orthogonal matrices, each of which zeros one column below the diagonal. The orthogonal matrices used are reflections.

> **Definition 2.** For a nonzero vector $$v \in \mathbb{R}^m$$ the **Householder reflector** is
>
> $$
> H = I - 2 \frac{v v^T}{v^T v}.
> $$

> **Theorem 8.** $$H$$ is symmetric and orthogonal ($$H^T = H = H^{-1}$$, so $$H^2 = I$$), it reflects every vector in the hyperplane $$v^\perp$$ through itself (it fixes $$v^\perp$$ pointwise and sends $$v \mapsto -v$$), and $$\det H = -1$$.
>
> *Proof.* Symmetry is clear. $$H^2 = I - 4 \frac{v v^T}{v^T v} + 4 \frac{v (v^T v) v^T}{(v^T v)^2} = I$$. If $$w \perp v$$ then $$H w = w$$; and $$H v = v - 2 v = -v$$. So in a basis consisting of $$v$$ and a basis of $$v^\perp$$ the matrix of $$H$$ is $$\operatorname{diag}(-1, 1, \dots, 1)$$, with determinant $$-1$$. $$\blacksquare$$

Geometrically, $$H$$ is the mirror image in the hyperplane through the origin with normal vector $$v$$. Applying $$H$$ to a vector costs only $$O(m)$$: $$H x = x - 2 \frac{v^T x}{v^T v} v$$, so we never form the matrix $$H$$.

> **Theorem 9 (reflecting a vector onto an axis).** Let $$x \in \mathbb{R}^m$$ be nonzero and not already a multiple of $$e_1$$. Put
>
> $$
> v = x + \operatorname{sign}(x_1) \lVert x \rVert\, e_1, \qquad H = I - 2 \frac{v v^T}{v^T v}.
> $$
>
> Then $$H x = -\operatorname{sign}(x_1) \lVert x \rVert e_1$$.
>
> *Proof.* Let $$\sigma = \operatorname{sign}(x_1) \lVert x \rVert$$, so $$v = x + \sigma e_1$$. We have $$v^T v = \lVert x \rVert^2 + 2 \sigma x_1 + \sigma^2 = 2 \sigma^2 + 2 \sigma x_1 = 2 \sigma (\sigma + x_1)$$ (using $$\sigma x_1 = \lvert x_1 \rvert \lVert x \rVert$$ and $$\sigma^2 = \lVert x \rVert^2$$) and $$v^T x = \lVert x \rVert^2 + \sigma x_1 = \sigma (\sigma + x_1)$$. Hence $$2 v^T x / v^T v = 1$$ and $$H x = x - v = -\sigma e_1$$. $$\blacksquare$$

The sign choice matters. Choosing $$v = x - \operatorname{sign}(x_1) \lVert x \rVert e_1$$ would also work algebraically but suffers **cancellation** in the first component of $$v$$ when $$x$$ is nearly a multiple of $$e_1$$; choosing the sign as above adds numbers of the same sign and is stable. Any orthogonal map preserves length, so a reflection sending $$x$$ into the span of $$e_1$$ must send it to $$\pm \lVert x \rVert e_1$$.

> **Example 2.** Take $$x = (3, 4)^T$$ in $$\mathbb{R}^2$$. Then $$\lVert x \rVert = 5$$, $$\sigma = 5$$ and $$v = (8, 4)^T$$ with $$v^T v = 80$$. So
>
> $$
> H = I - \frac{2}{80} \begin{pmatrix} 64 & 32 \\ 32 & 16 \end{pmatrix} = \begin{pmatrix} -0.6 & -0.8 \\ -0.8 & 0.6 \end{pmatrix}, \qquad H x = \begin{pmatrix} -1.8 - 3.2 \\ -2.4 + 2.4 \end{pmatrix} = \begin{pmatrix} -5 \\ 0 \end{pmatrix}.
> $$
>
> The reflection sends $$(3, 4)$$ to $$(-5, 0)$$ along the $$x$$-axis, as the theorem says. One checks $$H^2 = I$$ and $$\det H = -0.36 - 0.64 = -1$$.

### Householder QR

Let $$A$$ be $$m \times n$$ with $$m \ge n$$. Step 1: apply Theorem 9 to the first column $$x = a_1$$ to get $$H_1$$ with $$H_1 a_1 = -\sigma_1 e_1$$. Then $$H_1 A$$ has zeros below its $$(1,1)$$ entry. Step 2: apply the same construction to the sub-vector of column 2 from row 2 downwards, giving a reflector acting only on rows $$2, \dots, m$$; embed it as $$H_2 = \operatorname{diag}(1, \tilde H_2)$$, which does not disturb the first row or column. Repeat for $$n$$ steps:

$$
H_n \cdots H_2 H_1 A = \begin{pmatrix} R \\ 0 \end{pmatrix}, \qquad \text{so} \qquad A = Q \begin{pmatrix} R \\ 0 \end{pmatrix}, \quad Q = H_1 H_2 \cdots H_n,
$$

with $$R$$ upper triangular $$n \times n$$ (the "full" QR has $$Q$$ square, $$m \times m$$, orthogonal; its first $$n$$ columns give the thin QR of Theorem 7, up to signs on the diagonal of $$R$$). The cost is about $$2 m n^2 - \tfrac23 n^3$$ operations, and, because every step multiplies by an exactly orthogonal matrix, the computed $$Q$$ is orthogonal to machine precision regardless of how close to dependent the columns of $$A$$ are. That is the reason Householder QR is the default in numerical software (LAPACK, `numpy.linalg.qr`, R's `qr`).

> **Example 3 (first step on the matrix of Example 1).** The first column of $$A$$ is $$x = (1,1,0)^T$$, with $$\lVert x \rVert = \sqrt 2$$. Take $$v = x + \sqrt 2 e_1 = (1 + \sqrt 2, 1, 0)^T$$. Then $$H_1 x = -\sqrt 2 e_1$$. Thus $$H_1 A$$ has first column $$(-\sqrt 2, 0, 0)^T$$ and the process continues on the $$2 \times 2$$ block below and to the right. The sign of $$R_{11}$$ is negative here, whereas Gram–Schmidt gave $$+\sqrt 2$$; the two factorisations differ by a diagonal matrix of signs, $$Q \to Q D$$, $$R \to D R$$, with $$D = \operatorname{diag}(\pm 1)$$. Insisting on a positive diagonal makes $$QR$$ unique.

---

## 6. Givens rotations

A **Givens rotation** acts in a single coordinate plane. For indices $$i < j$$ let $$G(i, j, \theta)$$ be the identity matrix except for

$$
G_{ii} = G_{jj} = c, \qquad G_{ij} = s, \qquad G_{ji} = -s, \qquad c = \cos \theta, \; s = \sin \theta.
$$

It is orthogonal with $$\det G = c^2 + s^2 = 1$$ (a rotation). To zero the second component of a two-vector $$(a, b)^T$$, choose

$$
c = \frac{a}{\sqrt{a^2 + b^2}}, \qquad s = \frac{b}{\sqrt{a^2 + b^2}}, \qquad \begin{pmatrix} c & s \\ -s & c \end{pmatrix} \begin{pmatrix} a \\ b \end{pmatrix} = \begin{pmatrix} \sqrt{a^2 + b^2} \\ 0 \end{pmatrix}.
$$

> **Example 4.** For $$(a, b) = (3, 4)$$: $$c = 3/5$$, $$s = 4/5$$, and $$G (3,4)^T = (9/5 + 16/5, \; -12/5 + 12/5)^T = (5, 0)^T$$.

Applying a sequence of Givens rotations, one for each subdiagonal entry (working up each column, or along each row), also triangularises $$A$$ and gives $$A = QR$$ with $$Q$$ a product of rotations. Each rotation changes only two rows, so Givens QR is preferred when the matrix is already almost triangular (a **Hessenberg** matrix) or **sparse**, or when new rows are added to a regression one at a time (**recursive least squares**): the new row is eliminated with $$n$$ rotations and the factorisation is updated without starting over.

| Method | Idea | Cost for $$m \times n$$ | Orthogonality of $$Q$$ | Best for |
|---|---|---|---|---|
| Classical Gram–Schmidt | Subtract projections on earlier $$q$$s | $$2 m n^2$$ | Can be lost | Theory, small examples |
| Modified Gram–Schmidt | Subtract one projection at a time | $$2 m n^2$$ | Better, not perfect | Least squares when columns are well conditioned; iterative methods |
| Householder | Reflect each column onto an axis | $$2 m n^2 - \tfrac23 n^3$$ | Machine precision | General dense problems (default) |
| Givens | Rotate to zero single entries | $$3 m n^2 - n^3$$ | Machine precision | Sparse, structured, updating |

---

## 7. Least squares

Let $$y \in \mathbb{R}^m$$ and $$X$$ be $$m \times n$$ with linearly independent columns, $$m > n$$. The system $$X \beta = y$$ usually has no solution, so we ask for the $$\beta$$ that makes the residual as small as possible:

$$
\min_{\beta \in \mathbb{R}^n} \lVert y - X \beta \rVert^2 = \min_\beta \sum_{t=1}^m (y_t - x_t^T \beta)^2.
$$

> **Theorem 10 (ordinary least squares).** The problem has the unique solution $$\hat\beta = (X^T X)^{-1} X^T y$$, the solution of the normal equations $$X^T X \hat\beta = X^T y$$. The fitted vector $$\hat y = X \hat\beta = P y$$ is the orthogonal projection of $$y$$ onto $$C(X)$$, and the residual $$\hat u = y - \hat y = M y$$ is orthogonal to every column of $$X$$.
>
> *Proof (geometry).* $$\lVert y - X \beta \rVert$$ is the distance from $$y$$ to the point $$X \beta$$ of the subspace $$C(X)$$. By the projection theorem the closest point is $$P y$$, and $$X \beta = P y$$ has the unique solution $$\hat\beta$$ because the columns are independent. The residual is orthogonal to $$C(X)$$, i.e. $$X^T \hat u = 0$$, which is the normal equations.
>
> *Proof (calculus).* The objective $$S(\beta) = y^T y - 2 \beta^T X^T y + \beta^T X^T X \beta$$ has gradient $$-2 X^T y + 2 X^T X \beta$$ and Hessian $$2 X^T X$$, which is positive definite (Chapter 11) because $$\beta^T X^T X \beta = \lVert X \beta \rVert^2 > 0$$ for $$\beta \ne 0$$. So the unique critical point is the global minimum. $$\blacksquare$$

> **The decomposition.** Since $$\hat y \perp \hat u$$, Pythagoras gives $$\lVert y \rVert^2 = \lVert \hat y \rVert^2 + \lVert \hat u \rVert^2$$. If $$X$$ contains a constant column then (centring) the **total sum of squares** splits as $$\text{TSS} = \text{ESS} + \text{SSR}$$ and $$R^2 = \text{ESS} / \text{TSS} = \cos^2 \theta$$, where $$\theta$$ is the angle between the centred $$y$$ and its fit.

> **Example 5.** Fit a line $$y = \beta_0 + \beta_1 t$$ to the three points $$(t, y) = (0, 1), (1, 2), (2, 2)$$. Here
>
> $$
> X = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix}, \qquad y = \begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}, \qquad X^T X = \begin{pmatrix} 3 & 3 \\ 3 & 5 \end{pmatrix}, \qquad X^T y = \begin{pmatrix} 5 \\ 6 \end{pmatrix}.
> $$
>
> &#8203;$$\det X^T X = 15 - 9 = 6$$ and $$(X^T X)^{-1} = \frac16 \begin{pmatrix} 5 & -3 \\ -3 & 3 \end{pmatrix}$$. So $$\hat\beta = \frac16 (25 - 18, \; -15 + 18)^T = (7/6, \; 1/2)^T$$.
>
> Fitted values: $$7/6, \; 5/3, \; 13/6$$. Residuals: $$-1/6, \; 1/3, \; -1/6$$. Check orthogonality to the columns of $$X$$: the sum of residuals is $$0$$, and $$0 \cdot (-\tfrac16) + 1 \cdot \tfrac13 + 2 \cdot (-\tfrac16) = 0$$. ✓ The sum of squared residuals is $$\tfrac1{36} + \tfrac4{36} + \tfrac1{36} = \tfrac16$$.

### Least squares through QR

Write the thin QR $$X = QR$$. Then $$X^T X = R^T Q^T Q R = R^T R$$ and $$X^T y = R^T Q^T y$$, so the normal equations $$R^T R \hat\beta = R^T Q^T y$$ reduce, after cancelling the invertible $$R^T$$, to

$$
R \hat\beta = Q^T y,
$$

an upper triangular system solved by back substitution. Moreover $$P = Q Q^T$$ and $$\hat y = Q (Q^T y)$$. This avoids forming $$X^T X$$, which matters numerically: the **condition number** of $$X^T X$$ is the *square* of that of $$X$$, so the normal equations lose twice as many digits as QR does. If $$X$$ has condition number $$10^8$$, solving the normal equations in double precision (about 16 digits) can leave no correct digits, while QR still gives about 8. Statistical packages therefore compute OLS from a Householder QR factorisation (or the SVD of Chapter 11), not from $$X^T X$$.

### Frisch–Waugh–Lovell theorem

Partition the regressors as $$X = (X_1 \; X_2)$$ and $$\beta = (\beta_1, \beta_2)$$.

> **Theorem 11 (FWL).** The OLS estimate $$\hat\beta_2$$ in the regression of $$y$$ on $$X_1$$ and $$X_2$$ equals the coefficient in the regression of $$M_1 y$$ on $$M_1 X_2$$, where $$M_1 = I - X_1 (X_1^T X_1)^{-1} X_1^T$$. The residuals of the two regressions are identical.
>
> *Proof.* Write $$y = X_1 \hat\beta_1 + X_2 \hat\beta_2 + \hat u$$. Multiply by $$M_1$$: since $$M_1 X_1 = 0$$ we get $$M_1 y = M_1 X_2 \hat\beta_2 + M_1 \hat u$$. Now $$M_1 \hat u = \hat u$$ because $$\hat u \perp C(X_1) \subseteq C(X)$$. So $$M_1 y = M_1 X_2 \hat\beta_2 + \hat u$$. Further $$\hat u \perp C(X_2)$$ and $$\hat u \perp C(X_1)$$ imply $$(M_1 X_2)^T \hat u = X_2^T M_1 \hat u = X_2^T \hat u = 0$$. So $$\hat u$$ is orthogonal to the regressors $$M_1 X_2$$, which is the normal-equation characterisation of the regression of $$M_1 y$$ on $$M_1 X_2$$, with coefficient $$\hat\beta_2$$. $$\blacksquare$$

The theorem says that "controlling for $$X_1$$" means partialling it out of both $$y$$ and $$X_2$$. It is why fixed-effects (within) estimation, which demeans variables, gives the same slope as including dummy variables, and why a coefficient can be read as the effect of the part of $$X_2$$ not explained by the other regressors.

> **Gauss–Markov (preview).** If $$y = X\beta + u$$ with $$E[u \mid X] = 0$$ and $$\operatorname{Var}(u \mid X) = \sigma^2 I$$, then $$\hat\beta$$ is unbiased with variance $$\sigma^2 (X^T X)^{-1}$$, and among all linear unbiased estimators it has the smallest variance in the matrix sense. The proof writes any other linear unbiased estimator as $$\hat\beta + C y$$ with $$C X = 0$$ and shows that the variance exceeds that of OLS by $$\sigma^2 C C^T$$, which is positive semidefinite (Chapter 11).

---

## Exercises

1. Prove the **parallelogram law** $$\lVert u + v \rVert^2 + \lVert u - v \rVert^2 = 2 \lVert u \rVert^2 + 2 \lVert v \rVert^2$$ and the polarisation identity $$\langle u, v \rangle = \tfrac14 ( \lVert u + v \rVert^2 - \lVert u - v \rVert^2 )$$.
2. Use Cauchy–Schwarz to prove that for positive numbers $$x_1, \dots, x_n$$, $$\left(\sum x_i\right)\left(\sum 1/x_i\right) \ge n^2$$.
3. Apply Gram–Schmidt to $$a_1 = (1, 0, 1)^T$$, $$a_2 = (1, 1, 0)^T$$, $$a_3 = (0, 1, 1)^T$$. Write down the $$QR$$ factorisation and verify $$A = QR$$ by multiplying out.
4. Find the Householder reflector $$H$$ that sends $$x = (2, 1, 2)^T$$ to a multiple of $$e_1$$. Verify that $$H$$ is orthogonal and that $$H x = (-3, 0, 0)^T$$.
5. Find the Givens rotation that zeros the entry $$a_{21}$$ of $$A = \begin{pmatrix} 4 & 1 \\ 3 & 2 \end{pmatrix}$$ and compute the resulting upper triangular matrix.
6. Let $$P$$ be the projection onto $$\operatorname{span}\{(1, 1, 1)^T\}$$ in $$\mathbb{R}^3$$. Compute $$P$$ and $$M = I - P$$. Show that $$M y$$ is the vector of deviations of $$y$$ from its mean, and that $$\hat y = \bar y \mathbf{1}$$ is the fit of a regression on a constant only.
7. Fit the line $$y = \beta_0 + \beta_1 t$$ to $$(t, y) = (1, 3), (2, 4), (3, 8), (4, 9)$$ by the normal equations. Then repeat using the QR factorisation (Gram–Schmidt on the two columns) and check that you get the same $$\hat\beta$$.
8. Prove that if $$X = (X_1 \; X_2)$$ and $$X_1^T X_2 = 0$$ (orthogonal regressors) then the OLS coefficients are the same as the two separate regressions of $$y$$ on $$X_1$$ and on $$X_2$$.
9. Show that $$R^2$$ never decreases when a regressor is added. (The new column space contains the old one; use the projection theorem.)
10. **Economics.** Explain why perfectly collinear regressors make $$X^T X$$ singular and so the least squares problem has many solutions: describe the set of solutions in terms of $$N(X)$$ (Chapter 7, Theorem 1) and say which linear combinations of coefficients are still uniquely determined (those $$c^T \beta$$ with $$c \in C(X^T)$$).

*Hints.* (3) $$q_1 = (1, 0, 1)/\sqrt 2$$; $$v_2 = (1,1,0) - \tfrac12 (1,0,1) = (\tfrac12, 1, -\tfrac12)$$ with squared norm $$\tfrac32$$, so $$q_2 = (1, 2, -1)/\sqrt 6$$; then $$\langle a_3, q_1 \rangle = 1/\sqrt 2$$, $$\langle a_3, q_2 \rangle = 1/\sqrt 6$$ and $$v_3 = (-\tfrac23, \tfrac23, \tfrac23)$$, so $$q_3 = (-1, 1, 1)/\sqrt 3$$. (4) $$\lVert x \rVert = 3$$, $$v = (5, 1, 2)$$, $$v^T v = 30$$. (5) $$c = 4/5$$, $$s = 3/5$$, $$R = \begin{pmatrix} 5 & 2 \\ 0 & 1 \end{pmatrix}$$. (7) $$\hat\beta = (0.5, \; 2.2)$$. (9) $$\lVert M_{\text{new}} y \rVert \le \lVert M_{\text{old}} y \rVert$$ since projecting onto a larger subspace leaves a shorter residual.
