---
layout: single
title: "Chapter 12. Differentiation in Several Variables"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "IV. Multivariable calculus and convexity"
toc: true
order: 14
---

In one variable, the derivative is the slope of the best linear approximation to a function. In several variables the same idea holds, but the slope becomes a matrix, the Jacobian, and the whole theory is the linear algebra of Chapters 6 to 11 applied to this matrix. This chapter defines the derivative properly, proves the chain rule and Taylor's theorem, and then proves the two theorems that economists use most: the implicit function theorem (comparative statics) and the inverse function theorem.

**Books.** Rudin, *Principles of Mathematical Analysis*, Chapter 9; Spivak, *Calculus on Manifolds*, Chapters 2 and 3; Apostol, *Mathematical Analysis*, Chapters 12 and 13; Simon and Blume, *Mathematics for Economists*, Chapters 14 to 16; de la Fuente, *Mathematical Methods and Models for Economists*, Chapters 2 and 3; Sundaram, *A First Course in Optimization Theory*, Chapter 1.

*Prerequisites: Chapters 3 to 5 (metric spaces, continuity, the contraction mapping theorem) and Chapters 7 to 11 (matrices, norms, quadratic forms).*

---

## 1. The derivative as a linear map

Let $$U \subseteq \mathbb{R}^n$$ be open and $$f : U \to \mathbb{R}^m$$. Write $$\lVert \cdot \rVert$$ for the Euclidean norm.

> **Definition 1.** $$f$$ is **differentiable** at $$a \in U$$ if there is an $$m \times n$$ matrix $$Df(a)$$ such that
>
> $$
> \lim_{h \to 0} \frac{\lVert f(a + h) - f(a) - Df(a)\, h \rVert}{\lVert h \rVert} = 0.
> $$
>
> The matrix $$Df(a)$$ is the **derivative** (or **Jacobian matrix**) of $$f$$ at $$a$$. Equivalently, $$f(a + h) = f(a) + Df(a)\, h + o(\lVert h \rVert)$$: the affine map $$h \mapsto f(a) + Df(a) h$$ is the best linear approximation to $$f$$ near $$a$$.

If $$f$$ is differentiable at $$a$$, the matrix is unique and its entries are the partial derivatives:

$$
Df(a) = \begin{pmatrix} \partial f_1 / \partial x_1 & \cdots & \partial f_1 / \partial x_n \\ \vdots & & \vdots \\ \partial f_m / \partial x_1 & \cdots & \partial f_m / \partial x_n \end{pmatrix}(a).
$$

*Why.* Put $$h = t e_j$$ in the definition and let $$t \to 0$$: the $$j$$-th column of $$Df(a)$$ must equal $$\partial f / \partial x_j (a)$$. For $$m = 1$$ the derivative is the row vector $$Df(a) = \nabla f(a)^T$$, and $$f(a + h) \approx f(a) + \nabla f(a)^T h$$.

> **Warning.** Existence of all partial derivatives does **not** imply differentiability, or even continuity. Take $$f(x, y) = xy / (x^2 + y^2)$$ for $$(x, y) \ne 0$$ and $$f(0, 0) = 0$$. Both partials exist at the origin (both are $$0$$, since $$f$$ is zero on the axes), but along the line $$y = x$$ we have $$f = 1/2$$, so $$f$$ is not even continuous at $$0$$.

> **Theorem 1 (continuous partials imply differentiability).** If all partial derivatives of $$f$$ exist and are continuous on $$U$$ (we say $$f$$ is $$C^1$$), then $$f$$ is differentiable at every point of $$U$$, and $$Df$$ is continuous.
>
> *Proof for $$m = 1$$, $$n = 2$$* (the general case is the same, one coordinate at a time). Write $$f(a + h) - f(a) = [f(a_1 + h_1, a_2 + h_2) - f(a_1, a_2 + h_2)] + [f(a_1, a_2 + h_2) - f(a_1, a_2)]$$. By the one-variable mean value theorem the first bracket is $$\partial_1 f(\xi_1, a_2 + h_2) h_1$$ and the second is $$\partial_2 f(a_1, \xi_2) h_2$$, with $$\xi_1, \xi_2$$ between the endpoints. By continuity of the partials, $$\partial_1 f(\xi_1, a_2 + h_2) = \partial_1 f(a) + \varepsilon_1$$ and $$\partial_2 f(a_1, \xi_2) = \partial_2 f(a) + \varepsilon_2$$ with $$\varepsilon_i \to 0$$ as $$h \to 0$$. So $$f(a + h) - f(a) - \nabla f(a)^T h = \varepsilon_1 h_1 + \varepsilon_2 h_2$$, and $$\lvert \varepsilon_1 h_1 + \varepsilon_2 h_2 \rvert \le (\lvert \varepsilon_1 \rvert + \lvert \varepsilon_2 \rvert) \lVert h \rVert = o(\lVert h \rVert)$$. $$\blacksquare$$

