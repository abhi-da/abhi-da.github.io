---
layout: single
title: "Chapter 13. Convex Sets, Convex and Concave Functions"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "IV. Multivariable calculus and convexity"
toc: true
order: 15
---

Convexity is the property that turns a first-order condition into a global optimum, makes equilibria unique, and gives the separating-hyperplane arguments behind welfare theorems, duality and the Kuhn–Tucker theorem. This chapter builds the theory in the order: convex sets, separation, convex functions and their characterisations by derivatives, Jensen's inequality, quasi-concavity, and the alternative theorems (Farkas) that prove Kuhn–Tucker in Chapter 14.

**Books.** Rockafellar, *Convex Analysis*, Chapters 1 to 4 and 11; Boyd and Vandenberghe, *Convex Optimization*, Chapters 2 and 3 (free online); Takayama, *Mathematical Economics*, Chapter 1; Simon and Blume, *Mathematics for Economists*, Chapter 21; Sundaram, *A First Course in Optimization Theory*, Chapters 7 and 8; Mas-Colell, Whinston and Green, *Microeconomic Theory*, Appendix M.G.

*Prerequisites: Chapters 5, 9, 11 and 12.*

---

## 1. Convex sets

> **Definition 1.** A set $$C \subseteq \mathbb{R}^n$$ is **convex** if $$x, y \in C$$ and $$\lambda \in [0, 1]$$ imply $$\lambda x + (1 - \lambda) y \in C$$: the segment between any two points of $$C$$ lies in $$C$$.

Examples: subspaces; half-spaces $$\{x : p^T x \le c\}$$; balls; the budget set $$\{x \ge 0 : p^T x \le m\}$$; the simplex $$\Delta = \{x \ge 0 : \sum x_i = 1\}$$; and any intersection of convex sets (so polyhedra $$\{x : Ax \le b\}$$ are convex). A union of convex sets need not be convex. The image and preimage of a convex set under a linear map are convex.

> **Convex combinations and hulls.** A **convex combination** of $$x_1, \dots, x_k$$ is $$\sum \lambda_i x_i$$ with $$\lambda_i \ge 0$$, $$\sum \lambda_i = 1$$. A set is convex iff it contains all convex combinations of its points (induction on $$k$$). The **convex hull** $$\operatorname{conv}(S)$$ is the smallest convex set containing $$S$$, the set of all convex combinations of points of $$S$$.
>
> **Theorem 1 (Carathéodory).** If $$S \subseteq \mathbb{R}^n$$, every point of $$\operatorname{conv}(S)$$ is a convex combination of at most $$n + 1$$ points of $$S$$.
>
> *Proof.* Let $$x = \sum_{i=1}^k \lambda_i x_i$$ be a convex combination with $$k$$ minimal, all $$\lambda_i > 0$$, and suppose $$k > n + 1$$. The $$k - 1 > n$$ vectors $$x_i - x_1$$ are linearly dependent (Chapter 6): there are $$\mu_2, \dots, \mu_k$$, not all zero, with $$\sum_{i \ge 2} \mu_i (x_i - x_1) = 0$$. Put $$\mu_1 = - \sum_{i \ge 2} \mu_i$$; then $$\sum \mu_i x_i = 0$$, $$\sum \mu_i = 0$$, and some $$\mu_i > 0$$. For $$t = \min \{ \lambda_i / \mu_i : \mu_i > 0 \}$$, the weights $$\lambda_i - t \mu_i$$ are nonnegative, sum to $$1$$, represent the same $$x$$, and at least one is zero, contradicting minimality of $$k$$. $$\blacksquare$$

### Separation

