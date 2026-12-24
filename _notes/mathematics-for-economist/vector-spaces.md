---
layout: single
title: "Chapter 6. Vector Spaces and Linear Maps"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "III. Linear algebra"
toc: true
order: 8
---

Linear algebra is the study of vector spaces and the maps between them that respect addition and scaling. It is the language of econometrics (regression is a projection), of dynamics (a linear system is a matrix power), of input–output models and of the second-order conditions in optimisation. This chapter sets up the abstract objects. We work over the real numbers throughout; everything except the notes on inner products also holds over the complex numbers or any other field.

**Books.** Axler, *Linear Algebra Done Right* (the model for the abstract approach used here); Strang, *Linear Algebra and Its Applications*; Hoffman and Kunze, *Linear Algebra*; Horn and Johnson, *Matrix Analysis*, Chapter 0; Simon and Blume, *Mathematics for Economists*, Chapters 6–11; Halmos, *Finite-Dimensional Vector Spaces*.

*Prerequisites: Chapter 2 (sets, functions, equivalence relations).*

---

## 1. Vector spaces

> **Definition 1.** A **vector space over** $$\mathbb{R}$$ is a set $$V$$ with two operations, **addition** $$V \times V \to V$$ and **scalar multiplication** $$\mathbb{R} \times V \to V$$, such that for all $$u, v, w \in V$$ and $$a, b \in \mathbb{R}$$:
>
> 1. &#8203;$$u + v = v + u$$ and $$(u + v) + w = u + (v + w)$$;
> 2. there is a zero vector $$0$$ with $$v + 0 = v$$, and every $$v$$ has an additive inverse $$-v$$ with $$v + (-v) = 0$$;
> 3. &#8203;$$1 \cdot v = v$$ and $$a(bv) = (ab)v$$;
> 4. &#8203;$$a(u + v) = au + av$$ and $$(a + b)v = av + bv$$.

The elements of $$V$$ are called **vectors**. The eight axioms say that you can add and rescale vectors in the way you are used to; nothing about "arrows" or "lists of numbers" is assumed.

> **Examples.**
> * $$\mathbb{R}^n$$, the column vectors $$(x_1, \dots, x_n)^T$$, with coordinatewise operations. Also $$\mathbb{R}^{m \times n}$$, the $$m \times n$$ matrices.
> * $$\mathcal{P}_n$$, the polynomials of degree at most $$n$$; and $$\mathcal{P}$$, all polynomials.
> * $$C[a, b]$$, the continuous functions $$[a, b] \to \mathbb{R}$$, with $$(f + g)(x) = f(x) + g(x)$$.
> * $$\mathbb{R}^{\mathbb{N}}$$, all real sequences; $$\ell^2$$, the square-summable ones.
> * Not a vector space: $$\mathbb{R}^n_+$$ (no additive inverses); the unit circle (not closed under addition); the set of solutions of $$Ax = b$$ with $$b \ne 0$$ (does not contain $$0$$).

From the axioms one proves the facts one expects: the zero vector is unique, additive inverses are unique, $$0 \cdot v = 0$$, $$(-1) v = -v$$.

> **Definition 2.** A subset $$U \subseteq V$$ is a **subspace** if $$0 \in U$$ and $$U$$ is closed under addition and scalar multiplication: $$u, w \in U$$ and $$a \in \mathbb{R}$$ imply $$u + w \in U$$ and $$a u \in U$$.

(Equivalently: $$U$$ is nonempty and $$au + w \in U$$ for all $$u, w \in U$$, $$a \in \mathbb{R}$$.) A subspace is itself a vector space. The intersection of any family of subspaces is a subspace; the union of two subspaces generally is not.

