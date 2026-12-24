---
layout: single
title: "Chapter 7. Matrices and Systems of Linear Equations"
date: 2026-12-24
subject: "Mathematics for Economists"
part: "III. Linear algebra"
toc: true
order: 9
---

A system of linear equations is the basic computational problem of linear algebra and, through the first-order conditions of quadratic problems, of economics. This chapter treats matrices as linear maps (Chapter 6), solves systems by elimination, proves that row rank equals column rank, describes the four fundamental subspaces, and factorises a matrix as $$A = LU$$. The input–output model of Leontief closes the chapter.

**Books.** Strang, *Linear Algebra and Its Applications*, Chapters 1–2 (the best treatment of elimination and the four subspaces); Trefethen and Bau, *Numerical Linear Algebra*, Lectures 20–21; Horn and Johnson, *Matrix Analysis*, Chapter 0; Simon and Blume, Chapters 6–8.

*Prerequisites: Chapter 6.*

---

## 1. Matrices and their algebra

An $$m \times n$$ matrix $$A = (a_{ij})$$ has $$m$$ rows and $$n$$ columns. The **transpose** $$A^T$$ is the $$n \times m$$ matrix with $$(A^T)_{ij} = a_{ji}$$. If $$A$$ is $$m \times n$$ and $$B$$ is $$n \times p$$, the **product** $$AB$$ is $$m \times p$$ with

$$
(AB)_{ij} = \sum_{k=1}^n a_{ik} b_{kj}.
$$

Three ways to read $$AB$$, all useful: (i) entry $$(i, j)$$ is row $$i$$ of $$A$$ dotted with column $$j$$ of $$B$$; (ii) column $$j$$ of $$AB$$ is $$A$$ times column $$j$$ of $$B$$, a linear combination of the columns of $$A$$; (iii) row $$i$$ of $$AB$$ is row $$i$$ of $$A$$ times $$B$$, a combination of the rows of $$B$$. Also $$AB = \sum_k (\text{column } k \text{ of } A)(\text{row } k \text{ of } B)$$, a sum of rank-one matrices.

> **Rules.** Matrix multiplication is associative, $$(AB)C = A(BC)$$, and distributive, but **not commutative** in general: $$AB \ne BA$$. $$(AB)^T = B^T A^T$$. There can be nonzero $$A, B$$ with $$AB = 0$$.
>
> *Example.* $$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$$ but the reverse product is $$\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$$.

A square matrix $$A$$ is **invertible** (nonsingular) if there is a matrix $$A^{-1}$$ with $$A A^{-1} = A^{-1} A = I$$. The inverse, if it exists, is unique, and $$(AB)^{-1} = B^{-1} A^{-1}$$, $$(A^T)^{-1} = (A^{-1})^T$$. By Corollary 6 of Chapter 6, a one-sided inverse of a square matrix is automatically two-sided.

> **Special types.** Diagonal; upper (lower) triangular; symmetric ($$A^T = A$$); skew-symmetric ($$A^T = -A$$); orthogonal ($$Q^T Q = I$$); permutation matrices (one 1 in each row and column); idempotent ($$A^2 = A$$, e.g. the projections of the regression chapter); nonnegative ($$a_{ij} \ge 0$$) and stochastic (nonnegative with rows summing to one).

### The linear map of a matrix

An $$m \times n$$ matrix $$A$$ defines $$T_A : \mathbb{R}^n \to \mathbb{R}^m$$, $$x \mapsto Ax$$. Its range is the **column space** $$C(A)$$, the span of the columns of $$A$$; its kernel is the **null space** $$N(A) = \{x : Ax = 0\}$$. The equation $$Ax = b$$ is solvable iff $$b \in C(A)$$. Similarly the **row space** is $$C(A^T)$$ and the **left null space** is $$N(A^T)$$.

---

## 2. Gaussian elimination

To solve $$Ax = b$$, we write the **augmented matrix** $$(A \mid b)$$ and apply **elementary row operations**: (R1) add a multiple of one row to another; (R2) swap two rows; (R3) multiply a row by a nonzero scalar. These operations do not change the solution set, because each can be undone by another elementary operation.

> **Elementary matrices.** Each row operation is left multiplication by an invertible **elementary matrix** $$E$$ (the identity with that operation applied). So elimination replaces $$(A \mid b)$$ by $$(EA \mid E b)$$ with $$E$$ invertible, and $$Ax = b \iff EAx = Eb$$.

**Algorithm.** Work column by column. In column $$j$$, find a **pivot**: a nonzero entry in the current row $$r$$ or below (swap it up if needed). Subtract multiples of the pivot row from the rows below to create zeros under the pivot. Move to the next row and column. The result is a **row echelon form** $$U$$: a staircase, with every entry below a pivot equal to zero. Continuing upward (clearing above each pivot and scaling pivots to $$1$$) gives the unique **reduced row echelon form** (RREF) $$R$$.