> **Theorem 2 (projection onto a closed convex set).** Let $$C \subseteq \mathbb{R}^n$$ be nonempty, closed and convex, and $$z \notin C$$. There is a unique point $$c^* \in C$$ closest to $$z$$, and $$(z - c^*)^T (c - c^*) \le 0$$ for all $$c \in C$$.
>
> *Proof.* Existence: minimise $$\lVert z - c \rVert$$ over $$C \cap \bar B_R(z)$$ for $$R$$ large enough that this set is nonempty; it is compact, so the continuous function attains its minimum (Weierstrass, Chapter 5). Uniqueness: if $$c_1 \ne c_2$$ were both closest, the midpoint is in $$C$$ and, by the parallelogram law, strictly closer. The inequality: for $$c \in C$$ and $$t \in (0, 1]$$, $$c^* + t(c - c^*) \in C$$, so $$\lVert z - c^* - t (c - c^*) \rVert^2 \ge \lVert z - c^* \rVert^2$$. Expanding, $$-2t (z - c^*)^T (c - c^*) + t^2 \lVert c - c^* \rVert^2 \ge 0$$; divide by $$t$$ and let $$t \to 0$$. $$\blacksquare$$

> **Theorem 3 (strict separating hyperplane).** If $$C$$ is nonempty, closed and convex and $$z \notin C$$, there is $$p \ne 0$$ and $$\alpha$$ with $$p^T c \le \alpha < p^T z$$ for all $$c \in C$$.
>
> *Proof.* Take $$p = z - c^*$$ from Theorem 2. Then $$p^T c \le p^T c^*$$ for all $$c \in C$$, and $$p^T z = p^T c^* + \lVert p \rVert^2 > p^T c^*$$. Put $$\alpha = p^T c^*$$. $$\blacksquare$$

> **Theorem 4 (supporting and separating hyperplanes; statement).** (a) If $$C$$ is convex and $$z$$ is a boundary point of $$C$$ (or lies outside $$C$$), there is $$p \ne 0$$ with $$p^T c \le p^T z$$ for all $$c \in C$$. (b) If $$A$$ and $$B$$ are disjoint nonempty convex sets, there is $$p \ne 0$$ and $$\alpha$$ with $$p^T a \le \alpha \le p^T b$$ for all $$a \in A$$, $$b \in B$$.

(Part (a) follows from Theorem 3 by approximating $$z$$ from outside by points $$z_k \notin \bar C$$ and taking a limit of the normalised $$p_k$$ (they lie on the unit sphere, which is compact). Part (b) follows by applying (a) to the convex set $$A - B$$, which does not contain $$0$$.) These are the geometric heart of: the second welfare theorem (a Pareto optimum is supported by prices), the Kuhn–Tucker theorem, no-arbitrage pricing, and the existence of a minimax strategy in zero-sum games.

> **Example 1 (no arbitrage and state prices).** Let $$R$$ be the $$S \times J$$ payoff matrix of $$J$$ assets in $$S$$ states (Chapter 6). There is no arbitrage iff there is no portfolio $$\theta$$ with $$R \theta \ge 0$$, $$R\theta \ne 0$$ and price $$q^T \theta \le 0$$. Separating the cone of such payoffs from the positive orthant gives strictly positive **state prices** $$\pi \in \mathbb{R}^S_{++}$$ with $$q = R^T \pi$$: the fundamental theorem of asset pricing. We prove the tool it relies on, Farkas' lemma, in Section 5.

---

## 2. Convex and concave functions

> **Definition 2.** Let $$C$$ be a convex set. $$f : C \to \mathbb{R}$$ is **convex** if
>
> $$
> f(\lambda x + (1 - \lambda) y) \le \lambda f(x) + (1 - \lambda) f(y) \quad \text{for all } x, y \in C, \; \lambda \in [0, 1],
> $$
>
> **strictly convex** if the inequality is strict for $$x \ne y$$ and $$\lambda \in (0, 1)$$, and **concave** if $$-f$$ is convex.

Geometrically: the chord lies above the graph. Equivalent to this: the **epigraph** $$\{(x, t) : t \ge f(x)\}$$ is a convex set. Elementary facts (each follows from the definition):

