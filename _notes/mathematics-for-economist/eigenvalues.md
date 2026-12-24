---
layout: single
title: "Chapter 10. Eigenvalues, Diagonalisation and Linear Dynamics"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "III. Linear algebra"
toc: true
order: 12
---

A square matrix acts on space by stretching, rotating and shearing. An eigenvector is a direction that the matrix only stretches, and the stretching factor is the eigenvalue. If we can find enough eigenvectors to form a basis, the matrix becomes diagonal in that basis and every question about powers $$A^t$$, and therefore about the dynamics $$x_{t+1} = A x_t$$, becomes a question about numbers. This chapter develops the theory (characteristic polynomial, diagonalisation, Jordan form, Cayley–Hamilton, Schur form) and its main uses in economics: stability of linear difference and differential equations, Markov chains, and the DeGroot model of learning on a network.

**Books.** Axler, *Linear Algebra Done Right*, Chapters 5 and 8; Strang, *Linear Algebra and Its Applications*, Chapter 5; Horn and Johnson, *Matrix Analysis*, Chapters 1–3 and 8; Meyer, *Matrix Analysis and Applied Linear Algebra*, Chapter 8 (Perron–Frobenius); Hirsch and Smale, *Differential Equations, Dynamical Systems and Linear Algebra*; Ljungqvist and Sargent, *Recursive Macroeconomic Theory*, Chapter 2; Jackson, *Social and Economic Networks*, Chapter 8 (DeGroot learning).

*Prerequisites: Chapters 6, 7 and 8. Complex numbers are used from Section 3 on: the fundamental theorem of algebra says every polynomial of degree $$n$$ has exactly $$n$$ roots in $$\mathbb{C}$$, counted with multiplicity.*

---

## 1. Eigenvalues and eigenvectors

> **Definition 1.** Let $$A$$ be an $$n \times n$$ matrix. A scalar $$\lambda$$ is an **eigenvalue** of $$A$$ if $$A v = \lambda v$$ for some nonzero vector $$v$$; such a $$v$$ is an **eigenvector** for $$\lambda$$. The set $$E_\lambda = N(A - \lambda I)$$ (the eigenvectors together with $$0$$) is the **eigenspace**, a subspace. The set of eigenvalues is the **spectrum**.

Since $$(A - \lambda I) v = 0$$ has a nonzero solution iff $$A - \lambda I$$ is singular iff $$\det(A - \lambda I) = 0$$ (Chapter 8):

> **Theorem 1.** $$\lambda$$ is an eigenvalue of $$A$$ iff it is a root of the **characteristic polynomial** $$p_A(\lambda) = \det(\lambda I - A)$$, a monic polynomial of degree $$n$$. In particular $$A$$ has at most $$n$$ eigenvalues, and exactly $$n$$ counted with multiplicity if complex numbers are allowed.

(We use $$\det(\lambda I - A)$$ so that $$p_A$$ is monic; it differs from $$\det(A - \lambda I)$$ by the factor $$(-1)^n$$.) The multiplicity of $$\lambda$$ as a root of $$p_A$$ is its **algebraic multiplicity**; $$\dim E_\lambda$$ is its **geometric multiplicity**.

> **Theorem 2 (trace and determinant).** If $$p_A(\lambda) = \prod_{i=1}^n (\lambda - \lambda_i)$$ with the roots listed with multiplicity, then $$\operatorname{tr} A = \sum_i \lambda_i$$ and $$\det A = \prod_i \lambda_i$$.
>
> *Proof.* Put $$\lambda = 0$$ in $$p_A$$: $$\det(-A) = (-1)^n \det A = \prod (-\lambda_i)$$, so $$\det A = \prod \lambda_i$$. The coefficient of $$\lambda^{n-1}$$ in $$p_A$$ is $$-\sum \lambda_i$$ by expanding the product; in the Leibniz expansion of $$\det(\lambda I - A)$$ it comes only from the product of diagonal entries, $$\prod (\lambda - a_{ii})$$, and equals $$-\sum a_{ii} = -\operatorname{tr} A$$. $$\blacksquare$$