> **Example 1.** In $$\mathbb{R}^3$$: the plane $$\{x : x_1 + x_2 + x_3 = 0\}$$ is a subspace; the plane $$\{x : x_1 + x_2 + x_3 = 1\}$$ is not (it misses $$0$$). In economics, the set of **zero-cost portfolios** $$\{x \in \mathbb{R}^n : p \cdot x = 0\}$$ is a subspace; the budget set $$\{x : p \cdot x \le m\}$$ is not (nor is it a subspace for any $$m$$ because it is not closed under negatives of large vectors).

---

## 2. Span, linear independence, basis

> **Definition 3.** A **linear combination** of $$v_1, \dots, v_k$$ is a vector $$a_1 v_1 + \dots + a_k v_k$$. The **span** of a list is the set of all its linear combinations, written $$\operatorname{span}(v_1, \dots, v_k)$$. By convention the span of the empty list is $$\{0\}$$.

The span is a subspace, and it is the smallest subspace containing the vectors. A list **spans** $$V$$ if its span is $$V$$.

> **Definition 4.** A list $$v_1, \dots, v_k$$ is **linearly independent** if the only solution of $$a_1 v_1 + \dots + a_k v_k = 0$$ is $$a_1 = \dots = a_k = 0$$. Otherwise it is **linearly dependent**.

Independence means no vector in the list is redundant: a list is dependent exactly when some $$v_j$$ is a linear combination of the others.