* sums and nonnegative multiples of convex functions are convex; the **pointwise maximum** (or supremum) of convex functions is convex, e.g. $$\max\{f_1, f_2\}$$ and $$\lVert x \rVert = \sup_{\lVert u \rVert = 1} u^T x$$;
* if $$f$$ is convex and $$A$$ is linear, $$x \mapsto f(Ax + b)$$ is convex;
* if $$f$$ is convex and $$g$$ is convex and **nondecreasing** (one variable), then $$g \circ f$$ is convex;
* every **norm** is convex (triangle inequality and homogeneity);
* the **sublevel set** $$\{x : f(x) \le c\}$$ of a convex function is convex. (The converse is false; see quasi-convexity below.)

### Characterisations by derivatives

> **Theorem 5 (first-order characterisation).** Let $$f : U \to \mathbb{R}$$ be differentiable on an open convex $$U$$. Then $$f$$ is convex iff
>
> $$
> f(y) \ge f(x) + \nabla f(x)^T (y - x) \quad \text{for all } x, y \in U,
> $$
>
> i.e. the graph lies above every tangent plane. It is strictly convex iff the inequality is strict for $$y \ne x$$.
>
> *Proof.* ($$\Rightarrow$$) For $$t \in (0, 1)$$, convexity gives $$f(x + t(y - x)) \le (1 - t) f(x) + t f(y)$$, so $$[f(x + t(y - x)) - f(x)] / t \le f(y) - f(x)$$. Let $$t \to 0$$: the left side tends to $$\nabla f(x)^T (y - x)$$. ($$\Leftarrow$$) Let $$z = \lambda x + (1 - \lambda) y$$. Apply the inequality at $$z$$ twice: $$f(x) \ge f(z) + \nabla f(z)^T (x - z)$$ and $$f(y) \ge f(z) + \nabla f(z)^T (y - z)$$. Multiply the first by $$\lambda$$, the second by $$1 - \lambda$$ and add; since $$\lambda (x - z) + (1 - \lambda)(y - z) = 0$$, we get $$\lambda f(x) + (1 - \lambda) f(y) \ge f(z)$$. $$\blacksquare$$

> **Corollary 6 (the key fact for optimisation).** If $$f$$ is convex and differentiable and $$\nabla f(x^*) = 0$$, then $$x^*$$ is a **global** minimum of $$f$$. (Put $$x = x^*$$ in Theorem 5: $$f(y) \ge f(x^*)$$.) If $$f$$ is strictly convex, the minimiser is unique.

> **Theorem 7 (second-order characterisation).** Let $$f : U \to \mathbb{R}$$ be $$C^2$$ on an open convex $$U$$. Then $$f$$ is convex iff its Hessian $$Hf(x)$$ is positive semidefinite for every $$x \in U$$. If $$Hf(x)$$ is positive definite for every $$x$$, then $$f$$ is strictly convex. (The converse for strict convexity fails: $$x^4$$ is strictly convex with $$f''(0) = 0$$.)
>
> *Proof.* Fix $$x, y \in U$$ and put $$\varphi(t) = f(x + t(y - x))$$, so that $$\varphi''(t) = (y - x)^T Hf(x + t(y-x)) (y - x)$$ (Chapter 12). $$f$$ is convex iff every such one-variable function $$\varphi$$ is convex, iff $$\varphi'' \ge 0$$ for all $$x, y$$, iff $$h^T Hf(z) h \ge 0$$ for all $$z$$ and $$h$$. For the strict statement, $$\varphi'' > 0$$ implies $$\varphi$$ strictly convex. $$\blacksquare$$

Combining with Chapter 11: $$f$$ is convex iff all eigenvalues of its Hessian are $$\ge 0$$ everywhere, and Sylvester's criterion gives a computable test.

