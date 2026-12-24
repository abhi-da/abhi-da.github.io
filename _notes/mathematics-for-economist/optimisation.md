---
layout: single
title: "Chapter 14. Constrained Optimisation: Lagrange, Kuhn–Tucker and Comparative Statics"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "V. Optimisation"
toc: true
order: 16
---

Almost every model in economics is an optimisation problem with constraints: a consumer maximises utility subject to a budget, a firm minimises cost subject to an output target, a planner maximises welfare subject to resources. This chapter develops the theory in the order that it is used: existence of a solution (Weierstrass), equality constraints (Lagrange), inequality constraints (Kuhn–Tucker), sufficiency under convexity, second-order conditions, and then what happens to the solution when parameters change (the envelope theorem, Berge's maximum theorem, comparative statics).

**Books.** Sundaram, *A First Course in Optimization Theory*, Chapters 3 to 9 (the main reference for this chapter); Simon and Blume, *Mathematics for Economists*, Chapters 18, 19 and 22; Takayama, *Mathematical Economics*, Chapter 1; Mas-Colell, Whinston and Green, *Microeconomic Theory*, Appendix M.K; Boyd and Vandenberghe, *Convex Optimization*, Chapter 5; Milgrom and Segal (2002), "Envelope theorems for arbitrary choice sets", *Econometrica*; Aliprantis and Border, *Infinite Dimensional Analysis*, Chapter 17 (Berge).

*Prerequisites: Chapters 5, 11, 12 and 13.*

---

## 1. The problem and existence of a solution

A **constrained optimisation problem** is

$$
\max_{x \in D} f(x), \qquad D = \{x \in U : g_i(x) \le 0, \; i = 1, \dots, m; \; h_j(x) = 0, \; j = 1, \dots, l\},
$$

with objective $$f$$ and constraint set $$D$$ (the **feasible set**). A minimisation problem is the same with $$f$$ replaced by $$-f$$.

> **Theorem 1 (Weierstrass).** If $$D \subseteq \mathbb{R}^n$$ is nonempty and compact and $$f : D \to \mathbb{R}$$ is continuous, then $$f$$ attains a maximum and a minimum on $$D$$. (Chapter 5.)

Existence is the first thing to check: first-order conditions are only necessary conditions for a solution, and are meaningless if none exists. Compactness of the budget set $$\{x \ge 0 : p^T x \le m\}$$ needs $$p \gg 0$$ and is the reason for the assumption that all prices are strictly positive. For problems on unbounded sets, show that the objective is **coercive** ($$f(x) \to -\infty$$ as $$\lVert x \rVert \to \infty$$) so that one may restrict to a compact set.

---

## 2. Equality constraints: the Lagrange theorem

Consider $$\max f(x)$$ subject to $$h(x) = 0$$, where $$h : U \to \mathbb{R}^l$$ with $$l < n$$.

> **Theorem 2 (Lagrange).** Let $$f$$ and $$h$$ be $$C^1$$ on an open set $$U$$ and suppose $$x^*$$ is a local maximum of $$f$$ on $$\{h = 0\}$$ at which the **constraint qualification** holds: the Jacobian $$Dh(x^*)$$ has full row rank $$l$$. Then there is a vector $$\lambda^* \in \mathbb{R}^l$$ (the **Lagrange multipliers**) such that
>
> $$
> \nabla f(x^*) = \sum_{j=1}^l \lambda_j^* \nabla h_j(x^*), \qquad h(x^*) = 0.
> $$
>
> Equivalently, $$(x^*, \lambda^*)$$ is a critical point of the **Lagrangian** $$\mathcal L(x, \lambda) = f(x) - \lambda^T h(x)$$.
>
> *Proof.* Full row rank lets us (after renumbering the variables) split $$x = (u, v)$$ with $$u \in \mathbb{R}^{n - l}$$, $$v \in \mathbb{R}^l$$ and $$D_v h(x^*)$$ invertible. By the implicit function theorem (Chapter 12), near $$x^*$$ the constraint set is the graph $$v = \phi(u)$$ of a $$C^1$$ function with $$D\phi = - (D_v h)^{-1} D_u h$$. Then $$u^*$$ is an unconstrained local maximum of $$F(u) = f(u, \phi(u))$$, so $$0 = DF(u^*) = D_u f + D_v f \, D\phi = D_u f - D_v f (D_v h)^{-1} D_u h$$. Define $$\lambda^{*T} = D_v f (D_v h)^{-1}$$ (a row vector). Then $$D_v f = \lambda^{*T} D_v h$$ by definition, and the previous display says $$D_u f = \lambda^{*T} D_u h$$. Together: $$Df = \lambda^{*T} Dh$$. $$\blacksquare$$

*Geometry.* At the optimum, $$\nabla f$$ is orthogonal to the tangent space of the constraint set, hence lies in the span of the constraint gradients. For one constraint, the level curve of $$f$$ is tangent to the constraint curve.

> **Why the constraint qualification matters.** Maximise $$f(x, y) = -y$$ (equivalently minimise $$y$$) subject to $$h(x, y) = y^3 - x^2 = 0$$. The feasible set is a cusp with minimum $$y = 0$$ at the origin, where $$\nabla h(0, 0) = (0, 0)$$ and $$\nabla f = (0, -1)$$. There is no $$\lambda$$ with $$\nabla f = \lambda \nabla h = 0$$: Lagrange's conditions fail at the solution because $$Dh$$ has rank $$0$$ there.

> **Example 1 (consumer's problem).** $$\max x y$$ subject to $$p_x x + p_y y = m$$ with $$p_x, p_y, m > 0$$. The feasible set (a segment, intersected with $$x, y \ge 0$$) is compact and $$u = xy$$ is continuous, so a maximum exists; it has $$x, y > 0$$ since $$u = 0$$ on the axes. The constraint gradient $$(p_x, p_y) \ne 0$$, so the qualification holds. Conditions: $$y = \lambda p_x$$, $$x = \lambda p_y$$, $$p_x x + p_y y = m$$. Dividing the first two, $$y / x = p_x / p_y$$ (the tangency: MRS equals price ratio). Substituting $$p_y y = p_x x$$ in the budget: $$2 p_x x = m$$, so
>
> $$
> x^* = \frac{m}{2 p_x}, \qquad y^* = \frac{m}{2 p_y}, \qquad \lambda^* = \frac{m}{2 p_x p_y}.
> $$
>
> **The multiplier is the shadow price:** $$V(m) = x^* y^* = m^2 / (4 p_x p_y)$$ and $$dV/dm = m / (2 p_x p_y) = \lambda^*$$. The extra utility from one more unit of income is $$\lambda^*$$ (Theorem 7).

---

## 3. Inequality constraints: the Kuhn–Tucker theorem

Now consider

$$
\max_{x} f(x) \quad \text{subject to} \quad g_i(x) \le 0, \quad i = 1, \dots, m,
$$

with $$f, g_i$$ of class $$C^1$$ (equality constraints can be added as before). A constraint is **binding** (active) at $$x$$ if $$g_i(x) = 0$$. Let $$I(x) = \{i : g_i(x) = 0\}$$.

> **Definition 1 (constraint qualification, Arrow–Hurwicz–Uzawa / LICQ).** The gradients $$\nabla g_i(x^*)$$, $$i \in I(x^*)$$, of the binding constraints are linearly independent.

> **Theorem 3 (Kuhn–Tucker necessary conditions).** If $$x^*$$ is a local maximum and the constraint qualification holds at $$x^*$$, there are multipliers $$\mu_1, \dots, \mu_m$$ with
>
> $$
> \nabla f(x^*) = \sum_{i=1}^m \mu_i \nabla g_i(x^*), \qquad \mu_i \ge 0, \quad g_i(x^*) \le 0, \quad \mu_i \, g_i(x^*) = 0 \;\; \text{for all } i.
> $$
>
> The last condition is **complementary slackness**: if a constraint is slack its multiplier is zero, and a positive multiplier means the constraint binds.
>
> *Proof.* Consider a feasible direction $$d$$ from $$x^*$$ with $$\nabla g_i(x^*)^T d \le 0$$ for $$i \in I(x^*)$$ (we state without proof, from the constraint qualification, that every such $$d$$ is tangent to a feasible curve). At a local maximum $$\nabla f(x^*)^T d \le 0$$ for all such $$d$$. Let $$a_i = \nabla g_i(x^*)$$ for $$i \in I$$ and $$b = \nabla f(x^*)$$, and let $$A$$ be the matrix with columns $$a_i$$. Alternative (II) of Farkas' lemma (Chapter 13) says that some $$y$$ has $$A^T y \ge 0$$ and $$b^T y < 0$$. Put $$d = -y$$: then $$a_i^T d \le 0$$ for all $$i \in I$$ and $$b^T d > 0$$, which contradicts the statement above. So (II) fails, and alternative (I) holds: $$b = \sum_{i \in I} \mu_i a_i$$ with $$\mu_i \ge 0$$. Set $$\mu_i = 0$$ for slack constraints. $$\blacksquare$$

The sign of the multipliers is what distinguishes this from the Lagrange theorem: for a maximisation with constraints $$g_i \le 0$$, relaxing a constraint cannot hurt, so multipliers are nonnegative. In the Lagrangian form $$\mathcal L(x, \mu) = f(x) - \sum \mu_i g_i(x)$$ the conditions are $$\nabla_x \mathcal L = 0$$, $$\mu \ge 0$$, $$g \le 0$$, $$\mu^T g = 0$$.

> **Theorem 4 (sufficiency under concavity).** Suppose $$f$$ is concave and each $$g_i$$ is convex (so that the feasible set is convex), all $$C^1$$. If $$(x^*, \mu^*)$$ satisfies the Kuhn–Tucker conditions, then $$x^*$$ is a **global** maximum of $$f$$ on the feasible set.
>
> *Proof.* For any feasible $$x$$: by concavity of $$f$$ (Theorem 5, Chapter 13), $$f(x) \le f(x^*) + \nabla f(x^*)^T (x - x^*) = f(x^*) + \sum \mu_i^* \nabla g_i(x^*)^T (x - x^*)$$. By convexity of $$g_i$$, $$\nabla g_i(x^*)^T (x - x^*) \le g_i(x) - g_i(x^*)$$. Since $$\mu_i^* \ge 0$$, $$f(x) \le f(x^*) + \sum \mu_i^* (g_i(x) - g_i(x^*)) = f(x^*) + \sum \mu_i^* g_i(x) \le f(x^*)$$, using complementary slackness $$\mu_i^* g_i(x^*) = 0$$ and $$g_i(x) \le 0$$. $$\blacksquare$$

For convex problems the conditions are therefore necessary (given a constraint qualification; for convex problems the simple **Slater condition**, that some $$x$$ has $$g_i(x) < 0$$ for all $$i$$, suffices) and sufficient. For a quasi-concave objective one needs the extra condition $$\nabla f(x^*) \ne 0$$ (Arrow–Enthoven).

> **Procedure.** (1) Check existence (compactness). (2) Check the constraint qualification, and note any points where it fails: they are also candidates. (3) Find all points satisfying the Kuhn–Tucker conditions by cases on which constraints bind. (4) Compare the values of $$f$$ at the candidates, or use concavity (Theorem 4).

> **Example 2 (consumer with non-negativity constraints).** $$\max \; \sqrt x + y$$ subject to $$p_x x + y \le m$$, $$x \ge 0$$, $$y \ge 0$$, with $$p_x, m > 0$$ (quasi-linear utility, price of $$y$$ is one). Constraints: $$g_1 = p_x x + y - m \le 0$$, $$g_2 = -x \le 0$$, $$g_3 = -y \le 0$$. The objective is concave and the constraints are linear (convex), so the conditions are necessary and sufficient. Write the Lagrangian $$\mathcal L = \sqrt x + y - \mu_1 (p_x x + y - m) + \mu_2 x + \mu_3 y$$ (signs chosen so that $$\mu_2, \mu_3 \ge 0$$ are multipliers for $$x \ge 0$$, $$y \ge 0$$). First-order conditions: $$\tfrac{1}{2 \sqrt x} - \mu_1 p_x + \mu_2 = 0$$ and $$1 - \mu_1 + \mu_3 = 0$$. Since $$\sqrt x$$ has infinite slope at $$0$$, $$x > 0$$, so $$\mu_2 = 0$$. The budget binds (utility is strictly increasing). Case $$y > 0$$: then $$\mu_3 = 0$$, so $$\mu_1 = 1$$ and $$\tfrac1{2\sqrt x} = p_x$$, giving $$x = 1/(4 p_x^2)$$ and $$y = m - 1/(4 p_x)$$, which requires $$m > 1/(4 p_x)$$. Case $$y = 0$$: then $$x = m / p_x$$ and $$\mu_1 = 1 + \mu_3 \ge 1$$ with $$\mu_1 = 1/(2 p_x \sqrt x) \ge 1$$, which holds iff $$x \le 1/(4 p_x^2)$$, i.e. $$m \le 1/(4 p_x)$$. So demand is
>
> $$
> x^* = \begin{cases} m / p_x & m \le 1/(4 p_x) \\ 1/(4 p_x^2) & m > 1/(4 p_x) \end{cases}
> $$
>
> with all extra income spent on $$y$$ above the threshold. The corner solution for low income is exactly the complementary-slackness case $$\mu_3 > 0$$.

> **Example 3 (cost minimisation).** $$\min w_1 x_1 + w_2 x_2$$ subject to $$x_1^{1/2} x_2^{1/2} \ge y$$, $$w \gg 0$$. Write as a maximisation of $$-w^T x$$ with $$g(x) = y - \sqrt{x_1 x_2} \le 0$$ ($$g$$ is convex since $$\sqrt{x_1 x_2}$$ is concave). With multiplier $$\mu > 0$$: $$w_i = \mu \cdot \tfrac12 x_i^{-1} \sqrt{x_1 x_2}$$ (derivative of $$\sqrt{x_1 x_2}$$ with respect to $$x_i$$ times $$\mu$$), so $$w_1 / w_2 = x_2 / x_1$$. With $$\sqrt{x_1 x_2} = y$$: $$x_1 = y \sqrt{w_2 / w_1}$$, $$x_2 = y \sqrt{w_1 / w_2}$$. The minimum cost is $$c(w, y) = 2 y \sqrt{w_1 w_2}$$ and the multiplier is marginal cost $$\partial c / \partial y = 2 \sqrt{w_1 w_2}$$.

---

## 4. Second-order conditions

Let $$x^*$$ satisfy the first-order conditions with multipliers $$\lambda^*$$ for $$m$$ binding equality-type constraints $$h(x) = 0$$ (inequality constraints binding with positive multipliers are treated as equalities). Let $$\mathcal H = H_x \mathcal L(x^*, \lambda^*) = Hf(x^*) - \sum \lambda_j^* Hh_j(x^*)$$ be the Hessian of the Lagrangian and $$T = \{ d : Dh(x^*) d = 0 \}$$ the tangent space of the constraints.

> **Theorem 5.** (a) *Necessary:* if $$x^*$$ is a local maximum, then $$d^T \mathcal H d \le 0$$ for all $$d \in T$$. (b) *Sufficient:* if $$d^T \mathcal H d < 0$$ for all nonzero $$d \in T$$, then $$x^*$$ is a strict local maximum. (For a minimum reverse the inequalities.)
>
> *Proof of (b), sketch.* Along any feasible curve $$x(t)$$ through $$x^*$$ the function $$\mathcal L$$ equals $$f$$ (since $$h = 0$$), and $$\frac{d^2}{dt^2} f(x(t)) = x'^T \mathcal H x' + \nabla_x \mathcal L^T x'' = x'^T \mathcal H x'$$ at $$x^*$$ because $$\nabla_x \mathcal L = 0$$ there. Negative definiteness on $$T$$ makes this negative. $$\blacksquare$$

The quadratic form is only tested on the tangent space $$T$$. This is checked by the **bordered Hessian** test: with $$l$$ constraints and $$n$$ variables, form the $$(n + l) \times (n + l)$$ bordered matrix $$\bar H = \begin{pmatrix} 0 & Dh \\ Dh^T & \mathcal H \end{pmatrix}$$; if the last $$n - l$$ leading principal minors of $$\bar H$$ (orders $$2l + 1$$ to $$n + l$$) alternate in sign, starting with the sign of $$(-1)^{l+1}$$, then $$x^*$$ is a strict local maximum; if all have sign $$(-1)^l$$, a strict local minimum. For $$n = 2$$, $$l = 1$$ this is the condition $$\det \bar H > 0$$ for a maximum (Chapter 11), and it is checked in Exercise 9.

> **Example 4.** In Example 1, $$\mathcal L = xy - \lambda (p_x x + p_y y - m)$$, $$\mathcal H = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$$ (indefinite on $$\mathbb{R}^2$$). The tangent space is spanned by $$d = (p_y, -p_x)$$, and $$d^T \mathcal H d = 2 d_1 d_2 = - 2 p_x p_y < 0$$. So the second-order sufficient condition holds. The bordered Hessian is $$\begin{pmatrix} 0 & p_x & p_y \\ p_x & 0 & 1 \\ p_y & 1 & 0 \end{pmatrix}$$ with determinant $$2 p_x p_y > 0$$, agreeing.

---

## 5. Value functions and the envelope theorem

Let the problem depend on parameters $$\alpha$$ (prices, income, technology): $$V(\alpha) = \max_x \{ f(x, \alpha) : g(x, \alpha) \le 0 \}$$ with maximiser $$x^*(\alpha)$$ and Lagrangian $$\mathcal L(x, \mu, \alpha) = f - \mu^T g$$.

> **Theorem 6 (envelope theorem, unconstrained).** If $$V(\alpha) = \max_x f(x, \alpha)$$ with $$f$$ $$C^1$$ and a differentiable selection of maximisers $$x^*(\alpha)$$, then $$V'(\alpha) = \partial f / \partial \alpha (x^*(\alpha), \alpha)$$.
>
> *Proof.* $$V(\alpha) = f(x^*(\alpha), \alpha)$$, so by the chain rule $$V' = f_x x^{*\prime} + f_\alpha$$. The first-order condition $$f_x(x^*, \alpha) = 0$$ kills the first term. $$\blacksquare$$

> **Theorem 7 (envelope theorem, constrained).** Under the Kuhn–Tucker conditions with differentiable $$x^*(\alpha)$$, $$\mu^*(\alpha)$$,
>
> $$
> \frac{\partial V}{\partial \alpha}(\alpha) = \frac{\partial \mathcal L}{\partial \alpha}(x^*, \mu^*, \alpha) = f_\alpha - \mu^{*T} g_\alpha.
> $$
>
> In particular for $$g(x, \alpha) = \tilde g(x) - \alpha$$ (a resource constraint of size $$\alpha$$), $$\partial V / \partial \alpha_i = \mu_i^*$$: **the multiplier is the shadow price of the resource.**
>
> *Proof.* $$V(\alpha) = \mathcal L(x^*(\alpha), \mu^*(\alpha), \alpha)$$ since $$\mu^{*T} g = 0$$ by complementary slackness. Differentiate: $$V' = \mathcal L_x x^{*\prime} + \mathcal L_\mu \mu^{*\prime} + \mathcal L_\alpha$$. The first term is zero by the first-order condition. For the second, $$\mathcal L_\mu = - g$$ and $$g_i \mu_i^{*\prime} = 0$$: for a binding constraint $$g_i = 0$$, and for a slack one $$\mu_i^* = 0$$ in a neighbourhood so $$\mu_i^{*\prime} = 0$$. $$\blacksquare$$

> **Example 5 (Roy's identity and Shephard's lemma).** Let $$v(p, m) = \max \{u(x) : p^T x \le m\}$$ be indirect utility. The Lagrangian is $$u(x) - \lambda (p^T x - m)$$, so Theorem 7 gives $$\partial v / \partial m = \lambda^*$$ and $$\partial v / \partial p_i = - \lambda^* x_i^*$$. Dividing,
>
> $$
> x_i^*(p, m) = - \frac{\partial v / \partial p_i}{\partial v / \partial m} \qquad \text{(Roy's identity)}.
> $$
>
> For the cost function $$c(w, y) = \min \{ w^T x : f(x) \ge y \}$$, the Lagrangian is $$w^T x - \mu (f(x) - y)$$ and $$\partial c / \partial w_i = x_i^c(w, y)$$ (**Shephard's lemma**): the conditional factor demand is the derivative of the cost function. Check with Example 3: $$c = 2 y \sqrt{w_1 w_2}$$ gives $$\partial c / \partial w_1 = y \sqrt{w_2 / w_1} = x_1^*$$. ✓.
>
> **Example 6 (Hotelling's lemma).** The profit function $$\pi(p, w) = \max_{x} \{ p f(x) - w^T x \}$$ satisfies $$\partial \pi / \partial p = f(x^*) = y^*$$ (supply) and $$\partial \pi / \partial w_i = - x_i^*$$ (factor demand).

> **Convexity of value functions.** If $$V(\alpha) = \max_x f(x, \alpha)$$ and $$f$$ is convex in $$\alpha$$ for each $$x$$, then $$V$$ is convex, being a maximum of convex functions (Chapter 13). This explains why the profit function is convex in prices, and why the expenditure function $$e(p, u) = \min \{ p^T x : U(x) \ge u \}$$, a minimum of linear functions of $$p$$, is **concave** in $$p$$; then $$\partial^2 e / \partial p_i^2 \le 0$$ means compensated demand slopes downward.

---

## 6. Berge's maximum theorem and comparative statics

The envelope theorem assumes differentiability. Often one only needs **continuity** of the solution and the value.

> **Theorem 8 (Berge's maximum theorem).** Let $$f : X \times \Theta \to \mathbb{R}$$ be continuous and let the **constraint correspondence** $$\Gamma : \Theta \rightrightarrows X$$ be nonempty-valued, compact-valued and continuous (both upper and lower hemicontinuous). Then (a) $$V(\theta) = \max_{x \in \Gamma(\theta)} f(x, \theta)$$ is continuous, and (b) the solution correspondence $$x^*(\theta) = \arg\max_{x \in \Gamma(\theta)} f(x, \theta)$$ is nonempty, compact-valued and upper hemicontinuous. If, in addition, the solution is unique, $$x^*$$ is a continuous function. If $$f(\cdot, \theta)$$ is strictly quasi-concave and $$\Gamma(\theta)$$ is convex, the solution is unique.
>
> *Proof of (a) for sequences.* Let $$\theta_k \to \theta$$ and $$x_k \in x^*(\theta_k)$$. *Upper bound:* by compactness (and upper hemicontinuity of $$\Gamma$$) a subsequence of $$x_k$$ converges to some $$\bar x \in \Gamma(\theta)$$, so $$\limsup V(\theta_k) = \lim f(x_k, \theta_k) = f(\bar x, \theta) \le V(\theta)$$. *Lower bound:* let $$x \in x^*(\theta)$$. By lower hemicontinuity there are $$z_k \in \Gamma(\theta_k)$$ with $$z_k \to x$$, so $$V(\theta_k) \ge f(z_k, \theta_k) \to f(x, \theta) = V(\theta)$$. Hence $$V(\theta_k) \to V(\theta)$$. $$\blacksquare$$

> **Application.** Marshallian demand $$x^*(p, m)$$ is a continuous function on $$p \gg 0$$, $$m > 0$$ when $$u$$ is continuous and strictly quasi-concave, since the budget correspondence is continuous and compact-valued there; the indirect utility $$v(p, m)$$ is continuous even without strict quasi-concavity. The theorem cannot be used where a price is zero, because the budget set is then unbounded and not compact.

### Comparative statics by the implicit function theorem

If $$x^*(\alpha)$$ solves the first-order conditions $$F(x, \alpha) = \nabla_x f(x, \alpha) = 0$$ with $$H_x f$$ negative definite, then (Chapter 12)

$$
Dx^*(\alpha) = - \big[H_x f\big]^{-1} D_\alpha \nabla_x f.
$$

> **Example 7 (a firm's labour demand).** The firm maximises $$\pi = p F(L) - w L$$ with $$F' > 0$$, $$F'' < 0$$. First-order condition: $$p F'(L) - w = 0$$, and second-order: $$p F'' < 0$$. Differentiating in $$w$$: $$p F'' \, dL/dw - 1 = 0$$, so $$dL/dw = 1/(p F'') < 0$$: labour demand slopes downward. In $$p$$: $$F' + p F'' \, dL/dp = 0$$ so $$dL/dp = - F'/(p F'') > 0$$. Both signs come entirely from the sign of the second-order condition.

> **Monotone comparative statics (Topkis).** When the objective has **increasing differences**, $$f(x, \alpha)$$ with $$f_{x\alpha} \ge 0$$ (the marginal benefit of $$x$$ rises with $$\alpha$$), the maximiser is nondecreasing in $$\alpha$$ with no differentiability, no concavity and no interiority assumed: if $$x < x'$$ and $$\alpha < \alpha'$$ then $$f(x', \alpha) - f(x, \alpha) \le f(x', \alpha') - f(x, \alpha')$$, which gives the result by comparing the two maximisers. This is the lattice-theoretic method used in game theory (strategic complements) and in search and contract models.

---

## 7. Linear programming and duality

A **linear program** is $$\max c^T x$$ subject to $$A x \le b$$, $$x \ge 0$$ (the **primal**). Its **dual** is $$\min b^T y$$ subject to $$A^T y \ge c$$, $$y \ge 0$$. By Farkas' lemma:

> **Theorem 9 (strong duality).** If the primal has an optimal solution $$x^*$$, then so does the dual, with $$y^*$$, and $$c^T x^* = b^T y^*$$. The optimal solutions satisfy complementary slackness: $$y_i^* (b - A x^*)_i = 0$$ and $$x_j^* (A^T y^* - c)_j = 0$$.

The dual variables $$y_i^*$$ are the shadow prices of the resources $$b_i$$ (Theorem 7). Weak duality ($$c^T x \le b^T y$$ for all feasible $$x, y$$) is a one-line proof: $$c^T x \le (A^T y)^T x = y^T A x \le y^T b$$.

> **Example 8 (production planning).** A firm chooses outputs $$x_1, x_2$$ of two goods to maximise profit $$3 x_1 + 5 x_2$$ subject to three capacity limits: $$x_1 \le 4$$, $$2 x_2 \le 12$$ and $$3 x_1 + 2 x_2 \le 18$$, with $$x \ge 0$$. The optimum is $$x^* = (2, 6)$$ with profit $$36$$: the second and third limits bind, and the first is slack ($$2 < 4$$). The dual is $$\min 4 y_1 + 12 y_2 + 18 y_3$$ subject to $$y_1 + 3 y_3 \ge 3$$, $$2 y_2 + 2 y_3 \ge 5$$, $$y \ge 0$$. The first limit is slack, so $$y_1 = 0$$. Both $$x_j > 0$$, so both dual constraints bind: $$3 y_3 = 3$$ gives $$y_3 = 1$$, and $$2 y_2 + 2 = 5$$ gives $$y_2 = 3/2$$. The dual value is $$12 \cdot \tfrac32 + 18 \cdot 1 = 36$$, equal to the primal value. One more unit of the second limit is worth $$3/2$$ and of the third is worth $$1$$.

---

## Exercises

1. Maximise $$f(x, y) = x + y$$ subject to $$x^2 + y^2 = 2$$. Check the constraint qualification, solve the Lagrange conditions, and compare the two critical points.
2. Minimise $$x^2 + y^2 + z^2$$ subject to $$x + y + z = 3$$ and $$x - y = 0$$. Interpret the result geometrically as a projection (Chapter 9).
3. Solve $$\max \; x y$$ subject to $$x + y \le 6$$, $$x \ge 0$$, $$y \ge 0$$ by writing the Kuhn–Tucker conditions and checking cases. Then solve $$\max \; x + y$$ subject to $$x^2 + y^2 \le 1$$.
4. A consumer has utility $$u(x, y) = x^{1/2} + y^{1/2}$$ and prices $$p_x$$, $$p_y$$, income $$m$$. Derive demands, indirect utility $$v$$ and verify Roy's identity.
5. Show that the Kuhn–Tucker conditions can fail to hold at the maximum of $$\max \; x$$ subject to $$(1 - x)^3 - y \ge 0$$, $$y \ge 0$$, at $$(1, 0)$$, and explain which assumption is violated.
6. Prove the sufficiency Theorem 4 for a minimisation problem $$\min f$$ subject to $$g_i \le 0$$ with $$f$$ convex and $$g_i$$ convex.
7. For $$V(\alpha) = \max_{x \in [0, 1]} (\alpha x - x^2/2)$$, find $$x^*(\alpha)$$ and $$V(\alpha)$$ for all $$\alpha \in \mathbb{R}$$ and verify $$V'(\alpha) = x^*(\alpha)$$ (envelope theorem, including the corner cases). Is $$V$$ convex?
8. Solve the cost minimisation problem $$\min w_1 x_1 + w_2 x_2$$ subject to $$\min\{x_1, x_2\} \ge y$$ (Leontief). Why does the Lagrange method not apply, and what is the cost function?
9. **Economics.** Verify the second-order condition for the Cobb–Douglas consumer $$u = x^a y^{1-a}$$ with the bordered Hessian, for $$a \in (0, 1)$$.
10. **Economics.** A monopolist faces inverse demand $$P(q) = a - b q$$ and cost $$c(q) = c q$$. Find the optimal $$q^*$$, and use the envelope theorem to compute $$d\pi^*/dc$$ without differentiating $$\pi^*$$. Then find $$dq^*/dc$$ by the implicit function theorem.
11. **Economics.** The social planner in a two-period economy maximises $$\ln c_1 + \beta \ln c_2$$ subject to $$c_1 + k = y$$ and $$c_2 = k^\alpha$$ (capital $$k$$ is carried to the second period). Eliminate the constraints, derive the Euler equation $$1/c_1 = \beta \alpha k^{\alpha - 1} / c_2$$, and show that the solution is unique and interior. (This is the finite-horizon version of the dynamic problem in the macro chapters.)

*Hints.* (1) $$\nabla h = (2x, 2y) \ne 0$$ on the circle; conditions $$1 = 2 \lambda x$$, $$1 = 2 \lambda y$$ give $$x = y = \pm 1$$; the maximum is $$(1, 1)$$ with value $$2$$, the minimum $$(-1, -1)$$ with value $$-2$$. (2) Using the second constraint $$x = y$$, so $$2x + z = 3$$; minimise $$2 x^2 + (3 - 2x)^2$$: $$4 x - 4 (3 - 2x) = 0$$ gives $$x = 1$$, so the point is $$(1, 1, 1)$$, the projection of the origin onto the line of intersection of the two planes. (3) First: $$x = y = 3$$, value $$9$$, multiplier $$\mu = 3$$. Second: $$x = y = 1/\sqrt 2$$, value $$\sqrt 2$$. (4) $$x^* = m p_x^{-2} / (p_x^{-1} + p_y^{-1})$$, $$y^* = m p_y^{-2} / (p_x^{-1} + p_y^{-1})$$, $$v = m^{1/2} (p_x^{-1} + p_y^{-1})^{1/2}$$. (5) The feasible set is the region under the cusp $$y \le (1-x)^3$$; at $$(1, 0)$$ the gradients of the two binding constraints, $$(0, 1)$$ and $$(0, -1)$$, are linearly dependent, so LICQ fails and $$\nabla f = (1, 0)$$ is not in their span. (7) $$x^*(\alpha) = 0$$ for $$\alpha \le 0$$, $$\alpha$$ for $$0 \le \alpha \le 1$$, and $$1$$ for $$\alpha \ge 1$$; $$V = 0$$, $$\alpha^2/2$$, $$\alpha - 1/2$$ respectively; $$V$$ is convex (a maximum of linear functions of $$\alpha$$) and $$C^1$$ with $$V' = x^*$$. (8) The constraint is not differentiable. The optimum has $$x_1 = x_2 = y$$ and $$c(w, y) = (w_1 + w_2) y$$. (10) $$q^* = (a - c)/(2b)$$; $$\pi^* = (a-c)^2/(4b)$$; $$d\pi^*/dc = - q^* = -(a-c)/(2b)$$ by the envelope theorem (the derivative of $$\pi = P(q) q - c q$$ with respect to $$c$$ at fixed $$q$$ is $$-q$$); the first-order condition $$a - 2 b q - c = 0$$ gives $$dq^*/dc = -1/(2b)$$. (11) Substitute $$c_1 = y - k$$ and $$c_2 = k^\alpha$$ and maximise $$\ln (y - k) + \beta \alpha \ln k$$; the objective is strictly concave in $$k$$ on $$(0, y)$$ and tends to $$-\infty$$ at both ends, so the solution is interior and unique, $$k^* = \beta \alpha y / (1 + \beta \alpha)$$.