> **Example 1 ($$2 \times 2$$).** $$p_A(\lambda) = \lambda^2 - (\operatorname{tr} A) \lambda + \det A$$. For $$A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$$ this is $$\lambda^2 - 7 \lambda + 10 = (\lambda - 5)(\lambda - 2)$$.
>
> For $$\lambda = 5$$: $$A - 5 I = \begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix}$$, whose null space is spanned by $$v_1 = (1, 1)^T$$. For $$\lambda = 2$$: $$A - 2I = \begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix}$$, with null space spanned by $$v_2 = (1, -2)^T$$.

> **Basic facts.** (a) $$A$$ and $$A^T$$ have the same eigenvalues (same determinant). (b) Similar matrices have the same characteristic polynomial: $$\det(\lambda I - P^{-1} A P) = \det(P^{-1} (\lambda I - A) P) = p_A(\lambda)$$; so eigenvalues, trace and determinant are properties of the linear map and not of the basis. (c) If $$A v = \lambda v$$ then $$A^k v = \lambda^k v$$ and $$(A + c I) v = (\lambda + c) v$$; if $$A$$ is invertible, $$A^{-1} v = \lambda^{-1} v$$. (d) A triangular matrix has its diagonal entries as eigenvalues. (e) $$A$$ is singular iff $$0$$ is an eigenvalue.

---

## 2. Diagonalisation

> **Theorem 3.** Eigenvectors belonging to distinct eigenvalues are linearly independent. Hence if $$A$$ has $$n$$ distinct eigenvalues, it has a basis of eigenvectors.
>
> *Proof.* Suppose $$v_1, \dots, v_k$$ are eigenvectors for distinct $$\lambda_1, \dots, \lambda_k$$ and (taking a shortest nontrivial dependence) $$c_1 v_1 + \dots + c_m v_m = 0$$ with all $$c_i \ne 0$$ and $$m$$ minimal. Apply $$A$$: $$\sum c_i \lambda_i v_i = 0$$. Subtract $$\lambda_m$$ times the original: $$\sum_{i < m} c_i (\lambda_i - \lambda_m) v_i = 0$$, a shorter dependence with nonzero coefficients, contradicting minimality (unless $$m = 1$$, when $$c_1 v_1 = 0$$ is impossible since $$v_1 \ne 0$$). $$\blacksquare$$

> **Definition 2.** $$A$$ is **diagonalisable** if $$P^{-1} A P = D$$ is diagonal for some invertible $$P$$; equivalently if $$\mathbb{R}^n$$ (or $$\mathbb{C}^n$$) has a basis of eigenvectors of $$A$$. Then the columns of $$P$$ are the eigenvectors and the diagonal entries of $$D$$ the eigenvalues, in the same order.
>
> **Theorem 4.** $$A$$ is diagonalisable (over $$\mathbb{C}$$) iff for every eigenvalue the geometric multiplicity equals the algebraic multiplicity. In particular a matrix with $$n$$ distinct eigenvalues is diagonalisable.

Why: the eigenspaces for distinct eigenvalues are independent (Theorem 3 applied to bases of them), so their sum has dimension $$\sum_\lambda \dim E_\lambda \le \sum_\lambda (\text{alg. mult.}) = n$$ with equality iff every geometric multiplicity equals the algebraic one; and the sum is all of $$\mathbb{C}^n$$ iff $$A$$ is diagonalisable.

> **Example 2 (powers).** For $$A$$ of Example 1, $$P = \begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}$$ with $$\det P = -3$$ and $$P^{-1} = \frac13 \begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}$$. Then $$A = P D P^{-1}$$ with $$D = \operatorname{diag}(5, 2)$$, so $$A^t = P D^t P^{-1}$$:
>
> $$
> A^t = \frac13 \begin{pmatrix} 2 \cdot 5^t + 2^t & 5^t - 2^t \\ 2 \cdot 5^t - 2 \cdot 2^t & 5^t + 2 \cdot 2^t \end{pmatrix}.
> $$
>
> For $$t = 1$$ this returns $$\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$$. ✓ For large $$t$$, $$A^t \approx \frac{5^t}{3} \begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix}$$: the dominant eigenvalue $$5$$ and its eigenvector control the long run.