> **Example 1.** Solve
>
> $$
> \begin{aligned} x + 2y + z &= 4 \\ 2x + 5y + 2z &= 11 \\ x + 3y + 3z &= 8 \end{aligned}
> $$
>
> The augmented matrix (last column is the right-hand side) is $$\left(\begin{array}{cccc} 1 & 2 & 1 & 4 \\ 2 & 5 & 2 & 11 \\ 1 & 3 & 3 & 8 \end{array}\right)$$.
>
> Pivot $$1$$ in column 1. $$R_2 \to R_2 - 2R_1$$ gives $$(0, 1, 0 \mid 3)$$. $$R_3 \to R_3 - R_1$$ gives $$(0, 1, 2 \mid 4)$$.
>
> Pivot $$1$$ in column 2 (row 2). $$R_3 \to R_3 - R_2$$ gives $$(0, 0, 2 \mid 1)$$.
>
> Back-substitution: $$2z = 1$$ so $$z = 1/2$$; $$y = 3$$ (second row, no $$z$$ term); $$x = 4 - 2y - z = 4 - 6 - 1/2 = -5/2$$. Check the third original equation: $$-5/2 + 9 + 3/2 = 8$$. ✓.

### Pivots, free variables and the solution set

After reaching echelon form, columns containing a pivot are **pivot columns**, and the others are **free columns**. The number of pivots is the **rank** $$r$$ of $$A$$. For $$Ax = b$$:

* **No solution** if some row reads $$(0 \; \cdots \; 0 \mid c)$$ with $$c \ne 0$$ (inconsistent).
* **Exactly one solution** if consistent and there are no free columns ($$r = n$$).
* **Infinitely many solutions** if consistent and $$r < n$$: the free variables are arbitrary and the pivot variables are determined by them. The solution set is $$x_p + N(A)$$, a **particular solution** plus the null space, with $$\dim N(A) = n - r$$.

> **Theorem 1.** If $$x_p$$ solves $$Ax = b$$ then the solution set is $$\{x_p + z : z \in N(A)\}$$.
>
> *Proof.* $$A(x_p + z) = b + 0 = b$$; conversely if $$Ax = b$$ then $$A(x - x_p) = 0$$. $$\blacksquare$$

> **Example 2 (a system with free variables).** $$x + 2y + z = 4$$ and $$2x + 4y + 3z = 11$$. Eliminate: $$R_2 \to R_2 - 2R_1$$ gives $$z = 3$$. So $$x + 2y = 1$$. The pivot columns are $$x$$ and $$z$$; $$y$$ is free. The solution is $$(x, y, z) = (1 - 2t, t, 3) = (1, 0, 3) + t(-2, 1, 0)$$ for all $$t \in \mathbb{R}$$: a line, the particular solution $$(1,0,3)$$ plus the null space spanned by $$(-2, 1, 0)$$.

---

## 3. Rank and the four fundamental subspaces

> **Theorem 2 (row rank = column rank).** For every matrix $$A$$, $$\dim C(A) = \dim C(A^T)$$. This common number is the **rank** of $$A$$.
>
> *Proof.* Row operations are multiplication on the left by invertible matrices, so they do not change the row space, and they do not change the linear dependencies among the columns (if $$E$$ is invertible then $$Ax = 0 \iff EAx = 0$$). Reduce $$A$$ to RREF $$R$$. The pivot columns of $$R$$ are standard unit vectors, so they are independent and every other column of $$R$$ is a combination of them: the rank of the column space of $$R$$ is the number $$r$$ of pivots. Since dependencies among columns are the same for $$A$$ and $$R$$, the corresponding $$r$$ columns of $$A$$ form a basis of $$C(A)$$, so $$\dim C(A) = r$$. The nonzero rows of $$R$$ are $$r$$ independent vectors and span the row space, so $$\dim C(A^T) = r$$. $$\blacksquare$$

> **Theorem 3 (the four fundamental subspaces).** Let $$A$$ be $$m \times n$$ with rank $$r$$. Then
>
> | Subspace | Lives in | Dimension |
> |---|---|---|
> | Column space $$C(A)$$ | $$\mathbb{R}^m$$ | $$r$$ |
> | Null space $$N(A)$$ | $$\mathbb{R}^n$$ | $$n - r$$ |
> | Row space $$C(A^T)$$ | $$\mathbb{R}^n$$ | $$r$$ |
> | Left null space $$N(A^T)$$ | $$\mathbb{R}^m$$ | $$m - r$$ |
>
> Moreover $$N(A)$$ is the **orthogonal complement** of $$C(A^T)$$ in $$\mathbb{R}^n$$ and $$N(A^T)$$ is the orthogonal complement of $$C(A)$$ in $$\mathbb{R}^m$$.
>
> *Proof.* The dimensions follow from Theorem 2 and rank–nullity applied to $$A$$ and $$A^T$$. Orthogonality: $$x \in N(A)$$ iff each row of $$A$$ has dot product $$0$$ with $$x$$ iff $$x$$ is orthogonal to the row space; the dimensions add up to $$n$$, so $$N(A)$$ is the whole orthogonal complement (Chapter 9). The second statement is the same for $$A^T$$. $$\blacksquare$$