> **Lemma 1 (Steinitz exchange).** If $$v_1, \dots, v_m$$ are linearly independent in $$V$$ and $$w_1, \dots, w_n$$ span $$V$$, then $$m \le n$$.
>
> *Proof.* Add $$v_1$$ to the front of the $$w$$-list. The new list $$v_1, w_1, \dots, w_n$$ is dependent (since $$v_1$$ is in the span of the $$w$$s), so one of the $$w$$s is a combination of the earlier vectors; remove it. The list still spans $$V$$ and has length $$n$$. Now add $$v_2$$ at the front: the list $$v_2, v_1, w\text{'s}$$ is dependent; because $$v_1, v_2$$ are independent, the vector that can be removed is again a $$w$$. Remove it. Continue for $$v_3, \dots, v_m$$. At each step one $$w$$ is removed, which is possible only if there are enough $$w$$s: so $$m \le n$$. $$\blacksquare$$

> **Definition 5.** A **basis** of $$V$$ is a linearly independent list that spans $$V$$. The space $$V$$ is **finite-dimensional** if it has a finite spanning list.

> **Theorem 2 (coordinates).** A list $$v_1, \dots, v_n$$ is a basis of $$V$$ if and only if every $$v \in V$$ can be written in exactly one way as $$v = a_1 v_1 + \dots + a_n v_n$$. The numbers $$a_i$$ are the **coordinates** of $$v$$ in this basis.
>
> *Proof.* Spanning gives existence. If $$\sum a_i v_i = \sum b_i v_i$$ then $$\sum (a_i - b_i) v_i = 0$$, so independence gives $$a_i = b_i$$. Conversely, uniqueness for $$v = 0$$ says exactly that the list is independent. $$\blacksquare$$

> **Theorem 3 (dimension).** Every finite-dimensional vector space has a basis, and any two bases have the same number of elements. This number is the **dimension** $$\dim V$$.
>
> *Proof.* From a finite spanning list, delete any vector that is a combination of the others; repeat until the list is independent: it is a basis. If $$b_1, \dots, b_m$$ and $$c_1, \dots, c_n$$ are both bases, Lemma 1 (independent list $$b$$, spanning list $$c$$) gives $$m \le n$$, and by symmetry $$n \le m$$. $$\blacksquare$$

> **Examples.** $$\dim \mathbb{R}^n = n$$ (the standard basis $$e_1, \dots, e_n$$). $$\dim \mathbb{R}^{m \times n} = mn$$. $$\dim \mathcal{P}_n = n + 1$$ (basis $$1, x, \dots, x^n$$). $$\mathcal{P}$$ and $$C[a,b]$$ are infinite-dimensional.

> **Theorem 4.** Let $$V$$ be finite-dimensional with $$\dim V = n$$.
>
> (a) Every independent list extends to a basis; every spanning list contains a basis.
>
> (b) An independent list of length $$n$$ is a basis; a spanning list of length $$n$$ is a basis.
>
> (c) If $$U \subseteq V$$ is a subspace then $$\dim U \le \dim V$$, with equality only if $$U = V$$.
>
> (d) (**Dimension formula**) For subspaces $$U, W$$ of $$V$$: $$\dim (U + W) = \dim U + \dim W - \dim (U \cap W)$$.
>
> *Proof of (d).* Take a basis $$u_1, \dots, u_k$$ of $$U \cap W$$. Extend it to a basis $$u_1, \dots, u_k, a_1, \dots, a_p$$ of $$U$$ and to a basis $$u_1, \dots, u_k, b_1, \dots, b_q$$ of $$W$$. Then $$u, a, b$$ together span $$U + W$$. They are independent: if $$\sum \alpha_i u_i + \sum \beta_j a_j + \sum \gamma_l b_l = 0$$, then $$\sum \gamma_l b_l = -\sum \alpha_i u_i - \sum \beta_j a_j$$ lies in $$U \cap W$$, so it is a combination of the $$u_i$$; independence of the basis of $$W$$ forces $$\gamma_l = 0$$. Then $$\sum \alpha_i u_i + \sum \beta_j a_j = 0$$ gives $$\alpha_i = \beta_j = 0$$. So $$\dim (U + W) = k + p + q = (k + p) + (k + q) - k$$. $$\blacksquare$$

> **Direct sums.** $$V$$ is the **direct sum** $$U \oplus W$$ if every $$v \in V$$ is uniquely $$u + w$$ with $$u \in U$$, $$w \in W$$; equivalently $$U + W = V$$ and $$U \cap W = \{0\}$$, and then $$\dim V = \dim U + \dim W$$.

> **Example 2 (markets and spanning).** In an economy with $$S$$ states of the world, an asset is a vector in $$\mathbb{R}^S$$ of payoffs. Asset markets are **complete** if the payoff vectors of the traded assets span $$\mathbb{R}^S$$. By Theorem 4 this needs at least $$S$$ assets, and exactly $$S$$ independent assets give a basis, so every payoff can be replicated in exactly one way.

---

## 3. Linear maps

> **Definition 6.** A function $$T : V \to W$$ between vector spaces is **linear** if $$T(u + v) = T u + T v$$ and $$T(a v) = a\, T v$$ for all $$u, v \in V$$, $$a \in \mathbb{R}$$. The set of linear maps is written $$\mathcal{L}(V, W)$$; it is a vector space. A linear map $$V \to \mathbb{R}$$ is a **linear functional**.

Every linear map sends $$0$$ to $$0$$. A linear map is determined by its values on a basis: if $$v_1, \dots, v_n$$ is a basis of $$V$$ and $$w_1, \dots, w_n \in W$$ are any vectors, there is exactly one linear $$T$$ with $$T v_i = w_i$$, namely $$T(\sum a_i v_i) = \sum a_i w_i$$.

> **Examples.** Differentiation $$D : \mathcal{P}_n \to \mathcal{P}_{n-1}$$. Integration $$f \mapsto \int_a^b f$$ on $$C[a,b]$$ (a functional). Evaluation $$f \mapsto f(c)$$. Expected value $$X \mapsto E[X]$$ on random variables. For an $$m \times n$$ matrix $$A$$, $$x \mapsto A x$$ from $$\mathbb{R}^n$$ to $$\mathbb{R}^m$$. Not linear: $$x \mapsto x + 1$$ (affine, not linear), $$x \mapsto x^2$$.

> **Definition 7.** For $$T \in \mathcal{L}(V, W)$$:
> * the **null space** (kernel) is $$\ker T = \{v \in V : T v = 0\}$$, a subspace of $$V$$;
> * the **range** (image) is $$\operatorname{im} T = \{T v : v \in V\}$$, a subspace of $$W$$.
>
> &#8203;$$T$$ is **injective** iff $$\ker T = \{0\}$$, and **surjective** iff $$\operatorname{im} T = W$$.

For injectivity: $$T u = T v$$ iff $$T(u - v) = 0$$. This is the linear-algebra form of "a solution of $$Ax = b$$, if it exists, is unique exactly when the homogeneous equation $$Ax = 0$$ has only the zero solution".

> **Theorem 5 (rank–nullity).** If $$V$$ is finite-dimensional and $$T \in \mathcal{L}(V, W)$$, then $$\operatorname{im} T$$ is finite-dimensional and
>
> $$
> \dim V = \dim \ker T + \dim \operatorname{im} T.
> $$
>
> *Proof.* Take a basis $$u_1, \dots, u_k$$ of $$\ker T$$ and extend it to a basis $$u_1, \dots, u_k, v_1, \dots, v_r$$ of $$V$$. We claim $$T v_1, \dots, T v_r$$ is a basis of $$\operatorname{im} T$$, which gives $$\dim V = k + r$$. *Spanning:* any $$v = \sum a_i u_i + \sum b_j v_j$$ has $$T v = \sum b_j T v_j$$ since $$T u_i = 0$$. *Independence:* if $$\sum b_j T v_j = 0$$ then $$\sum b_j v_j \in \ker T$$, so $$\sum b_j v_j = \sum c_i u_i$$ for some $$c_i$$; independence of the basis of $$V$$ forces all $$b_j = 0$$. $$\blacksquare$$

The number $$\dim \operatorname{im} T$$ is the **rank** of $$T$$, and $$\dim \ker T$$ is its **nullity**.

> **Corollary 6.** If $$\dim V = \dim W < \infty$$ and $$T \in \mathcal{L}(V, W)$$ then the following are equivalent: $$T$$ is injective; $$T$$ is surjective; $$T$$ is bijective. If $$\dim V > \dim W$$ then no linear map $$V \to W$$ is injective; if $$\dim V < \dim W$$ none is surjective.

> **Example 3 (homogeneous systems).** A homogeneous system of $$m$$ equations in $$n > m$$ unknowns, $$Ax = 0$$, always has a nonzero solution: $$T x = Ax$$ maps $$\mathbb{R}^n \to \mathbb{R}^m$$ and cannot be injective since $$n > m$$.
>
> **Example 4 (no free lunch, linear version).** Let $$D$$ be the $$S \times J$$ payoff matrix of $$J$$ assets in $$S$$ states. A portfolio $$\theta \in \mathbb{R}^J$$ with cost $$p \cdot \theta$$ is an **arbitrage** if it never pays less than nothing and costs nothing or less, with something gained: either $$D \theta \ge 0$$, $$D\theta \ne 0$$ and $$p \cdot \theta \le 0$$, or $$D \theta \ge 0$$ and $$p \cdot \theta < 0$$. If $$J > S$$, then $$\ker D$$ is nonempty by rank–nullity; a nonzero $$\theta \in \ker D$$ is a portfolio with zero payoff in every state. If prices gave it a nonzero cost $$p \cdot \theta$$, then holding $$\theta$$ or $$-\theta$$ would give a negative cost and zero payoff in every state, which is an arbitrage. So no arbitrage requires $$p \cdot \theta = 0$$ for every $$\theta \in \ker D$$: this is the law of one price.

### Isomorphism

> **Definition 8.** $$T \in \mathcal{L}(V, W)$$ is an **isomorphism** if it is bijective; then $$T^{-1}$$ is also linear and $$V, W$$ are called **isomorphic**. Two finite-dimensional spaces are isomorphic iff they have the same dimension.

The choice of a basis $$v_1, \dots, v_n$$ of $$V$$ is exactly an isomorphism $$V \to \mathbb{R}^n$$, $$v \mapsto$$ its coordinate vector. So every $$n$$-dimensional real vector space "is" $$\mathbb{R}^n$$, but not canonically: we have to choose a basis.

---

## 4. Matrix of a linear map; change of basis

Let $$T : V \to W$$ be linear, $$\mathcal{B} = (v_1, \dots, v_n)$$ a basis of $$V$$ and $$\mathcal{C} = (w_1, \dots, w_m)$$ a basis of $$W$$. Write $$T v_j = \sum_{i=1}^m a_{ij} w_i$$. The **matrix of $$T$$** with respect to $$\mathcal{B}$$ and $$\mathcal{C}$$ is $$[T]_{\mathcal{C} \leftarrow \mathcal{B}} = (a_{ij})$$, an $$m \times n$$ matrix whose $$j$$-th column is the coordinate vector of $$T v_j$$. Then coordinates transform by matrix multiplication:

$$
[T v]_{\mathcal{C}} = [T]_{\mathcal{C} \leftarrow \mathcal{B}}\, [v]_{\mathcal{B}}.
$$

Composition of maps corresponds to matrix multiplication: $$[S T] = [S][T]$$. This is the reason matrix multiplication is defined the way it is.

> **Change of basis.** Let $$\mathcal{B}, \mathcal{B}'$$ be two bases of $$V$$ and let $$P$$ be the matrix whose columns are the $$\mathcal{B}'$$ vectors written in $$\mathcal{B}$$ coordinates (the **change of basis matrix**), so $$[v]_{\mathcal{B}} = P [v]_{\mathcal{B}'}$$. If $$T : V \to V$$ has matrix $$A = [T]_{\mathcal{B}}$$ then its matrix in the new basis is
>
> $$
> A' = [T]_{\mathcal{B}'} = P^{-1} A P.
> $$

Two square matrices $$A$$ and $$B$$ are **similar** if $$B = P^{-1} A P$$ for some invertible $$P$$. Similar matrices represent the same linear map in different bases. Properties of $$T$$ itself (rank, determinant, trace, eigenvalues) are properties shared by all similar matrices; Chapters 8 and 10 exploit this. The point of diagonalisation is to find a basis in which $$A'$$ is diagonal.

> **Example 5.** Let $$T$$ on $$\mathbb{R}^2$$ be $$T(x, y) = (3x + y, \, 2y)$$, with matrix $$A = \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix}$$ in the standard basis. In the basis $$b_1 = (1, 0)$$, $$b_2 = (1, -1)$$ we get $$T b_1 = 3 b_1$$ and $$T b_2 = (2, -2) = 2 b_2$$. So $$A' = \begin{pmatrix} 3 & 0 \\ 0 & 2 \end{pmatrix}$$; with $$P = \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix}$$ one checks $$P^{-1} A P = A'$$, and $$A^n = P A'^n P^{-1}$$ is easy to compute.