> **Example 3 (Fibonacci).** $$F_{t+1} = F_t + F_{t-1}$$ is $$\begin{pmatrix} F_{t+1} \\ F_t \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} F_t \\ F_{t-1} \end{pmatrix}$$. The characteristic polynomial is $$\lambda^2 - \lambda - 1$$ with roots $$\varphi = \tfrac{1 + \sqrt 5}{2}$$ and $$\psi = \tfrac{1 - \sqrt 5}{2}$$ (distinct, so the matrix is diagonalisable). Using $$F_0 = 0$$, $$F_1 = 1$$: $$F_t = (\varphi^t - \psi^t) / \sqrt 5$$ (Binet's formula). Since $$\lvert \psi \rvert < 1$$, $$F_t \approx \varphi^t / \sqrt 5$$ and the ratio $$F_{t+1} / F_t \to \varphi \approx 1.618$$.

> **Example 4 (not diagonalisable).** $$J = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$$ has the single eigenvalue $$2$$ with algebraic multiplicity $$2$$, but $$J - 2I = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$$ has rank one, so $$\dim E_2 = 1$$. There is no eigenbasis. Powers: $$J^t = \begin{pmatrix} 2^t & t \, 2^{t-1} \\ 0 & 2^t \end{pmatrix}$$ (induction), which grows like $$t \cdot 2^{t}$$, faster than any eigenvalue alone would suggest. The factor $$t$$ is the signature of a defective eigenvalue.

> **Example 5 (complex eigenvalues).** A rotation by angle $$\theta$$, $$R = \begin{pmatrix} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{pmatrix}$$, has $$p_R(\lambda) = \lambda^2 - 2 \cos \theta \, \lambda + 1$$, with roots $$e^{\pm i \theta}$$. They are not real unless $$\theta$$ is $$0$$ or $$\pi$$: no real direction is preserved. Over $$\mathbb{C}$$, $$R$$ is diagonalisable with eigenvectors $$(1, \mp i)^T$$. In general a real matrix has complex eigenvalues in conjugate pairs $$\lambda = r e^{\pm i\theta}$$, and $$A^t$$ behaves like $$r^t$$ times a rotation by $$t \theta$$: oscillations that decay if $$r < 1$$ and explode if $$r > 1$$.

---

## 3. Jordan form, Cayley–Hamilton and Schur form

### Jordan canonical form

For a matrix that is not diagonalisable the next best thing is block-diagonal form with blocks

$$
J_k(\lambda) = \begin{pmatrix} \lambda & 1 & & \\ & \lambda & \ddots & \\ & & \ddots & 1 \\ & & & \lambda \end{pmatrix} \quad (k \times k).
$$

> **Theorem 5 (Jordan).** Every complex square matrix is similar to a block diagonal matrix $$\operatorname{diag}(J_{k_1}(\lambda_1), \dots, J_{k_r}(\lambda_r))$$, and this **Jordan form** is unique up to the order of the blocks. The matrix is diagonalisable iff all blocks have size $$k_i = 1$$.

The proof (via generalised eigenspaces $$N((A - \lambda I)^n)$$) is long and we omit it; see Axler Chapter 8 or Horn and Johnson Chapter 3. We use only the consequence: $$J_k(\lambda)^t$$ has entries $$\binom{t}{j} \lambda^{t - j}$$ above the diagonal, so $$A^t$$ is a combination of terms $$t^j \lambda_i^t$$ with $$j < k_i$$.

### Cayley–Hamilton

> **Theorem 6 (Cayley–Hamilton).** Every square matrix satisfies its own characteristic equation: $$p_A(A) = 0$$.
>
> *Proof.* Let $$p_A(\lambda) = \lambda^n + c_{n-1} \lambda^{n-1} + \dots + c_0$$. The adjugate (Chapter 8) satisfies $$(\lambda I - A) \operatorname{adj}(\lambda I - A) = p_A(\lambda) I$$. The entries of $$\operatorname{adj}(\lambda I - A)$$ are polynomials in $$\lambda$$ of degree at most $$n - 1$$, so $$\operatorname{adj}(\lambda I - A) = \sum_{k=0}^{n-1} B_k \lambda^k$$ with constant matrices $$B_k$$. Expand and compare the coefficients of each power of $$\lambda$$:
>
> $$
> B_{n-1} = I, \quad B_{k-1} - A B_k = c_k I \;\; (1 \le k \le n-1), \quad -A B_0 = c_0 I.
> $$
>
> Multiply the equation for $$\lambda^k$$ by $$A^k$$ and add all of them: the left sides telescope to $$0$$ and the right sides add to $$A^n + c_{n-1} A^{n-1} + \dots + c_0 I = p_A(A)$$. So $$p_A(A) = 0$$. $$\blacksquare$$

> **Uses.** (a) $$A^n$$ and all higher powers are combinations of $$I, A, \dots, A^{n-1}$$. (b) For an invertible $$2 \times 2$$ matrix, $$A^2 - (\operatorname{tr} A) A + (\det A) I = 0$$, so $$A^{-1} = \dfrac{(\operatorname{tr} A) I - A}{\det A}$$, which is the familiar formula. (c) The **minimal polynomial** (the monic polynomial of least degree annihilating $$A$$) divides $$p_A$$, and $$A$$ is diagonalisable iff the minimal polynomial has no repeated roots.

### Schur form

> **Theorem 7 (Schur).** For every complex square matrix $$A$$ there is a **unitary** matrix $$U$$ ($$U^* U = I$$, the complex version of orthogonal) such that $$U^* A U = T$$ is upper triangular. The diagonal of $$T$$ lists the eigenvalues.
>
> *Proof.* By induction on $$n$$. $$A$$ has an eigenvalue $$\lambda_1$$ with a unit eigenvector $$u_1$$. Extend $$u_1$$ to an orthonormal basis $$u_1, \dots, u_n$$ (Gram–Schmidt) and let $$U_1 = (u_1 \dots u_n)$$. Then $$U_1^* A U_1 = \begin{pmatrix} \lambda_1 & * \\ 0 & A' \end{pmatrix}$$ with $$A'$$ of size $$n - 1$$. By induction $$A' = V T' V^*$$ with $$V$$ unitary and $$T'$$ upper triangular; then $$U = U_1 \operatorname{diag}(1, V)$$ does the job. $$\blacksquare$$

Schur form always exists and is computed stably (the QR algorithm), unlike Jordan form. We use it to prove the spectral theorem in Chapter 11.

---

## 4. Linear dynamics

### Difference equations

> **Theorem 8.** Let $$x_{t+1} = A x_t$$ with $$x_0$$ given, so $$x_t = A^t x_0$$. Let $$\rho(A) = \max_i \lvert \lambda_i \rvert$$ be the **spectral radius**. Then
>
> (a) $$A^t \to 0$$ (equivalently, $$x_t \to 0$$ for every $$x_0$$) iff $$\rho(A) < 1$$.
>
> (b) If $$\rho(A) > 1$$ then $$\lVert A^t x_0 \rVert \to \infty$$ for some, and generically for all, $$x_0$$.
>
> (c) If $$A = P D P^{-1}$$ with eigenvalues $$\lambda_i$$ and eigenvectors $$p_i$$, then $$x_t = \sum_i c_i \lambda_i^t p_i$$ with $$c = P^{-1} x_0$$.
>
> *Proof for the diagonalisable case.* (c) $$A^t = P D^t P^{-1}$$, so $$x_t = P D^t c = \sum c_i \lambda_i^t p_i$$. (a) and (b) follow because $$\lambda_i^t \to 0$$ iff $$\lvert \lambda_i \rvert < 1$$. In the Jordan case the entries involve $$t^j \lambda^t$$, which also tends to $$0$$ iff $$\lvert \lambda \rvert < 1$$. $$\blacksquare$$

The long run is dominated by the eigenvalue of largest modulus: if it is unique and $$c_1 \ne 0$$, then $$x_t \approx c_1 \lambda_1^t p_1$$ and the direction of $$x_t$$ converges to that of $$p_1$$.

> **Theorem 9 (Neumann series).** If $$\rho(A) < 1$$ then $$I - A$$ is invertible and $$(I - A)^{-1} = \sum_{k=0}^\infty A^k$$.
>
> *Proof (diagonalisable case).* On each eigenvector, $$\sum_k \lambda^k = 1 / (1 - \lambda)$$ converges because $$\lvert \lambda \rvert < 1$$. So $$\sum_k A^k = P \operatorname{diag}(1 / (1 - \lambda_i)) P^{-1}$$, which is $$(I - A)^{-1}$$. $$\blacksquare$$

This is the matrix version of the geometric series, and the basis of the Leontief inverse (Chapter 7) and of the contraction argument for $$x_{t+1} = A x_t + b$$ (Chapter 5): the steady state is $$x^* = (I - A)^{-1} b$$ and $$x_t - x^* = A^t (x_0 - x^*) \to 0$$ iff $$\rho(A) < 1$$.

> **Example 6 (AR(2) and the companion matrix).** The second-order equation $$y_t = a_1 y_{t-1} + a_2 y_{t-2}$$ is the first-order system
>
> $$
> \begin{pmatrix} y_t \\ y_{t-1} \end{pmatrix} = \begin{pmatrix} a_1 & a_2 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} y_{t-1} \\ y_{t-2} \end{pmatrix}.
> $$
>
> The characteristic polynomial is $$\lambda^2 - a_1 \lambda - a_2$$, so stability is the requirement that both roots of $$z^2 - a_1 z - a_2$$ lie inside the unit circle (stationarity of an AR(2) process). For $$a_1 = 1.2$$, $$a_2 = -0.35$$: $$\lambda^2 - 1.2 \lambda + 0.35 = 0$$ has discriminant $$1.44 - 1.40 = 0.04$$ and roots $$(1.2 \pm 0.2)/2 = 0.7, 0.5$$, both less than one: stable. The impulse response is $$y_t = c_1 (0.7)^t + c_2 (0.5)^t$$.
>
> **Example 7 (multiplier–accelerator).** In Samuelson's model, $$Y_t = C_t + I_t + G$$ with $$C_t = c Y_{t-1}$$ and $$I_t = v (C_t - C_{t-1})$$ gives $$Y_t = c(1 + v) Y_{t-1} - c v Y_{t-2} + G$$. The roots of $$\lambda^2 - c(1+v) \lambda + c v = 0$$ are complex when $$c^2 (1+v)^2 < 4 c v$$, giving business-cycle oscillations of modulus $$\sqrt{c v}$$: damped if $$c v < 1$$, explosive if $$c v > 1$$.