### Directional derivatives and the gradient

For a unit vector $$u$$, the **directional derivative** of a differentiable $$f : U \to \mathbb{R}$$ is $$D_u f(a) = \lim_{t \to 0} [f(a + t u) - f(a)] / t = \nabla f(a)^T u$$. By Cauchy–Schwarz (Chapter 9), $$\nabla f(a)^T u \le \lVert \nabla f(a) \rVert$$ with equality iff $$u$$ points along $$\nabla f(a)$$. So **the gradient is the direction of steepest ascent, and its length is the rate of ascent**. Also, $$\nabla f(a)$$ is orthogonal to the level set $$\{x : f(x) = f(a)\}$$ at $$a$$: if $$x(t)$$ is a curve in the level set through $$a$$, then $$f(x(t))$$ is constant, so $$0 = \nabla f(a)^T x'(0)$$. This is the geometric reason that in consumer theory the budget line is tangent to the indifference curve when their gradients are parallel.

> **Example 1 (marginal rate of substitution).** For $$u(x, y)$$, the indifference curve through $$a$$ has tangent direction $$t$$ with $$\nabla u(a)^T t = 0$$, i.e. slope $$dy / dx = - u_x / u_y$$. This is the MRS. For $$u = x^{1/2} y^{1/2}$$, $$u_x = \tfrac12 x^{-1/2} y^{1/2}$$ and $$u_y = \tfrac12 x^{1/2} y^{-1/2}$$, so $$\mathrm{MRS} = u_x / u_y = y / x$$.

---

## 2. The chain rule

> **Theorem 2 (chain rule).** Let $$g : U \to \mathbb{R}^m$$ be differentiable at $$a$$, and $$f : V \to \mathbb{R}^p$$ be differentiable at $$b = g(a)$$, where $$V \supseteq g(U)$$ is open. Then $$f \circ g$$ is differentiable at $$a$$ and
>
> $$
> D(f \circ g)(a) = Df(g(a))\; Dg(a),
> $$
>
> a product of a $$p \times m$$ and an $$m \times n$$ matrix.
>
> *Proof.* Write $$g(a + h) = b + k$$ with $$k = Dg(a) h + r_1(h)$$ and $$r_1(h) = o(\lVert h \rVert)$$. Write $$f(b + k) = f(b) + Df(b) k + r_2(k)$$ with $$r_2(k) = o(\lVert k \rVert)$$. Then
>
> $$
> f(g(a+h)) - f(g(a)) = Df(b) Dg(a) h + Df(b) r_1(h) + r_2(k).
> $$
>
> The term $$Df(b) r_1(h)$$ is $$o(\lVert h \rVert)$$. For $$r_2$$: $$\lVert k \rVert \le (\lVert Dg(a) \rVert + 1) \lVert h \rVert$$ for small $$h$$, and $$k \to 0$$ as $$h \to 0$$, so $$r_2(k) = o(\lVert k \rVert) = o(\lVert h \rVert)$$. $$\blacksquare$$

The chain rule is just composition of linear approximations, and the matrix product encodes every "total derivative" formula at once. For $$z = f(x(t), y(t))$$ it gives $$dz/dt = f_x x'(t) + f_y y'(t)$$.