---

## 5. Quotients, dual space and the first isomorphism theorem

This section is not needed for most applications but shows how rank–nullity is really an isomorphism statement.

> **Quotient space.** For a subspace $$U \subseteq V$$ define $$v \sim w$$ iff $$v - w \in U$$ (an equivalence relation, Chapter 2). The equivalence classes $$v + U$$ form the **quotient space** $$V / U$$ with operations $$(v + U) + (w + U) = (v + w) + U$$ and $$a(v + U) = a v + U$$. Its dimension is $$\dim V - \dim U$$.

> **Theorem 7 (first isomorphism theorem).** For $$T \in \mathcal{L}(V, W)$$, the map $$\tilde{T} : V / \ker T \to \operatorname{im} T$$, $$\tilde{T}(v + \ker T) = T v$$, is a well-defined isomorphism.
>
> *Proof.* If $$v - v' \in \ker T$$ then $$T v = T v'$$, so $$\tilde{T}$$ is well defined. It is linear, surjective by definition of $$\operatorname{im} T$$ and injective: $$\tilde T(v + \ker T) = 0$$ means $$v \in \ker T$$, so the class is the zero class. $$\blacksquare$$

Taking dimensions of both sides gives rank–nullity again.

> **Dual space.** $$V^* = \mathcal{L}(V, \mathbb{R})$$ is the space of linear functionals. If $$v_1, \dots, v_n$$ is a basis of $$V$$, the **dual basis** $$\phi_1, \dots, \phi_n$$ is given by $$\phi_i(v_j) = 1$$ if $$i = j$$ and $$0$$ otherwise; so $$\dim V^* = n$$ and $$\phi_i(v)$$ is the $$i$$-th coordinate of $$v$$. In economics, a price vector $$p$$ is exactly an element of the dual space of the commodity space: it assigns to each bundle $$x$$ a number $$p \cdot x$$ (its value).