### Differential equations

For $$\dot x = A x$$ the solution is $$x(t) = e^{A t} x_0$$ where $$e^{At} = \sum_{k \ge 0} (At)^k / k!$$. If $$A = P D P^{-1}$$, then $$e^{At} = P e^{Dt} P^{-1}$$ with $$e^{Dt} = \operatorname{diag}(e^{\lambda_i t})$$, so $$x(t) = \sum_i c_i e^{\lambda_i t} p_i$$. Stability now requires **real parts** negative: $$x(t) \to 0$$ for all $$x_0$$ iff $$\operatorname{Re} \lambda_i < 0$$ for all $$i$$. For complex $$\lambda = \alpha \pm i \beta$$ the solution contains $$e^{\alpha t} (\cos \beta t, \sin \beta t)$$: a spiral, into the origin if $$\alpha < 0$$. For $$2 \times 2$$ systems, with $$\tau = \operatorname{tr} A$$, $$\Delta = \det A$$, the phase portrait is determined by:

| Condition | Eigenvalues | Phase portrait |
|---|---|---|
| $$\Delta < 0$$ | real, opposite signs | saddle |
| $$\Delta > 0$$, $$\tau^2 > 4 \Delta$$, $$\tau < 0$$ | real, both negative | stable node |
| $$\Delta > 0$$, $$\tau^2 > 4 \Delta$$, $$\tau > 0$$ | real, both positive | unstable node |
| $$\Delta > 0$$, $$\tau^2 < 4 \Delta$$, $$\tau < 0$$ | complex, real part $$< 0$$ | stable spiral |
| $$\Delta > 0$$, $$\tau^2 < 4 \Delta$$, $$\tau > 0$$ | complex, real part $$> 0$$ | unstable spiral |
| $$\Delta > 0$$, $$\tau = 0$$ | purely imaginary | centre (closed orbits) |