> **Example 2.** (a) $$f(x, y) = x^2 + xy + y^2$$: $$H = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$$ is positive definite, so $$f$$ is strictly convex. (b) $$f(x, y) = x^{1/2} y^{1/2}$$ on $$\mathbb{R}^2_{++}$$: $$f_{xx} = - \tfrac14 x^{-3/2} y^{1/2}$$, $$f_{yy} = - \tfrac14 x^{1/2} y^{-3/2}$$, $$f_{xy} = \tfrac14 x^{-1/2} y^{-1/2}$$; $$f_{xx} < 0$$ and $$f_{xx} f_{yy} - f_{xy}^2 = \tfrac1{16} x^{-1} y^{-1} - \tfrac1{16} x^{-1} y^{-1} = 0$$. So $$H$$ is negative semidefinite (and singular): $$f$$ is concave, not strictly (it is linear along rays, being homogeneous of degree one). (c) $$f(x, y) = x^a y^b$$ with $$a, b > 0$$ is concave on $$\mathbb{R}^2_{++}$$ iff $$a + b \le 1$$: the determinant of the Hessian is $$a b x^{2a - 2} y^{2b - 2} (1 - a - b)$$. (d) $$\log \det A$$ is concave on positive definite matrices, and the log-sum-exp function $$\log \sum e^{x_i}$$ is convex.

### Jensen's inequality

> **Theorem 8 (Jensen).** If $$f$$ is convex on a convex set $$C$$, and $$x_1, \dots, x_k \in C$$, $$\lambda_i \ge 0$$ with $$\sum \lambda_i = 1$$, then $$f(\sum \lambda_i x_i) \le \sum \lambda_i f(x_i)$$. For a random variable $$X$$ with finite mean, $$f(E[X]) \le E[f(X)]$$; the inequality is reversed for concave $$f$$.
>
> *Proof (finite case, induction on $$k$$).* The case $$k = 2$$ is the definition. If true for $$k - 1$$, write $$\sum_{i=1}^k \lambda_i x_i = \lambda_k x_k + (1 - \lambda_k) \sum_{i < k} \frac{\lambda_i}{1 - \lambda_k} x_i$$ (for $$\lambda_k < 1$$), apply the definition, then the induction hypothesis to the inner convex combination. For general $$X$$, use Theorem 5 at the point $$x_0 = E[X]$$: $$f(X) \ge f(x_0) + g (X - x_0)$$ with $$g$$ a (sub)gradient, and take expectations: $$E[f(X)] \ge f(x_0)$$. $$\blacksquare$$

Jensen's inequality is the source of risk aversion (concave $$u$$ gives $$E[u(X)] \le u(E[X])$$, so a risk-averse agent prefers the expected value for sure), of the arithmetic–geometric mean inequality (apply to $$-\log$$), of the nonnegativity of Kullback–Leibler divergence, and of many bias results (for example $$E[\log X] < \log E[X]$$, so a log-linearised model has a different mean from the level model).

> **Example 3 (AM–GM).** Since $$-\log$$ is convex, $$-\log\big(\tfrac1n \sum x_i\big) \le - \tfrac1n \sum \log x_i$$, so $$\tfrac1n \sum x_i \ge \big(\prod x_i\big)^{1/n}$$.

### Minima of convex functions

Let $$f$$ be convex. Then: any local minimum is global (Corollary 6 or directly: if $$f(y) < f(x)$$ then points $$x + t(y - x)$$ with small $$t$$ have $$f \le (1 - t) f(x) + t f(y) < f(x)$$); the set of minimisers is convex; and a strictly convex function has at most one minimiser. Dually, a **concave** function has the same properties for maxima, which is why we assume concave utility and concave production functions.

---

## 3. Quasi-concavity

Utility functions are only meaningful up to increasing transformations, so the right condition on preferences is invariant under such transformations. Concavity is not; quasi-concavity is.