The consequence for solvability is the **Fredholm alternative**: either $$Ax = b$$ has a solution or there is $$y$$ with $$A^T y = 0$$ and $$y^T b \ne 0$$, but not both. (If $$b \notin C(A)$$, then $$b$$ has a component in $$N(A^T)$$.) The second alternative is a certificate of infeasibility, the basis of duality theory (Farkas' lemma for inequalities, in the convexity chapter).

> **Theorem 4 (square matrices).** For an $$n \times n$$ matrix $$A$$ the following are equivalent: (a) $$A$$ is invertible; (b) $$\operatorname{rank} A = n$$ (full rank); (c) $$Ax = 0$$ has only the solution $$x = 0$$; (d) $$Ax = b$$ has a solution for every $$b$$; (e) the columns of $$A$$ are linearly independent; (f) the columns of $$A$$ span $$\mathbb{R}^n$$; (g) $$A^T$$ is invertible; (h) $$\det A \ne 0$$ (Chapter 8).

> **Computing $$A^{-1}$$.** Apply row operations to the block matrix $$(A \mid I)$$ until the left block is $$I$$; the right block is then $$A^{-1}$$. (Since the row operations amount to multiplying by $$A^{-1}$$ on the left: $$A^{-1}(A \mid I) = (I \mid A^{-1})$$.) For a $$2 \times 2$$ matrix: $$\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \dfrac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$.

---

## 4. The LU factorisation

Elimination records a factorisation. Suppose no row swaps are needed. Each elimination step has the form $$E_{ij}(-\ell_{ij})$$: subtract $$\ell_{ij}$$ times row $$j$$ from row $$i$$ ($$i > j$$). After all steps, $$E_k \cdots E_1 A = U$$ with $$U$$ upper triangular. Each $$E$$ is lower triangular with inverse $$E^{-1}$$ also lower triangular, so

$$
A = E_1^{-1} \cdots E_k^{-1} U = L U,
$$

where $$L$$ is **unit lower triangular** (ones on the diagonal) with the multipliers $$\ell_{ij}$$ placed below the diagonal. This is the **LU factorisation**. The surprising fact is that the multipliers do not interfere: $$L$$ is simply the table of multipliers.

> **Example 3.** For the matrix of Example 1, $$A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 5 & 2 \\ 1 & 3 & 3 \end{pmatrix}$$ the multipliers were $$\ell_{21} = 2$$, $$\ell_{31} = 1$$, $$\ell_{32} = 1$$, and $$U = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$$. Then
>
> $$
> A = \begin{pmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 1 & 1 & 1 \end{pmatrix} \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}.
> $$
>
> Multiplying out confirms it: row 2 is $$2(1,2,1) + (0,1,0) = (2,5,2)$$; row 3 is $$(1,2,1) + (0,1,0) + (0,0,2) = (1,3,3)$$.

**Solving with LU.** To solve $$Ax = b$$: first $$Ly = b$$ by forward substitution, then $$Ux = y$$ by back substitution. Each costs about $$n^2$$ operations, whereas the factorisation itself costs about $$\tfrac{2}{3} n^3$$; so once $$A$$ is factorised, many right-hand sides are cheap. This is how statistical software solves linear systems.

> **Pivoting.** If a pivot position holds $$0$$ (or a tiny number, which amplifies rounding error) we swap rows. In general $$PA = LU$$ with $$P$$ a permutation matrix (**partial pivoting**: pick the entry of largest absolute value in the column). Every invertible matrix has such a factorisation.
>
> **When $$A$$ is symmetric positive definite** (Chapter 11) one has the **Cholesky factorisation** $$A = L L^T$$, with $$L$$ lower triangular with positive diagonal; it needs half the work of LU and is the standard way to simulate correlated normal variables and to solve normal equations.

---

## 5. Application: the Leontief input–output model

An economy has $$n$$ industries. Let $$a_{ij} \ge 0$$ be the amount of good $$i$$ needed to produce one unit of good $$j$$, so $$A = (a_{ij})$$ is the **input (technology) matrix**. If $$x$$ is the vector of gross outputs and $$d$$ the vector of final demands, the output balance is

$$
x = A x + d \quad \Longleftrightarrow \quad (I - A) x = d.
$$

> **Theorem 5 (Hawkins–Simon / Leontief).** Let $$A \ge 0$$ be a square matrix. The following are equivalent: (a) $$(I - A)^{-1}$$ exists and is nonnegative; (b) for every $$d \ge 0$$ the system $$(I - A) x = d$$ has a solution $$x \ge 0$$; (c) the spectral radius of $$A$$ is less than $$1$$. In this case $$(I - A)^{-1} = I + A + A^2 + A^3 + \cdots$$.

The series form has a clear economic reading: to deliver $$d$$ we first produce $$d$$, then the inputs $$A d$$ needed to produce $$d$$, then the inputs $$A^2 d$$ needed to produce those inputs, and so on. (A proof of the equivalence uses Perron–Frobenius, Chapter 10.) A sufficient condition is that every column sum of $$A$$ is below one: each industry uses less than one unit of inputs to produce one unit of output, so the economy is productive.

> **Example 4.** Two sectors with $$A = \begin{pmatrix} 0.2 & 0.3 \\ 0.4 & 0.1 \end{pmatrix}$$ and final demand $$d = (10, 20)^T$$. Then $$I - A = \begin{pmatrix} 0.8 & -0.3 \\ -0.4 & 0.9 \end{pmatrix}$$, whose determinant is $$0.72 - 0.12 = 0.60$$. Using the $$2 \times 2$$ inverse formula,
>
> $$
> (I - A)^{-1} = \frac{1}{0.6} \begin{pmatrix} 0.9 & 0.3 \\ 0.4 & 0.8 \end{pmatrix}, \qquad x = (I - A)^{-1} d = \frac{1}{0.6} \begin{pmatrix} 9 + 6 \\ 4 + 16 \end{pmatrix} = \begin{pmatrix} 25 \\ 100/3 \end{pmatrix}.
> $$
>
> Gross output of sector 1 is $$25$$ and of sector 2 is about $$33.3$$; both exceed final demand because of intermediate use. The column sums of $$A$$ are $$0.6$$ and $$0.4$$, both below one, as the theorem requires.

---

## Exercises

1. Solve by elimination, writing each row operation: $$2x + y - z = 1$$, $$x + 3y + 2z = 13$$, $$3x - y + z = 4$$. Then compute the LU factorisation of the coefficient matrix.
2. For $$A = \begin{pmatrix} 1 & 2 & 0 & 1 \\ 2 & 4 & 1 & 4 \\ 3 & 6 & 1 & 5 \end{pmatrix}$$ find the RREF, the rank, and bases for $$C(A)$$, $$N(A)$$, $$C(A^T)$$ and $$N(A^T)$$. Check the dimension count of Theorem 3.
3. For which values of $$a$$ does $$x + y + z = 1$$, $$x + a y + z = 2$$, $$x + y + a z = 3$$ have (i) no solution, (ii) exactly one solution, (iii) infinitely many?
4. Find the inverse of $$\begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 5 & 6 & 0 \end{pmatrix}$$ by reducing $$(A \mid I)$$.
5. Prove that $$\operatorname{rank}(AB) \le \min\{\operatorname{rank} A, \operatorname{rank} B\}$$. Show also that $$\operatorname{rank}(A^T A) = \operatorname{rank}(A)$$ by showing $$N(A^T A) = N(A)$$ (if $$A^T A x = 0$$ then $$\lVert A x \rVert^2 = x^T A^T A x = 0$$).
6. Show that if $$A$$ is invertible and $$A = LU$$ and also $$A = L'U'$$ with unit lower triangular $$L, L'$$ then $$L = L'$$ and $$U = U'$$.
7. **Economics (Leontief).** Take $$A = \begin{pmatrix} 0.1 & 0.5 \\ 0.3 & 0.2 \end{pmatrix}$$. Compute $$(I - A)^{-1}$$, the output needed for final demand $$(1, 0)^T$$ and the series $$I + A + A^2$$ to see that it approaches $$(I - A)^{-1}$$.
8. **Economics (OLS normal equations).** For a data matrix $$X$$ of full column rank, explain why $$X^T X$$ is invertible (Exercise 5). What goes wrong with $$X^T X$$ when two regressors are perfectly collinear?

*Hints.* (1) Adding the first and third equations gives $$5x = 5$$; the solution is $$(x, y, z) = (1, 2, 3)$$. (3) The determinant is $$(a-1)^2$$. For $$a \ne 1$$ there is a unique solution; for $$a = 1$$ the equations read $$x + y + z = 1, 2, 3$$, which is inconsistent, so case (iii) never occurs. (5) $$C(AB) \subseteq C(A)$$ and row spaces similarly. (8) Perfect collinearity makes the columns dependent, so $$N(X) \ne 0$$ and $$X^T X$$ is singular.