The interactive figure in Appendix B draws these portraits.

> **Saddle-path stability.** In the neoclassical growth model linearised around the steady state, the system in capital and consumption has one negative and one positive eigenvalue ($$\Delta < 0$$). Only the **stable manifold**, the line spanned by the eigenvector of the negative eigenvalue, converges to the steady state. Consumption is a "jump" variable: it must be chosen at each date so that the economy starts on that line. The **Blanchard–Kahn** condition generalises this: a unique stable solution exists iff the number of eigenvalues outside the unit circle equals the number of forward-looking (jump) variables.

---

## 5. Nonnegative matrices, Markov chains and DeGroot learning

A matrix is **nonnegative** ($$A \ge 0$$) if all its entries are, and **positive** ($$A > 0$$) if they are all strictly positive. It is **irreducible** if for every pair $$i, j$$ there is a $$k$$ with $$(A^k)_{ij} > 0$$ (in a directed graph with an edge $$i \to j$$ when $$a_{ij} > 0$$: the graph is strongly connected). It is **primitive** if some power $$A^k$$ is positive.

> **Theorem 10 (Perron–Frobenius).** Let $$A \ge 0$$ be irreducible. Then:
>
> (a) $$\rho(A) > 0$$ is an eigenvalue of $$A$$ (the **Perron root**), with algebraic multiplicity one.
>
> (b) It has an eigenvector $$v > 0$$ with all entries strictly positive, and it is the only eigenvector (up to scaling) that is nonnegative.
>
> (c) If $$A$$ is primitive, every other eigenvalue satisfies $$\lvert \lambda \rvert < \rho(A)$$, and $$A^t / \rho(A)^t \to v w^T / (w^T v)$$, where $$w > 0$$ is the left Perron eigenvector ($$w^T A = \rho w^T$$).