---

## Exercises

1. Decide which of the following are subspaces of $$\mathbb{R}^3$$: (a) $$\{x : x_1 = 2 x_2\}$$; (b) $$\{x : x_1 x_2 = 0\}$$; (c) $$\{x : x_1 \ge 0\}$$; (d) $$\{x : x_1 + x_2 + x_3 = 0, \; x_1 = x_3\}$$. For each subspace give a basis.
2. Show that $$(1, 1, 0), (0, 1, 1), (1, 0, 1)$$ is a basis of $$\mathbb{R}^3$$ and find the coordinates of $$(2, 3, 1)$$.
3. Prove: if $$v_1, \dots, v_k$$ are linearly dependent and $$v_{k+1}$$ is any further vector then $$v_1, \dots, v_{k+1}$$ are linearly dependent. Prove that any list containing $$0$$ is dependent.
4. Let $$U = \operatorname{span}\{(1,0,1,0), (0,1,0,1)\}$$ and $$W = \operatorname{span}\{(1,1,1,1), (1,0,0,0)\}$$ in $$\mathbb{R}^4$$. Find $$\dim (U + W)$$ and $$\dim (U \cap W)$$ and check the dimension formula.
5. Let $$T : \mathcal{P}_3 \to \mathcal{P}_3$$ be $$T p = p'$$. Find $$\ker T$$, $$\operatorname{im} T$$, check rank–nullity, and write the matrix of $$T$$ in the basis $$1, x, x^2, x^3$$.
6. Show that if $$T : V \to V$$ satisfies $$T^2 = T$$ (a **projection**) then $$V = \ker T \oplus \operatorname{im} T$$. (Write $$v = (v - T v) + T v$$.)
7. Let $$S, T \in \mathcal{L}(V, V)$$ with $$V$$ finite-dimensional. Prove: if $$S T = I$$ then $$T S = I$$. (Show $$T$$ is injective, hence bijective by Corollary 6.) Show that this fails in infinite dimensions using the shift operators on $$\mathbb{R}^{\mathbb{N}}$$.
8. **Economics.** There are $$S = 3$$ states and two assets with payoffs $$(1, 1, 1)$$ and $$(1, 2, 3)$$. Is the market complete? Which payoffs $$(x_1, x_2, x_3)$$ can be replicated? Add a third asset $$(0, 1, 4)$$: is the market now complete?

*Hints.* (1) (a) and (d) are subspaces, (b) and (c) are not. (4) $$U + W$$ is spanned by four vectors; $$(1,1,1,1) \in U$$, so $$U \cap W \ne \{0\}$$; $$\dim(U + W) = 3$$, $$\dim(U \cap W) = 1$$. (5) $$\ker T$$ = constants, $$\operatorname{im} T = \mathcal{P}_2$$. (8) Replicable payoffs form the plane $$x_1 - 2 x_2 + x_3 = 0$$ (span of two vectors); with the third asset the three payoff vectors are independent.