> **Example 2 (envelope-type calculation).** Let $$V(p, m) = u(x^*(p, m))$$ be indirect utility with demand $$x^*$$. By the chain rule $$\partial V / \partial m = \nabla u(x^*)^T \, \partial x^* / \partial m$$. We use this in Chapter 14.
>
> **Example 3 (homogeneity and Euler's theorem).** $$f$$ is **homogeneous of degree $$k$$** if $$f(\lambda x) = \lambda^k f(x)$$ for all $$\lambda > 0$$. Differentiate both sides with respect to $$\lambda$$ at $$\lambda = 1$$ using the chain rule: $$\nabla f(x)^T x = k f(x)$$. For a constant returns to scale production function this says $$f = \sum_i x_i \, \partial f / \partial x_i$$: output is exhausted when each factor is paid its marginal product.

---

## 3. Higher derivatives and Taylor's theorem

If $$f : U \to \mathbb{R}$$ has second partial derivatives, the **Hessian** is the symmetric matrix (symmetry below) $$H f(a) = D(\nabla f)(a) = (\partial^2 f / \partial x_i \partial x_j)(a)$$.

> **Theorem 3 (Young / Schwarz: symmetry of mixed partials).** If $$f$$ is $$C^2$$ on $$U$$, then $$\partial_i \partial_j f = \partial_j \partial_i f$$, so the Hessian is symmetric.
>
> *Proof sketch.* Fix $$a$$ and consider $$\Delta(s, t) = f(a + s e_i + t e_j) - f(a + s e_i) - f(a + t e_j) + f(a)$$. Apply the one-variable mean value theorem twice, first to $$s \mapsto f(a + s e_i + t e_j) - f(a + s e_i)$$ and then to the result, to get $$\Delta(s, t) = s t \, \partial_i \partial_j f(\xi)$$ for some $$\xi$$ in the rectangle. Exchanging the roles gives $$\Delta(s, t) = s t \, \partial_j \partial_i f(\eta)$$. Divide by $$s t$$ and let $$s, t \to 0$$; continuity of the second partials gives $$\partial_i \partial_j f(a) = \partial_j \partial_i f(a)$$. $$\blacksquare$$

Without continuity the conclusion can fail, so the $$C^2$$ assumption is real.

> **Theorem 4 (Taylor's theorem, second order).** Let $$f : U \to \mathbb{R}$$ be $$C^2$$ and let the segment from $$a$$ to $$a + h$$ lie in $$U$$. Then
>
> $$
> f(a + h) = f(a) + \nabla f(a)^T h + \tfrac12 h^T H f(a)\, h + o(\lVert h \rVert^2).
> $$
>
> More precisely, there is $$\theta \in (0, 1)$$ with $$f(a + h) = f(a) + \nabla f(a)^T h + \tfrac12 h^T Hf(a + \theta h) h$$.
>
> *Proof.* Put $$\varphi(t) = f(a + t h)$$ for $$t \in [0, 1]$$. By the chain rule $$\varphi'(t) = \nabla f(a + th)^T h$$ and $$\varphi''(t) = h^T Hf(a + th) h$$. Apply the one-variable Taylor theorem with Lagrange remainder: $$\varphi(1) = \varphi(0) + \varphi'(0) + \tfrac12 \varphi''(\theta)$$ for some $$\theta \in (0, 1)$$. Continuity of $$H f$$ at $$a$$ turns this into the $$o(\lVert h \rVert^2)$$ form. $$\blacksquare$$

Reducing a multivariable problem to the one-variable function $$\varphi(t) = f(a + th)$$ along a line is a standard trick and we use it again for convexity (Chapter 13).

### Unconstrained optima

> **Theorem 5 (necessary and sufficient conditions).** Let $$f : U \to \mathbb{R}$$ be $$C^2$$ and $$a \in U$$.
>
> (a) *First-order necessary condition.* If $$a$$ is a local maximum or minimum, then $$\nabla f(a) = 0$$.
>
> (b) *Second-order necessary condition.* If $$a$$ is a local minimum, then $$Hf(a)$$ is positive semidefinite (negative semidefinite for a local maximum).
>
> (c) *Second-order sufficient condition.* If $$\nabla f(a) = 0$$ and $$Hf(a)$$ is positive definite, then $$a$$ is a strict local minimum (negative definite: strict local maximum). If $$Hf(a)$$ is indefinite, $$a$$ is a saddle point.
>
> *Proof.* (a) For each $$j$$, $$t \mapsto f(a + t e_j)$$ has an interior extremum at $$0$$, so its derivative $$\partial_j f(a) = 0$$. (b) If $$a$$ is a local minimum and $$\nabla f(a) = 0$$, Theorem 4 gives $$0 \le f(a + th) - f(a) = \tfrac{t^2}{2} h^T Hf(a) h + o(t^2)$$ for small $$t$$; divide by $$t^2$$ and let $$t \to 0$$ to get $$h^T Hf(a) h \ge 0$$. (c) Let $$\lambda_{\min} > 0$$ be the smallest eigenvalue of $$Hf(a)$$ (Chapter 11), so $$h^T Hf(a) h \ge \lambda_{\min} \lVert h \rVert^2$$. Then $$f(a + h) - f(a) \ge \tfrac12 \lambda_{\min} \lVert h \rVert^2 + o(\lVert h \rVert^2) > 0$$ for small $$h \ne 0$$. If $$Hf(a)$$ has eigenvalues of both signs, $$f$$ increases along one eigenvector and decreases along another. $$\blacksquare$$

> **Example 4.** Let $$f(x, y) = x^3 - 3xy + y^3$$. Then $$\nabla f = (3x^2 - 3y, \; 3y^2 - 3x)$$. Setting both to zero: $$y = x^2$$ and $$x = y^2$$, so $$x = x^4$$, giving $$x = 0$$ or $$x = 1$$: critical points $$(0, 0)$$ and $$(1, 1)$$. The Hessian is $$\begin{pmatrix} 6x & -3 \\ -3 & 6y \end{pmatrix}$$. At $$(0,0)$$ it is $$\begin{pmatrix} 0 & -3 \\ -3 & 0 \end{pmatrix}$$ with determinant $$-9 < 0$$: indefinite, a saddle. At $$(1,1)$$ it is $$\begin{pmatrix} 6 & -3 \\ -3 & 6 \end{pmatrix}$$ with $$D_1 = 6$$, $$D_2 = 27$$: positive definite, a strict local minimum. (It is not a global minimum: $$f(-t, -t) \to -\infty$$.)
>
> **Example 5 (OLS as an optimisation).** The sum of squares $$S(\beta) = \lVert y - X\beta \rVert^2$$ has $$\nabla S = -2 X^T (y - X \beta)$$ and $$H S = 2 X^T X$$ (Chapter 11). The first-order condition gives the normal equations; since $$X^T X$$ is positive definite when $$X$$ has full column rank, the solution is the unique minimum. In fact $$S$$ is convex (Chapter 13), so it is the global minimum.

---

## 4. The inverse and implicit function theorems

Comparative statics asks how an equilibrium or an optimum moves when a parameter changes. The equilibrium is defined by equations, $$F(x, \alpha) = 0$$, and the question is whether $$x$$ can be written as a differentiable function of $$\alpha$$. The implicit function theorem answers it. We first need the inverse function theorem.

> **Theorem 6 (inverse function theorem).** Let $$f : U \to \mathbb{R}^n$$ be $$C^1$$ on an open $$U \subseteq \mathbb{R}^n$$ and suppose $$Df(a)$$ is invertible. Then there are open sets $$V \ni a$$ and $$W \ni f(a)$$ such that $$f : V \to W$$ is a bijection, its inverse $$g : W \to V$$ is $$C^1$$, and
>
> $$
> Dg(f(x)) = \big[Df(x)\big]^{-1} \quad \text{for } x \in V.
> $$
>
> *Proof.* Let $$A = Df(a)$$ and fix $$y$$ near $$b = f(a)$$. We seek $$x$$ with $$f(x) = y$$. Define $$T_y(x) = x + A^{-1}(y - f(x))$$; then $$f(x) = y$$ iff $$x$$ is a fixed point of $$T_y$$. Now $$DT_y(x) = I - A^{-1} Df(x) = A^{-1}(A - Df(x))$$, which is small near $$a$$ by continuity of $$Df$$: choose a closed ball $$\bar B = \bar B_r(a)$$ on which $$\lVert DT_y \rVert \le 1/2$$. By the mean value inequality $$\lVert T_y(x) - T_y(x') \rVert \le \tfrac12 \lVert x - x' \rVert$$ on $$\bar B$$, so $$T_y$$ is a contraction there. It maps $$\bar B$$ into itself when $$y$$ is close enough to $$b$$ (since $$\lVert T_y(x) - a \rVert \le \lVert T_y(x) - T_y(a) \rVert + \lVert T_y(a) - a \rVert \le \tfrac r2 + \lVert A^{-1} \rVert \lVert y - b \rVert$$). By Banach's theorem (Chapter 5), $$T_y$$ has a unique fixed point in $$\bar B$$: a unique $$x$$ with $$f(x) = y$$. This defines $$g(y) = x$$. The same estimate gives $$\lVert g(y) - g(y') \rVert \le 2 \lVert A^{-1} \rVert \lVert y - y' \rVert$$, so $$g$$ is continuous. Differentiability of $$g$$ and the formula follow from the chain rule applied to $$g(f(x)) = x$$ once we know $$g$$ is differentiable, which is shown by a direct estimate using $$f(x') - f(x) = Df(x)(x' - x) + o(\lVert x' - x \rVert)$$ and the Lipschitz bound on $$g$$; continuity of $$Dg = (Df \circ g)^{-1}$$ follows because matrix inversion is continuous. $$\blacksquare$$

*Remark.* The theorem is local. A function with invertible Jacobian everywhere need not be globally injective, for example $$f(r, \theta) = (r \cos \theta, r \sin \theta)$$ has $$\det Df = r > 0$$ for $$r > 0$$, but is $$2 \pi$$-periodic in $$\theta$$. Global invertibility needs extra conditions (Hadamard's theorem; or $$Df$$ being a P-matrix, as in Gale–Nikaido).

> **Theorem 7 (implicit function theorem).** Let $$F : \mathbb{R}^n \times \mathbb{R}^k \to \mathbb{R}^n$$ be $$C^1$$ near $$(x_0, \alpha_0)$$ with $$F(x_0, \alpha_0) = 0$$, and suppose the $$n \times n$$ matrix $$D_x F(x_0, \alpha_0)$$ is invertible. Then there are neighbourhoods $$N$$ of $$\alpha_0$$ and $$M$$ of $$x_0$$ and a unique $$C^1$$ function $$x^* : N \to M$$ with $$x^*(\alpha_0) = x_0$$ and $$F(x^*(\alpha), \alpha) = 0$$ for all $$\alpha \in N$$. Moreover
>
> $$
> Dx^*(\alpha) = - \big[D_x F(x^*(\alpha), \alpha)\big]^{-1} D_\alpha F(x^*(\alpha), \alpha).
> $$
>
> *Proof.* Define $$G(x, \alpha) = (F(x, \alpha), \alpha)$$, a $$C^1$$ map $$\mathbb{R}^{n+k} \to \mathbb{R}^{n+k}$$ with Jacobian $$\begin{pmatrix} D_x F & D_\alpha F \\ 0 & I \end{pmatrix}$$, which is invertible at $$(x_0, \alpha_0)$$ because it is block triangular with invertible diagonal blocks. By the inverse function theorem $$G$$ has a $$C^1$$ local inverse; write it as $$G^{-1}(z, \alpha) = (\xi(z, \alpha), \alpha)$$. Put $$x^*(\alpha) = \xi(0, \alpha)$$: then $$G(x^*(\alpha), \alpha) = (0, \alpha)$$, i.e. $$F(x^*(\alpha), \alpha) = 0$$. Differentiating $$F(x^*(\alpha), \alpha) = 0$$ by the chain rule gives $$D_x F \cdot Dx^* + D_\alpha F = 0$$, which is the formula. Uniqueness comes from injectivity of $$G$$ near the point. $$\blacksquare$$

The formula is exactly "solve a linear system": the effect of the parameter is found by inverting $$D_x F$$. For $$n = k = 1$$ it is the familiar $$dx/d\alpha = - F_\alpha / F_x$$.

> **Example 6 (a tangent to an indifference curve).** Let $$F(x, y) = u(x, y) - \bar u = 0$$. If $$u_y \ne 0$$, the theorem gives $$y = y(x)$$ locally with $$y'(x) = - u_x / u_y$$, the MRS formula from Example 1, now with a proof that the curve exists and is differentiable. When $$u_y = 0$$ the curve may be vertical or fail to be a function of $$x$$.
>
> **Example 7 (IS–LM comparative statics).** Let $$F_1 = Y - C(Y - T) - I(r) - G = 0$$ and $$F_2 = M/P - L(Y, r) = 0$$, unknowns $$x = (Y, r)$$, parameter $$\alpha = G$$. Then
>
> $$
> D_x F = \begin{pmatrix} 1 - C' & - I' \\ - L_Y & - L_r \end{pmatrix}, \qquad D_G F = \begin{pmatrix} -1 \\ 0 \end{pmatrix}.
> $$
>
> The determinant is $$\Delta = -(1 - C') L_r - I' L_Y$$. With $$C' \in (0,1)$$, $$I' < 0$$, $$L_Y > 0$$, $$L_r < 0$$ we get $$\Delta > 0$$, so the theorem applies, and $$Dx^* = - (D_x F)^{-1} D_G F$$ gives, by Cramer's rule (Chapter 8), $$dY/dG = -L_r / \Delta > 0$$ and $$dr/dG = L_Y / \Delta > 0$$. The multiplier is positive and the interest rate rises, which is the crowding-out channel.

> **The system version, with first-order conditions.** If an agent solves $$\max_x f(x, \alpha)$$ with $$f$$ strictly concave in $$x$$, the optimum is defined by $$F(x, \alpha) = \nabla_x f(x, \alpha) = 0$$ with $$D_x F = H_x f$$, the Hessian in $$x$$, which is negative definite and so invertible. Hence $$x^*(\alpha)$$ exists and $$Dx^* = - (H_x f)^{-1} D_\alpha \nabla_x f$$. This is the master formula for comparative statics of optima; the sign information in $$H_x f$$ (negative definite) is what gives economic content such as the law of demand for compensated changes.

---

## 5. Jacobians, change of variables and local conditions

For a map $$f : \mathbb{R}^n \to \mathbb{R}^n$$ the determinant $$\det Df(x)$$ measures how $$f$$ changes volume near $$x$$ (Chapter 8). The change of variables formula for integrals, $$\int_{f(V)} h(y) \, dy = \int_V h(f(x)) \lvert \det Df(x) \rvert \, dx$$, is the integral form of that fact. In probability it gives the density of a transformed random vector: if $$Y = f(X)$$ with $$f$$ invertible, then $$p_Y(y) = p_X(f^{-1}(y)) \, \lvert \det D f^{-1}(y) \rvert$$.

> **Example 8 (polar coordinates).** For $$f(r, \theta) = (r\cos\theta, r\sin\theta)$$, $$Df = \begin{pmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{pmatrix}$$ and $$\det Df = r$$. So $$\int\!\!\int g \, dx\, dy = \int\!\!\int g \, r \, dr \, d\theta$$. For example $$\left(\int_{-\infty}^\infty e^{-x^2} dx\right)^2 = \int_0^{2\pi}\!\!\int_0^\infty e^{-r^2} r \, dr \, d\theta = \pi$$, so the integral equals $$\sqrt\pi$$, the basis of the normal density's normalising constant.

---

## Exercises

1. Show that $$f(x, y) = \sqrt{\lvert xy \rvert}$$ has both partial derivatives at the origin but is not differentiable there.
2. Compute the Jacobian of $$f(x, y) = (x^2 y, \; x + \sin y)$$ at $$(1, 0)$$ and use it to approximate $$f(1.1, 0.05)$$. Compare with the exact value.
3. Let $$g(t) = (t, t^2)$$ and $$f(x, y) = x^2 y + y^3$$. Compute $$(f \circ g)'(t)$$ (a) directly and (b) by the chain rule.
4. Prove Euler's theorem for homogeneous functions (Example 3). For $$f(x, y) = x^{1/3} y^{2/3}$$, check $$x f_x + y f_y = f$$ and show that $$f_x$$ is homogeneous of degree $$0$$.
5. Find and classify the critical points of (a) $$f(x, y) = x^2 + xy + y^2 - 3x$$, (b) $$f(x, y) = x^4 + y^4 - 4xy$$, (c) $$f(x, y, z) = x^2 + y^2 + z^2 + xy + yz$$.
6. Let $$f(x, y) = x^2 y / (x^4 + y^2)$$ for $$(x, y) \ne 0$$ and $$f(0, 0) = 0$$. Show that every directional derivative exists at $$0$$ but $$f$$ is not continuous there.
7. Show that $$x^2 + y^2 + z^2 + xyz = 4$$ defines $$z$$ implicitly as a differentiable function of $$(x, y)$$ near $$(0, 0, 2)$$, and find $$\partial z / \partial x$$ and $$\partial z / \partial y$$ there.
8. **Economics.** In Example 7, compute $$dY/dG$$ and $$dr/dG$$ using Cramer's rule and check their signs. What happens to $$dY/dG$$ when $$L_r \to 0$$? When $$L_r \to -\infty$$? Interpret both limits (liquidity trap, classical case).
9. **Economics.** A firm chooses $$q$$ to maximise $$\pi(q, t) = p q - c(q) - t q$$ where $$t$$ is a per-unit tax and $$c'' > 0$$. Use the implicit function theorem on the first-order condition to show $$dq^*/dt = -1 / c''(q^*) < 0$$.
10. **Economics.** For a Cobb–Douglas utility $$u = x^a y^{1-a}$$, show that the demand $$x^* = a m / p_x$$, $$y^* = (1-a) m / p_y$$ solves the system $$F = 0$$ made of the tangency and budget equations, and verify with the implicit function theorem that $$\partial x^* / \partial p_x = - a m / p_x^2$$.

*Hints.* (1) Both partials are $$0$$ at the origin; if $$f$$ were differentiable the derivative would be the zero matrix, but along $$y = x$$, $$f = \lvert x \rvert$$, which is not $$o(\lvert x \rvert)$$. (2) $$Df(1, 0) = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$$; $$f(1,0) = (0, 1)$$; the linear approximation gives $$(0 + 0.05, \; 1 + 0.1 + 0.05) = (0.05, 1.15)$$; the exact value is $$(0.0605, 1.1500\ldots)$$ with second coordinate $$1.1 + \sin 0.05 = 1.14998$$. (3) $$f(g(t)) = t^2 \cdot t^2 + t^6 = t^4 + t^6$$, derivative $$4t^3 + 6t^5$$. (5)(a) Critical point $$(2, -1)$$, Hessian $$\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$$ positive definite: strict minimum. (b) $$4x^3 = 4y$$ and $$4y^3 = 4x$$ give $$(0,0)$$, $$(1,1)$$, $$(-1,-1)$$; Hessian $$\begin{pmatrix} 12x^2 & -4 \\ -4 & 12 y^2 \end{pmatrix}$$ is indefinite at $$0$$ (determinant $$-16$$) and positive definite at $$(\pm 1, \pm 1)$$ (determinant $$144 - 16 > 0$$). (6) Along $$y = x^2$$, $$f = 1/2$$. (7) $$F = x^2 + y^2 + z^2 + xyz - 4$$, $$F_z = 2z + xy = 4 \ne 0$$, $$F_x = 2x + yz = 0$$, $$F_y = 0$$, so both partials of $$z$$ are $$0$$. (8) $$dY/dG = -L_r/\Delta$$ and $$dr/dG = L_Y/\Delta$$. As $$L_r \to 0$$ (vertical LM curve), $$dY/dG \to 0$$: full crowding out. As $$L_r \to -\infty$$ (flat LM curve, liquidity trap), $$dY/dG \to 1/(1 - C')$$, the simple multiplier. (9) $$F = p - c'(q) - t = 0$$, $$F_q = - c''$$, $$F_t = -1$$, so $$dq/dt = - F_t / F_q = -(-1)/(-c'') = -1/c''$$.