> **Definition 3.** $$f : C \to \mathbb{R}$$ on a convex set is **quasi-concave** if for all $$x, y \in C$$ and $$\lambda \in [0,1]$$, $$f(\lambda x + (1-\lambda) y) \ge \min\{f(x), f(y)\}$$. Equivalently every **upper level set** $$\{x \in C : f(x) \ge c\}$$ is convex. It is **quasi-convex** if $$-f$$ is quasi-concave (every lower level set is convex). **Strictly** quasi-concave if the inequality is strict for $$x \ne y$$, $$\lambda \in (0, 1)$$.

Quasi-concavity of utility is exactly convexity of preferences: the set of bundles at least as good as $$x$$ is convex ("averages are preferred to extremes"). Facts:

* Every concave function is quasi-concave (since $$f(z) \ge \lambda f(x) + (1-\lambda) f(y) \ge \min$$). The converse fails: $$f(x) = x^3$$ is quasi-concave and quasi-convex (monotone) but not concave on $$\mathbb{R}$$; and $$f(x, y) = x y$$ on $$\mathbb{R}^2_+$$ is quasi-concave but not concave.
* If $$f$$ is quasi-concave and $$g$$ is increasing, $$g \circ f$$ is quasi-concave. So $$\log(xy) = \log x + \log y$$ (concave) and $$xy$$ share their level sets and both are quasi-concave.
* A strictly quasi-concave function has a unique maximiser on a convex set. A quasi-concave function can have a flat spot or a stationary point that is not a maximum (for example $$x^3$$ at $$0$$), so **$$\nabla f(x^*) = 0$$ is not sufficient for a maximum**; one needs, e.g., $$\nabla f(x^*) \ne 0$$ in the constrained problem together with the Kuhn–Tucker conditions (Arrow–Enthoven).

> **Theorem 9 (differentiable test).** A differentiable $$f$$ is quasi-concave iff $$f(y) \ge f(x)$$ implies $$\nabla f(x)^T (y - x) \ge 0$$. If $$f$$ is $$C^2$$ and quasi-concave, then $$h^T Hf(x) h \le 0$$ for every $$h$$ with $$\nabla f(x)^T h = 0$$ (the Hessian is negative semidefinite on the tangent space). Conversely, if $$Hf(x)$$ is negative definite on the tangent space for every $$x$$ with $$\nabla f(x) \ne 0$$, $$f$$ is quasi-concave on the region. For two variables, with the **bordered Hessian** $$\bar H = \begin{pmatrix} 0 & f_x & f_y \\ f_x & f_{xx} & f_{xy} \\ f_y & f_{xy} & f_{yy} \end{pmatrix}$$, the condition is $$\det \bar H \ge 0$$ (Arrow–Enthoven, Chapter 14).

> **Example 4.** For $$f = x y$$ on $$\mathbb{R}^2_{++}$$: $$\bar H = \begin{pmatrix} 0 & y & x \\ y & 0 & 1 \\ x & 1 & 0 \end{pmatrix}$$, and $$\det \bar H = 0 - y(0 - x) + x (y - 0) = 2 x y > 0$$. So it is quasi-concave (strictly so), as the convex hyperbolic indifference curves $$y = c/x$$ suggest, though $$H = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$$ is indefinite so $$f$$ is not concave.

---

## 4. Concave programming and subgradients

For a convex but non-differentiable $$f$$ (such as $$\lvert x \rvert$$ or a maximum of linear functions), a vector $$g$$ is a **subgradient** at $$x$$ if $$f(y) \ge f(x) + g^T (y - x)$$ for all $$y$$; the set of subgradients is the **subdifferential** $$\partial f(x)$$. At a point where $$f$$ is differentiable $$\partial f(x) = \{\nabla f(x)\}$$; for $$f(x) = \lvert x \rvert$$, $$\partial f(0) = [-1, 1]$$. A point $$x^*$$ minimises a convex $$f$$ iff $$0 \in \partial f(x^*)$$. Every convex function on an open set has a nonempty subdifferential at each interior point (by supporting hyperplane, Theorem 4a, applied to the epigraph). This gives the first-order conditions of quantile regression, LASSO ($$\ell_1$$ penalty) and the pricing kernel in arbitrage theory.