(Proof: Meyer, Chapter 8; via Brouwer's fixed point theorem applied to $$x \mapsto A x / \mathbf 1^T A x$$ on the simplex, Chapter 5.) A **row-stochastic** matrix ($$P \ge 0$$, rows sum to $$1$$) has $$\rho(P) = 1$$, because $$P \mathbf{1} = \mathbf{1}$$ and $$\lVert P \rVert_\infty = 1$$.

> **Markov chains.** If $$P$$ is the transition matrix of a chain on $$n$$ states, and $$\pi_t$$ is the row vector of state probabilities, then $$\pi_{t+1} = \pi_t P$$ and $$\pi_t = \pi_0 P^t$$. A **stationary distribution** is a probability vector $$\pi$$ with $$\pi P = \pi$$: a left eigenvector for eigenvalue $$1$$. If $$P$$ is primitive, Theorem 10(c) says $$P^t \to \mathbf{1} \pi$$: the chain forgets its starting point and converges to the unique stationary distribution at a geometric rate $$\lvert \lambda_2 \rvert^t$$, where $$\lambda_2$$ is the second-largest eigenvalue in modulus.
>
> *Example 8.* $$P = \begin{pmatrix} 0.9 & 0.1 \\ 0.5 & 0.5 \end{pmatrix}$$ (state 1: employed, state 2: unemployed). The eigenvalues are $$1$$ and $$\operatorname{tr} P - 1 = 0.4$$. The stationary distribution solves $$\pi_1 = 0.9 \pi_1 + 0.5 \pi_2$$, i.e. $$0.1 \pi_1 = 0.5 \pi_2$$, so $$\pi = (5/6, \; 1/6)$$: a long-run unemployment rate of $$16.7\%$$. The distribution approaches this at rate $$0.4^t$$.

### DeGroot learning on a network

There are $$n$$ agents. Agent $$i$$ holds belief $$x_i(t) \in \mathbb{R}$$ and at each date replaces it with a weighted average of her neighbours' beliefs, $$x_i(t+1) = \sum_j w_{ij} x_j(t)$$, where $$W = (w_{ij})$$ is a row-stochastic matrix ($$w_{ij}$$ is the weight $$i$$ puts on $$j$$; $$w_{ij} > 0$$ only along links of the network). Then $$x(t) = W^t x(0)$$.

> **Theorem 11 (DeGroot consensus).** If $$W$$ is primitive (the network is strongly connected and aperiodic, for instance because every agent puts positive weight on herself), then beliefs converge to a **consensus**:
>
> $$
> \lim_{t \to \infty} x(t) = \left( \sum_{j} \pi_j x_j(0) \right) \mathbf{1},
> $$
>
> where $$\pi$$ is the left Perron eigenvector ($$\pi W = \pi$$, $$\sum \pi_j = 1$$). The weight $$\pi_j$$ is agent $$j$$'s **social influence**; if $$w_{ij} = a_{ij} / d_i$$ for a symmetric network with weights $$a_{ij}$$ and weighted degrees $$d_i$$, it is proportional to $$j$$'s degree $$d_j$$. Convergence is geometric with rate $$\lvert \lambda_2(W) \rvert$$, so the second-largest eigenvalue measures how fast a society reaches consensus.
>
> *Proof.* By Theorem 10(c) with $$\rho = 1$$ and right eigenvector $$\mathbf{1}$$, $$W^t \to \mathbf{1} \pi$$. $$\blacksquare$$

> **Stubborn agents and persistent disagreement.** If each agent keeps an **anchor** (an initial belief or fixed prejudice) and puts weight $$1 - \lambda_i$$ on it, beliefs follow
>
> $$
> x(t+1) = \Lambda W x(t) + (I - \Lambda) x(0), \qquad \Lambda = \operatorname{diag}(\lambda_1, \dots, \lambda_n), \quad 0 \le \lambda_i < 1.
> $$
>
> This is the Friedkin–Johnsen model. The matrix $$\Lambda W$$ is nonnegative with row sums $$\lambda_i < 1$$, so $$\rho(\Lambda W) \le \max_i \lambda_i < 1$$ (row-sum norm), and by the Neumann series (Theorem 9) $$x(t)$$ converges to the unique steady state
>
> $$
> x^* = (I - \Lambda W)^{-1} (I - \Lambda)\, x(0).
> $$
>
> Unlike in the pure DeGroot model, $$x^*$$ is generally not a consensus: agents keep different opinions, and their differences depend on the network (through $$W$$) and on how strongly each is anchored (through $$\Lambda$$). With $$x^*$$ available in closed form, comparative statics such as "how does polarisation $$\sum_{i < j} (x_i^* - x_j^*)^2$$ change when a link is added?" become questions about the resolvent $$(I - \Lambda W)^{-1}$$.

---

## Exercises

1. Find the eigenvalues and eigenvectors of $$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$$, $$B = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$$ and $$C = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$$. Which are diagonalisable over $$\mathbb{R}$$? over $$\mathbb{C}$$?
2. Diagonalise $$A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 3 & 0 \\ 2 & -4 & 2 \end{pmatrix}$$ and compute $$A^{10}$$ in terms of $$P$$ and $$D$$.
3. Prove that if $$A$$ is invertible and $$A v = \lambda v$$ then $$\lambda \ne 0$$ and $$A^{-1} v = \lambda^{-1} v$$. Prove that the eigenvalues of $$A^2$$ are the squares of those of $$A$$ (with multiplicity), using Schur form.
4. Show that $$AB$$ and $$BA$$ have the same nonzero eigenvalues. (If $$ABv = \lambda v$$ with $$\lambda \ne 0$$ then $$B v \ne 0$$ and $$BA (Bv) = \lambda (B v)$$.)
5. Use Cayley–Hamilton to find $$A^{-1}$$ and $$A^3$$ in terms of $$I$$ and $$A$$ for $$A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$$.
6. Solve $$x_{t+1} = A x_t$$ with $$A = \begin{pmatrix} 0.5 & 0.2 \\ 0.1 & 0.4 \end{pmatrix}$$, $$x_0 = (1, 1)^T$$ in closed form. Is the system stable? Find the steady state of $$x_{t+1} = A x_t + (1, 1)^T$$.
7. Determine the type of the equilibrium of $$\dot x = A x$$ for $$A = \begin{pmatrix} 1 & 2 \\ 3 & 2 \end{pmatrix}$$, $$\begin{pmatrix} -1 & 2 \\ -2 & -1 \end{pmatrix}$$ and $$\begin{pmatrix} 0 & 1 \\ -4 & 0 \end{pmatrix}$$ using trace and determinant.
8. Show that the stationary distribution of $$P = \begin{pmatrix} 0.7 & 0.2 & 0.1 \\ 0.3 & 0.5 & 0.2 \\ 0.2 & 0.2 & 0.6 \end{pmatrix}$$ is found by solving $$\pi (P - I) = 0$$ together with $$\sum \pi_i = 1$$. Compute it and check that $$\pi P = \pi$$.
9. **Economics (DeGroot).** Three agents on a line with $$W = \begin{pmatrix} 0.5 & 0.5 & 0 \\ 0.25 & 0.5 & 0.25 \\ 0 & 0.5 & 0.5 \end{pmatrix}$$. Find $$\pi$$ and the consensus when $$x(0) = (0, 6, 12)^T$$. Who has the most influence and why?
10. **Economics (anchored beliefs).** In the Friedkin–Johnsen model with $$n = 2$$, $$W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$$, $$\Lambda = \lambda I$$, $$x(0) = (0, 1)^T$$, compute $$x^*$$ and show that the gap $$x_2^* - x_1^*$$ equals $$(1 - \lambda)/(1 + \lambda)$$. What happens as $$\lambda \to 1$$ and as $$\lambda \to 0$$?

*Hints.* (1) $$A$$: $$3, 1$$ with vectors $$(1,1), (1,-1)$$. $$B$$: single eigenvalue $$1$$, defective. $$C$$: $$\pm i$$, diagonalisable over $$\mathbb{C}$$ only. (4) For $$\lambda = 0$$ both are singular. (5) $$A^2 = A + I$$, so $$A^{-1} = A - I$$ and $$A^3 = 2A + I$$. (6) Eigenvalues $$0.6$$ and $$0.3$$ ($$\operatorname{tr} = 0.9$$, $$\det = 0.18$$); both inside the unit circle. (7) First: $$\det = -4 < 0$$, saddle. Second: $$\tau = -2$$, $$\Delta = 5$$, $$\tau^2 < 4 \Delta$$, stable spiral. Third: $$\tau = 0$$, $$\Delta = 4$$, centre. (9) $$\pi = (1/4, 1/2, 1/4)$$ and the consensus is $$0 \cdot \tfrac14 + 6 \cdot \tfrac12 + 12 \cdot \tfrac14 = 6$$; the middle agent has the most influence because she is connected to both others. (10) $$x^* = (I - \lambda W)^{-1} (1 - \lambda) x(0)$$ with $$(I - \lambda W)^{-1} = \frac{1}{1 - \lambda^2} \begin{pmatrix} 1 & \lambda \\ \lambda & 1 \end{pmatrix}$$.