> **Example 5 (LASSO in one variable).** Minimise $$\tfrac12 (b - z)^2 + \lambda \lvert b \rvert$$. The condition $$0 \in \partial$$ reads $$b - z + \lambda s = 0$$ with $$s = \operatorname{sign}(b)$$ if $$b \ne 0$$ and $$s \in [-1, 1]$$ if $$b = 0$$. So $$b = z - \lambda$$ if $$z > \lambda$$, $$b = z + \lambda$$ if $$z < -\lambda$$ and $$b = 0$$ if $$\lvert z \rvert \le \lambda$$: **soft thresholding**. Small coefficients are set exactly to zero, which is why LASSO selects variables.

---

## 5. Theorems of the alternative

> **Theorem 10 (Farkas' lemma).** Let $$A$$ be an $$m \times n$$ matrix and $$b \in \mathbb{R}^m$$. Exactly one of the following holds:
>
> (I) there is $$x \ge 0$$ with $$A x = b$$;
>
> (II) there is $$y \in \mathbb{R}^m$$ with $$A^T y \ge 0$$ and $$b^T y < 0$$.
>
> *Proof.* Both cannot hold: if $$Ax = b$$ with $$x \ge 0$$ and $$A^T y \ge 0$$ then $$b^T y = x^T A^T y \ge 0$$. Suppose (I) fails. The set $$K = \{A x : x \ge 0\}$$ is the **cone generated by the columns** of $$A$$; it is convex, and it is closed (a finitely generated cone is closed: by Carathéodory for cones it is a finite union of cones generated by linearly independent columns, each of which is closed as the image of the orthant under an injective linear map). Since $$b \notin K$$, Theorem 3 gives $$y$$ and $$\alpha$$ with $$y^T k \le \alpha < y^T b$$ for all $$k \in K$$. As $$0 \in K$$, $$\alpha \ge 0$$; and since $$K$$ is a cone, $$y^T k \le \alpha$$ for all $$k \in K$$ forces $$y^T k \le 0$$ (otherwise scale $$k$$ up). So $$y^T A x \le 0$$ for all $$x \ge 0$$, i.e. $$A^T y \le 0$$, and $$y^T b > \alpha \ge 0$$. Replacing $$y$$ by $$-y$$ gives (II). $$\blacksquare$$

*Interpretation.* Either $$b$$ is a nonnegative combination of the columns of $$A$$, or there is a hyperplane (normal $$y$$) with all columns on one side and $$b$$ strictly on the other. In asset pricing, columns are asset payoffs and (I) says a payoff $$b$$ is attainable with a nonnegative portfolio; in linear programming (II) is the certificate of infeasibility; in Chapter 14, with $$b = \nabla f(x^*)$$ and the columns the gradients of the binding constraints, Farkas gives the Kuhn–Tucker multipliers. A close relative is the **Gordan/Stiemke** alternative: either $$A x = 0$$ has a solution $$x > 0$$, or $$A^T y \ge 0$$, $$A^T y \ne 0$$ for some $$y$$ (the exercises prove a similar variant), which gives the fundamental theorem of asset pricing.

---

## Exercises

1. Prove that the intersection of convex sets is convex, and that the closure and the interior of a convex set are convex. Give an example of two convex sets whose union is not convex.
2. Is $$\{(x, y) : y \ge x^2\}$$ convex? Is $$\{(x, y) : y \le x^2\}$$? Is $$\{(x, y) \in \mathbb{R}^2_{++} : xy \ge 1\}$$?
3. Find the point of $$C = \{x : x_1 + x_2 \le 1\}$$ in $$\mathbb{R}^2$$ closest to $$z = (2, 2)$$ and a hyperplane separating $$z$$ from $$C$$.
4. Determine for which parameter values the following are convex, concave or neither: (a) $$f(x, y) = x^2 - 2xy + y^2$$; (b) $$f(x, y) = e^{x + y}$$; (c) $$f(x, y) = \sqrt{x^2 + y^2}$$; (d) $$f(x, y, z) = x^2 + 2y^2 + z^2 - 2xy - 2yz$$.
5. Prove that a differentiable function on an interval is convex iff its derivative is nondecreasing, and use Theorem 5 to prove that $$e^x \ge 1 + x$$ and $$\log x \le x - 1$$.
6. Use Jensen's inequality to show that for positive numbers $$a_i$$ and weights $$w_i$$, $$\left(\sum w_i a_i\right)\left(\sum w_i / a_i\right) \ge 1$$, and that $$E[X^2] \ge (E[X])^2$$.
7. Show that $$f(x, y) = x^a y^b$$ is quasi-concave on $$\mathbb{R}^2_{++}$$ for all $$a, b > 0$$ although it is concave only if $$a + b \le 1$$.
8. Show that the CES function $$f(x, y) = (x^\rho + y^\rho)^{1/\rho}$$ is concave for $$\rho \in (0, 1]$$ and convex for $$\rho \ge 1$$ on $$\mathbb{R}^2_+$$ (hint: Minkowski's inequality, or compute the Hessian on the diagonal and use homogeneity).
9. Use Farkas' lemma to prove: either there is $$x \ge 0$$ with $$A x \le b$$, or there is $$y \ge 0$$ with $$A^T y \ge 0$$ and $$b^T y < 0$$ (Hint: write $$A x + s = b$$ with slack $$s \ge 0$$ and apply the lemma to $$[A \; I]$$.)
10. **Economics.** An agent with strictly concave Bernoulli utility $$u$$ faces a lottery $$X$$ with mean $$\mu$$. Define the certainty equivalent $$c$$ by $$u(c) = E[u(X)]$$. Use Jensen to show $$c < \mu$$ (risk premium is positive) and compute $$c$$ for $$u = \sqrt{x}$$ and $$X \in \{4, 16\}$$ each with probability $$1/2$$.
11. **Economics.** Show that if production $$f$$ is concave, then the set of feasible input–output pairs $$\{(x, y) : y \le f(x)\}$$ is convex, and that the cost function $$c(w, y) = \min\{ w^T x : f(x) \ge y \}$$ is concave in the price vector $$w$$ (as a minimum of linear functions of $$w$$).

*Hints.* (2) First: convex (epigraph of a convex function). Second: not convex. Third: convex, because $$y \ge 1/x$$ and $$1/x$$ is convex. (3) The nearest point is the projection onto the half-space: $$c^* = z - \frac{(z_1 + z_2 - 1)}{2} (1, 1) = (0.5, 0.5)$$; $$p = (1, 1)$$, $$\alpha = 1 < p^T z = 4$$. (4) (a) $$H = \begin{pmatrix} 2 & -2 \\ -2 & 2 \end{pmatrix}$$, eigenvalues $$4, 0$$: convex, not strictly. (b) Convex (a nondecreasing convex function of a linear function). (c) A norm: convex. (d) $$H = \begin{pmatrix} 2 & -2 & 0 \\ -2 & 4 & -2 \\ 0 & -2 & 2 \end{pmatrix}$$: $$D_1 = 2$$, $$D_2 = 4$$, $$D_3 = 2(8 - 4) - 2 \cdot 4 = 0$$, so positive semidefinite: convex. (6) Apply Jensen to the convex function $$1/a$$. (7) $$\log f = a \log x + b \log y$$ is concave, and $$f$$ is an increasing transformation of it. (10) $$E[\sqrt X] = (2 + 4)/2 = 3$$, so $$c = 9 < \mu = 10$$; risk premium $$1$$.
