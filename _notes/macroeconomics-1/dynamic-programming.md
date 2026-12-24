---
layout: single
title: "Dynamic Programming: the Bellman Equation, the Euler Equation and Value Function Iteration"
date: 2026-12-24
subject: "Macroeconomics I"
part: "Dynamic optimisation"
toc: true
wide: true
order: 10
---

Almost every model in modern macroeconomics asks the same question: *a decision maker lives for many periods; what should she do today, knowing that today's choice changes what she can do tomorrow?* A household decides how much to consume and how much to save. A firm decides how much to invest. A planner decides how much capital to leave for the next generation. Dynamic programming is the method that solves all of these in one way.

This chapter builds the method slowly. We start with a problem that has only two periods and solve it by hand. We then see why the same logic gives the Bellman equation, prove that the Bellman equation has a unique solution (using the contraction mapping theorem from Chapter 5 of the Mathematics notes), derive the Euler equation in two ways, solve a full model in closed form, and finally compute a solution on a computer by iterating. Every step is written out.

**Recommended books, from the gentlest to the most rigorous.**

1. Avinash Dixit, *Optimization in Economic Theory* (Oxford, 2nd edition). A short book, about 200 pages, written like a good conversation. Chapters 9 to 11 introduce the Lagrangian, Hamiltonian and dynamic programming methods using only calculus. If you read only one book to feel comfortable, read this one.
2. David Romer, *Advanced Macroeconomics*. Chapter 2 (Ramsey–Cass–Koopmans, with the phase diagram) and Chapter 4 (real business cycles) are the clearest treatment of the models in this course. Romer says in words what the algebra means.
3. Thomas Sargent and John Stachurski, *Dynamic Programming* and the QuantEcon lectures (quantecon.org, free). Every idea comes with a short program, so you can see the value function converge. The "Cake Eating" and "Optimal Growth" lectures match this chapter exactly.
4. Jérôme Adda and Russell Cooper, *Dynamic Economics: Quantitative Methods and Applications*. Chapters 1 to 3 are a practical introduction with numerical examples.
5. Nancy Stokey, Robert Lucas and Edward Prescott, *Recursive Methods in Economic Dynamics*. Chapters 2 to 4 contain the rigorous proofs that we only sketch here. Read it after you are comfortable with the idea.
6. Lars Ljungqvist and Thomas Sargent, *Recursive Macroeconomic Theory*, Chapters 3 and 4: the standard PhD reference, with many applications.

*Prerequisites: the contraction mapping theorem (Mathematics notes, Chapter 5), concave functions (Chapter 13) and the Kuhn–Tucker theorem (Chapter 14).*

---

## 1. A two-period problem solved by hand

Before any theory, we solve the simplest dynamic problem, so that the later definitions have something to attach to.

> **The cake-eating problem.** You have a cake of size $$W_0 > 0$$ and no way to make more. You must decide how much to eat today ($$c_0$$) and how much to eat tomorrow ($$c_1$$). Your total happiness is $$\ln c_0 + \beta \ln c_1$$, where $$\beta \in (0, 1)$$ is the **discount factor**: a unit of happiness tomorrow is worth only $$\beta$$ units today. The cake does not spoil.

The constraint is $$c_0 + c_1 = W_0$$. Everything you do not eat today is what remains for tomorrow: $$c_1 = W_0 - c_0$$. So there is only one decision, $$c_0$$:

$$
\max_{0 < c_0 < W_0} \; \ln c_0 + \beta \ln (W_0 - c_0).
$$

Differentiate with respect to $$c_0$$ and set to zero. The derivative of $$\ln c_0$$ is $$1 / c_0$$. The derivative of $$\beta \ln (W_0 - c_0)$$ is $$- \beta / (W_0 - c_0)$$ (the minus sign comes from the chain rule, because $$W_0 - c_0$$ falls when $$c_0$$ rises). So

$$
\frac{1}{c_0} = \frac{\beta}{W_0 - c_0} = \frac{\beta}{c_1}.
$$

**Reading the equation.** The left side is the happiness gained by eating one more unit today. The right side is the (discounted) happiness lost tomorrow because that unit is gone. At the best plan these two are equal. Rearranging, $$c_1 = \beta c_0$$: the cake is eaten faster today than tomorrow, because you are impatient. Using $$c_1 = W_0 - c_0$$ gives $$W_0 - c_0 = \beta c_0$$, so

$$
c_0 = \frac{W_0}{1 + \beta}, \qquad c_1 = \frac{\beta W_0}{1 + \beta}.
$$

Check with $$\beta = 1$$ (no impatience): $$c_0 = c_1 = W_0 / 2$$, an equal split. With $$\beta \to 0$$ (extreme impatience), $$c_0 \to W_0$$: eat everything today. Both are what common sense says.

### The same problem solved backwards

Now solve it in a different order, which is the order dynamic programming uses. Start at the **last** period. Suppose you arrive in period 1 with a cake of size $$W_1$$. There is nothing to save for, so you eat all of it: $$c_1 = W_1$$ and the happiness from period 1 on is $$\ln W_1$$. Define

$$
V_1(W_1) = \ln W_1 \qquad \text{(the best you can do from period 1 with cake } W_1\text{)}.
$$

Now go back to period 0. You have cake $$W_0$$. You choose $$c_0$$, which leaves $$W_1 = W_0 - c_0$$ for tomorrow, where it is worth $$V_1(W_1)$$ to you. So your problem in period 0 is

$$
V_0(W_0) = \max_{0 < c_0 < W_0} \; \Big\{ \ln c_0 + \beta V_1(W_0 - c_0) \Big\}.
$$

This is the same maximisation as before, so $$c_0 = W_0 / (1 + \beta)$$ again. The new idea is the **structure**: *to decide today, you only need to know one function, $$V_1$$, which summarises everything about the future.* You do not need to carry the entire tomorrow plan in your head, only its value as a function of what you leave behind.

Plug the answer back in to get $$V_0$$ in closed form: $$c_0 = W_0 / (1+\beta)$$ and $$W_0 - c_0 = \beta W_0 / (1 + \beta)$$, so

$$
V_0(W_0) = \ln \frac{W_0}{1 + \beta} + \beta \ln \frac{\beta W_0}{1 + \beta} = (1 + \beta) \ln W_0 + \beta \ln \beta - (1 + \beta) \ln (1 + \beta).
$$

The coefficient on $$\ln W_0$$ is $$1 + \beta$$, which is larger than the coefficient $$1$$ in $$V_1$$: with two periods left, the cake is worth more than with one period left. Keep this pattern in mind; it returns in Section 5.

### Many periods, backward induction

With $$T + 1$$ periods ($$t = 0, \dots, T$$) the same logic works period by period. Write $$V_{t}(W)$$ for the best total happiness from period $$t$$ to $$T$$ starting with cake $$W$$. Then $$V_T(W) = \ln W$$ and, for $$t < T$$,

$$
V_t(W) = \max_{0 < c < W} \; \Big\{ \ln c + \beta V_{t+1}(W - c) \Big\}. \tag{1}
$$

By induction $$V_t(W) = a_t \ln W + b_t$$ where $$a_t = 1 + \beta + \dots + \beta^{T - t}$$ (we saw $$a_T = 1$$, $$a_{T-1} = 1 + \beta$$). The first-order condition of (1) is $$1/c = \beta a_{t+1} / (W - c)$$, so $$c = W / (1 + \beta a_{t+1}) = W / a_t$$, using $$a_t = 1 + \beta a_{t+1}$$. In words: **eat the fraction $$1/a_t$$ of whatever cake is left.** In period $$0$$:

$$
c_0 = \frac{W_0}{a_0} = \frac{(1 - \beta) W_0}{1 - \beta^{T+1}}.
$$

As the horizon grows ($$T \to \infty$$) and $$\beta^{T+1} \to 0$$, this becomes $$c_0 = (1 - \beta) W_0$$: **eat the fraction $$1 - \beta$$ of the cake every period.** This will be the answer to the infinite horizon problem too, and we will confirm it directly in Section 5.

---

## 2. The language of dynamic programming

We now name the pieces. A dynamic optimisation problem has four ingredients.

* **State variable $$x_t$$.** Everything that matters for today's decision and cannot be changed today: the size of the cake, the capital stock $$k_t$$, a household's wealth $$a_t$$. A good state variable is *sufficient*: given $$x_t$$, the past is irrelevant.
* **Control variable $$u_t$$.** What you choose today: consumption $$c_t$$, investment, hours worked.
* **Law of motion.** How the state evolves: $$x_{t+1} = g(x_t, u_t)$$. For the cake, $$W_{t+1} = W_t - c_t$$.
* **Payoff.** The period reward $$r(x_t, u_t)$$, discounted at rate $$\beta$$. The total is $$\sum_{t=0}^\infty \beta^t r(x_t, u_t)$$.

> **The sequence problem (SP).** Given the initial state $$x_0$$, choose a whole sequence of controls to maximise the discounted sum:
>
> $$
> \max_{\{u_t\}_{t=0}^\infty} \; \sum_{t=0}^\infty \beta^t \, r(x_t, u_t) \quad \text{subject to} \quad x_{t+1} = g(x_t, u_t), \;\; x_0 \text{ given}.
> $$
>
> This is a problem in an infinite number of unknowns. We cannot solve it by differentiating with respect to $$u_0, u_1, u_2, \dots$$ one by one.

It is easier to work with the **next state** as the choice. If $$x' = g(x, u)$$ can be inverted to give $$u$$ as a function of $$(x, x')$$, define $$F(x, x') = r(x, u(x, x'))$$. The sequence problem becomes: choose $$x_1, x_2, \dots$$ to maximise $$\sum \beta^t F(x_t, x_{t+1})$$. For the growth model with full depreciation and production $$f(k)$$, $$F(k, k') = u(f(k) - k')$$.

> **The Bellman equation.** Define the **value function** $$V(x)$$ as the maximum value of the sequence problem when the initial state is $$x$$. Then $$V$$ satisfies
>
> $$
> V(x) = \max_{x' \in \Gamma(x)} \Big\{ F(x, x') + \beta V(x') \Big\} \tag{2}
> $$
>
> where $$\Gamma(x)$$ is the set of feasible next states. The maximiser, written $$x' = h(x)$$, is the **policy function**: it tells you what to do in every possible state.

*Why is (2) true? (The principle of optimality.)* Suppose you are in state $$x$$ and you choose $$x'$$ today. From tomorrow, you face the *same kind of problem* starting from state $$x'$$, with the clock reset (this is where an infinite horizon and a constant $$\beta$$ matter). The best you can do from there is $$V(x')$$, discounted by $$\beta$$ because it arrives one period later. If you did anything other than act optimally from tomorrow on, you could improve your total by switching to the optimal plan from tomorrow, without touching today's choice. So an optimal plan must be optimal from every date onward, and the value of choosing $$x'$$ today is $$F(x, x') + \beta V(x')$$. Choosing the best $$x'$$ gives (2).

Three things are worth stressing.

1. **(2) is an equation in a function.** The unknown is a whole function $$V$$, not a number. It is a *functional equation*. The sequence problem has infinitely many unknown numbers; the Bellman equation has one unknown function.
2. **The solution is a policy function.** The answer to the sequence problem is a number for each date. The answer to the Bellman equation is a rule $$x' = h(x)$$ that works for *any* initial state and for any disturbance that might push you off your planned path. That is why macroeconomists like it: economic agents re-optimise every period, and a rule handles that.
3. **The time subscript has disappeared.** We write $$x$$ for "now" and $$x'$$ for "next period". This is only possible because the problem is the same in every period (stationary).

---

## 3. Does the Bellman equation have a solution? The contraction argument

Before we use (2), we should ask whether it has a solution and whether the solution is unique. Otherwise "the" value function would be meaningless. The answer uses the contraction mapping theorem.

**Setup.** Let $$X \subseteq \mathbb{R}^n$$ be the set of states and assume $$F$$ is bounded and continuous, $$\Gamma$$ is continuous with nonempty compact values, and $$0 < \beta < 1$$. Let $$B(X)$$ be the set of bounded continuous functions $$v : X \to \mathbb{R}$$ with the **sup norm** $$\lVert v \rVert = \sup_{x \in X} \lvert v(x) \rvert$$. (This is a complete metric space; Mathematics notes, Chapter 5.) Define the **Bellman operator** $$T$$, which takes a function $$v$$ and returns a new function $$Tv$$:

$$
(Tv)(x) = \max_{x' \in \Gamma(x)} \Big\{ F(x, x') + \beta v(x') \Big\}.
$$

A solution of the Bellman equation (2) is exactly a **fixed point** of $$T$$, a function with $$TV = V$$. So we have a fixed-point problem, and Chapter 5 gave us the tool.

> **Theorem 1 (Blackwell's sufficient conditions).** Let $$T : B(X) \to B(X)$$ satisfy
>
> (a) **Monotonicity:** if $$v \le w$$ everywhere then $$Tv \le Tw$$ everywhere;
>
> (b) **Discounting:** there is $$\beta \in (0, 1)$$ with $$T(v + a) \le Tv + \beta a$$ for every constant $$a \ge 0$$.
>
> Then $$T$$ is a contraction with modulus $$\beta$$.
>
> *Proof.* Take $$v, w \in B(X)$$. For every $$x$$, $$v(x) \le w(x) + \lVert v - w \rVert$$, so $$v \le w + \lVert v - w \rVert$$ as functions. By monotonicity and then discounting, $$Tv \le T(w + \lVert v - w \rVert) \le Tw + \beta \lVert v - w \rVert$$. So $$Tv - Tw \le \beta \lVert v - w \rVert$$. Reversing the roles of $$v$$ and $$w$$ gives $$Tw - Tv \le \beta \lVert v - w \rVert$$. Together, $$\lVert Tv - Tw \rVert \le \beta \lVert v - w \rVert$$. $$\blacksquare$$

> **Theorem 2 (existence and uniqueness of the value function).** Under the assumptions above, the Bellman operator $$T$$ maps $$B(X)$$ into itself, and has a unique fixed point $$V \in B(X)$$. For any starting function $$v_0$$, the iterates $$v_n = T^n v_0$$ converge to $$V$$, and $$\lVert v_n - V \rVert \le \beta^n \lVert v_0 - V \rVert$$. The maximiser in (2) exists (Berge's maximum theorem, Mathematics Chapter 14) and the policy function is a continuous function if the maximiser is unique.
>
> *Proof.* If $$v$$ is continuous and bounded, then $$Tv$$ is continuous (Berge) and bounded (since $$F$$ and $$v$$ are), so $$T$$ maps $$B(X)$$ to itself. *Monotonicity:* if $$v \le w$$, then for each feasible $$x'$$, $$F(x, x') + \beta v(x') \le F(x, x') + \beta w(x')$$, so the maximum of the left side is at most the maximum of the right side: $$Tv \le Tw$$. *Discounting:* $$T(v + a)(x) = \max_{x'} \{F(x, x') + \beta v(x') + \beta a\} = Tv(x) + \beta a$$. So by Theorem 1 $$T$$ is a contraction with modulus $$\beta$$. The contraction mapping theorem gives the unique fixed point and the convergence rate. $$\blacksquare$$

**What this means in practice.**

* The value function is *the* solution of (2). There is no ambiguity.
* **Value function iteration works.** Start with *any* guess $$v_0$$ (for example, $$v_0 = 0$$), compute $$v_1 = T v_0$$, $$v_2 = T v_1$$, and so on. The sequence converges to $$V$$ at the geometric rate $$\beta^n$$. A patient agent (large $$\beta$$) makes convergence slow, an impatient agent makes it fast. Intuitively, an agent with $$\beta = 0.5$$ barely cares about the distant future, so mistakes in the guess about the distant future wash out quickly.
* The iteration $$v_n = T^n v_0$$ with $$v_0 = 0$$ has a meaning: $$v_n$$ is the value of the **$$n$$-period finite horizon problem**. This is exactly the backward induction of Section 1. The infinite horizon value is the limit as the horizon grows.

*Caution on assumptions.* Boundedness of $$F$$ is a real restriction: log utility $$\ln c$$ is unbounded below as $$c \to 0$$. The theory extends to unbounded returns (Stokey–Lucas–Prescott, Section 4.3; Alvarez and Stokey 1998), and we use that for all the examples below. We state the result in the bounded case because that is where the proof is clean.

> **Theorem 3 (shape of the value function; statement).** Assume in addition that $$X$$ is convex, $$F$$ is strictly concave, and the feasible set $$\{(x, x') : x' \in \Gamma(x)\}$$ is convex. Then $$V$$ is strictly concave and the policy function $$h$$ is a continuous single-valued function. If $$F$$ is increasing in $$x$$ then $$V$$ is increasing. If $$F$$ is continuously differentiable and $$x' = h(x)$$ is interior, then $$V$$ is differentiable and
>
> $$
> V'(x) = F_x(x, h(x)) \qquad \text{(Benveniste–Scheinkman).} \tag{3}
> $$

*Proof idea for concavity.* The operator $$T$$ maps the closed set of concave functions into itself: if $$v$$ is concave, then $$F(x, x') + \beta v(x')$$ is jointly concave in $$(x, x')$$, and a maximum of a jointly concave function over a convex set is concave in the parameter $$x$$ (Mathematics Chapter 13). A fixed point of a contraction that preserves a closed set lies in that set. Concavity makes the maximiser unique (strict concavity).

*Where (3) comes from.* The envelope theorem (Mathematics Chapter 14) says: the derivative of a maximised value with respect to a parameter is the partial derivative of the objective *holding the maximiser fixed*. Here the parameter is $$x$$, so $$V'(x) = F_x(x, x')$$ at $$x' = h(x)$$, and the term $$\beta V'(x') \, \partial x' / \partial x$$ drops out because the first-order condition says it is offset. Section 4 shows this explicitly.

---

## 4. The Euler equation

The Euler equation is the first-order condition of the problem, rewritten so that the unknown value function is gone. It is the working tool of macroeconomics. We derive it in two ways.

### Derivation 1: from the Bellman equation

Take (2) with $$F(x, x') $$ and differentiate the right side with respect to the choice $$x'$$:

$$
F_{x'}(x, x') + \beta V'(x') = 0. \tag{4}
$$

This says: at the optimum, the marginal gain from raising $$x'$$ today, $$F_{x'}$$, balances the discounted marginal value of $$x'$$ tomorrow, $$\beta V'(x')$$. This is not yet useful, because $$V'$$ is unknown. The Benveniste–Scheinkman result (3) removes it. Shift (3) forward one period: $$V'(x') = F_x(x', x'')$$ where $$x'' = h(x')$$. Substitute in (4):

$$
\boxed{ \; F_{x'}(x_t, x_{t+1}) + \beta F_x(x_{t+1}, x_{t+2}) = 0 \; } \tag{5}
$$

This is the **Euler equation**. It connects three consecutive states and contains only the known function $$F$$.

### Derivation 2: by a perturbation argument (no value function needed)

Suppose $$\{x_t^*\}$$ is an optimal path. Change only $$x_{t+1}$$ by a small amount $$\varepsilon$$, keeping every other $$x_s$$ the same. Then only two terms of the sum change: the period-$$t$$ term $$\beta^t F(x_t, x_{t+1})$$ and the period-$$(t+1)$$ term $$\beta^{t+1} F(x_{t+1}, x_{t+2})$$. If the path is optimal, the total cannot rise for any small $$\varepsilon$$, so the derivative with respect to $$\varepsilon$$ at $$0$$ is zero:

$$
\beta^t F_{x'}(x_t, x_{t+1}) + \beta^{t+1} F_x(x_{t+1}, x_{t+2}) = 0.
$$

Dividing by $$\beta^t$$ gives (5) again. This derivation is the one to remember: **an optimal plan cannot be improved by shifting a little resource from one date to the next.**

### The Euler equation in the growth model

Let $$F(k, k') = u(f(k) - k')$$ with $$c = f(k) - k'$$. Then $$F_{k'} = - u'(c)$$ and $$F_k = u'(c) f'(k)$$. Equation (5) becomes

$$
u'(c_t) = \beta f'(k_{t+1}) \, u'(c_{t+1}). \tag{6}
$$

**Reading (6).** Consume one unit less today. You lose $$u'(c_t)$$ units of happiness now. The unit is invested and gives $$f'(k_{t+1})$$ units of output tomorrow, each worth $$u'(c_{t+1})$$ in happiness, discounted by $$\beta$$. At the optimum the loss equals the gain. Equivalently,

$$
\frac{\beta \, u'(c_{t+1})}{u'(c_t)} \cdot f'(k_{t+1}) = 1.
$$

The first factor is the **intertemporal marginal rate of substitution** (the stochastic discount factor in asset pricing), the second is the **marginal return on capital**. The product is one: no profitable shifting of consumption across time is left.

With constant relative risk aversion (CRRA) utility $$u(c) = c^{1 - \sigma} / (1 - \sigma)$$, $$u'(c) = c^{-\sigma}$$ and (6) gives consumption growth $$c_{t+1} / c_t = [\beta f'(k_{t+1})]^{1/\sigma}$$. The parameter $$1 / \sigma$$ is the **elasticity of intertemporal substitution**: a higher return $$f'$$ raises consumption growth, and the effect is stronger when $$\sigma$$ is small (the household is willing to move consumption over time).

### The transversality condition and sufficiency

The Euler equation is a second-order difference equation: it links three dates, so it has many solutions for a given $$k_0$$. One more condition is needed to pick the right one. For the growth model it is the **transversality condition (TVC)**:

$$
\lim_{t \to \infty} \beta^t \, u'(c_t) \, k_{t+1} = 0. \tag{7}
$$

*Meaning.* $$\beta^t u'(c_t)$$ is the present value of one unit of capital at date $$t$$ (what one extra unit of consumption is worth then). So (7) says: **the present value of capital left over at infinity is zero.** If it were positive, the household would be wasting resources by holding capital forever without ever consuming it; it could eat some of it and be better off. Paths that satisfy the Euler equation but violate (7) are not optimal.

> **Theorem 4 (sufficiency).** Let $$F(k, k') = u(f(k) - k')$$ with $$u$$ increasing and strictly concave and $$f$$ concave, so that $$F$$ is concave in $$(k, k')$$. If $$\{k_t^*\}$$ is feasible, satisfies the Euler equation (5) for all $$t$$, and satisfies (7), then it is an optimal path.
>
> *Proof.* Let $$\{k_t\}$$ be any feasible path with the same $$k_0$$. We show the total value of $$\{k_t^*\}$$ is at least that of $$\{k_t\}$$. Because $$F$$ is concave, $$F(k_t, k_{t+1}) \le F(k_t^*, k_{t+1}^*) + F_k^*(t) (k_t - k_t^*) + F_{k'}^*(t) (k_{t+1} - k_{t+1}^*)$$, where $$F^*_k(t)$$ denotes $$F_k$$ evaluated at $$(k_t^*, k_{t+1}^*)$$. Therefore, for a horizon $$T$$,
>
> $$
> \sum_{t=0}^T \beta^t \big[F(k_t^*, k_{t+1}^*) - F(k_t, k_{t+1})\big] \ge \sum_{t=0}^T \beta^t \big[ F_k^*(t) (k_t^* - k_t) + F_{k'}^*(t) (k_{t+1}^* - k_{t+1}) \big].
> $$
>
> Collect the terms that multiply $$k_{t+1}^* - k_{t+1}$$: they are $$\beta^t F_{k'}^*(t) + \beta^{t+1} F_k^*(t+1)$$, which is zero by the Euler equation (5). The term in $$t = 0$$ has $$k_0^* - k_0 = 0$$. What remains from the sum is the last term only: $$\beta^T F_{k'}^*(T) (k_{T+1}^* - k_{T+1}) = - \beta^T u'(c_T^*) (k_{T+1}^* - k_{T+1})$$. Since $$k_{T+1} \ge 0$$ and $$u' > 0$$, this is at least $$- \beta^T u'(c_T^*) k_{T+1}^*$$. By the TVC (7) this lower bound tends to zero as $$T \to \infty$$. So the infinite sum is $$\ge 0$$. $$\blacksquare$$

Notice what the proof shows: concavity turns a first-order condition into a global optimum, the Euler equation makes the telescoping work, and the TVC handles the boundary at infinity. Each of the three assumptions is used once.

---

## 5. Solving a model in closed form: guess and verify

The standard way to solve a Bellman equation by hand is to *guess* the form of $$V$$, plug it in, and check that the guess reproduces itself. If it does, then by uniqueness (Theorem 2) the guess is the value function. We do two examples with every step shown.

### Example 1: the infinite horizon cake

Bellman equation: $$V(W) = \max_{0 < c < W} \{ \ln c + \beta V(W - c) \}$$.

**Guess.** From the finite horizon pattern in Section 1, try $$V(W) = A + B \ln W$$ with unknown constants $$A, B$$.

**First-order condition.** Differentiate the right side with respect to $$c$$, using $$V'(W') = B / W'$$ at $$W' = W - c$$:

$$
\frac{1}{c} - \frac{\beta B}{W - c} = 0 \quad \Longrightarrow \quad W - c = \beta B c \quad \Longrightarrow \quad c = \frac{W}{1 + \beta B}.
$$

Then the amount saved is $$W - c = \beta B W / (1 + \beta B)$$.

**Substitute back.** The right side of the Bellman equation becomes

$$
\ln \frac{W}{1 + \beta B} + \beta A + \beta B \ln \frac{\beta B W}{1 + \beta B} = (1 + \beta B) \ln W + \Big[ \beta A - (1 + \beta B) \ln (1 + \beta B) + \beta B \ln (\beta B) \Big].
$$

**Match coefficients.** The guess says this equals $$A + B \ln W$$ for all $$W$$. The coefficient on $$\ln W$$ gives $$B = 1 + \beta B$$, so

$$
B = \frac{1}{1 - \beta}.
$$

This is $$1 + \beta + \beta^2 + \cdots$$, the limit of the coefficient $$a_0$$ in Section 1. Then $$1 + \beta B = B$$, so the policy is $$c = W / B = (1 - \beta) W$$, **as predicted: eat the fraction $$1 - \beta$$ every period.** (The constant $$A$$ is found from the remaining terms, but is not needed for the policy.) The cake follows $$W_{t+1} = \beta W_t$$, which shrinks geometrically but never reaches zero.

### Example 2: optimal growth with log utility and full depreciation

This is the model of Brock and Mirman (1972) and is the single most useful example in macroeconomics, because it has an exact solution. A planner maximises $$\sum_{t=0}^\infty \beta^t \ln c_t$$ subject to $$k_{t+1} = k_t^\alpha - c_t$$, with $$0 < \alpha < 1$$ (output $$k^\alpha$$, and all capital depreciates in one period). Bellman equation:

$$
V(k) = \max_{0 < k' < k^\alpha} \Big\{ \ln (k^\alpha - k') + \beta V(k') \Big\}.
$$

**Guess:** $$V(k) = A + B \ln k$$.

**First-order condition in $$k'$$.** Using $$V'(k') = B / k'$$:

$$
- \frac{1}{k^\alpha - k'} + \frac{\beta B}{k'} = 0 \quad \Longrightarrow \quad k' = \beta B (k^\alpha - k') \quad \Longrightarrow \quad k' = \frac{\beta B}{1 + \beta B} \, k^\alpha.
$$

Consumption is $$c = k^\alpha - k' = k^\alpha / (1 + \beta B)$$.

**Substitute back.** Write $$\ln c = \alpha \ln k - \ln (1 + \beta B)$$ and $$\ln k' = \ln \frac{\beta B}{1 + \beta B} + \alpha \ln k$$. The right side of the Bellman equation is

$$
\alpha (1 + \beta B) \ln k + \Big[ \beta A - \ln (1 + \beta B) + \beta B \ln \tfrac{\beta B}{1 + \beta B} \Big].
$$

**Match the coefficient on $$\ln k$$:** $$B = \alpha (1 + \beta B)$$, so $$B (1 - \alpha \beta) = \alpha$$ and

$$
B = \frac{\alpha}{1 - \alpha \beta}.
$$

Then $$\beta B = \alpha \beta / (1 - \alpha \beta)$$ and $$1 + \beta B = 1 / (1 - \alpha \beta)$$, so $$\beta B / (1 + \beta B) = \alpha \beta$$. The **policy functions** are

$$
\boxed{ \; k' = \alpha \beta \, k^\alpha, \qquad c = (1 - \alpha \beta) \, k^\alpha. \; }
$$

Both are simple. The household saves the constant fraction $$\alpha \beta$$ of output and consumes the rest. The saving rate does not depend on the capital stock: this is the special feature of log utility with full depreciation (the income and substitution effects of a higher return exactly cancel).

**Check with the Euler equation (6).** $$u'(c) = 1/c$$ and $$f'(k) = \alpha k^{\alpha - 1}$$, so (6) reads $$1 / c_t = \beta \alpha k_{t+1}^{\alpha - 1} / c_{t+1}$$. Substitute the policy: $$c_t = (1 - \alpha\beta) k_t^\alpha$$, $$c_{t+1} = (1 - \alpha\beta) k_{t+1}^\alpha$$. The right side is $$\beta \alpha k_{t+1}^{\alpha - 1} / [(1 - \alpha\beta) k_{t+1}^\alpha] = \alpha\beta / [(1 - \alpha\beta) k_{t+1}]$$, and $$k_{t+1} = \alpha\beta k_t^\alpha$$ so this equals $$1 / [(1 - \alpha\beta) k_t^\alpha] = 1/c_t$$. ✓. The TVC (7) also holds, because $$\beta^t u'(c_t) k_{t+1} = \beta^t \alpha \beta k_t^\alpha / [(1 - \alpha \beta) k_t^\alpha] = \beta^{t+1} \alpha / (1 - \alpha\beta) \to 0$$. By Theorem 4 the path is optimal.

**The dynamics.** The law of motion $$k_{t+1} = \alpha \beta k_t^\alpha$$ is a one-dimensional map. In logs it is linear: $$\ln k_{t+1} = \ln (\alpha \beta) + \alpha \ln k_t$$, which converges (because $$\alpha < 1$$) to the steady state $$\ln k^* = \ln (\alpha \beta) / (1 - \alpha)$$, i.e. $$k^* = (\alpha\beta)^{1/(1-\alpha)}$$. The convergence rate is $$\alpha$$ per period in logs. This is the exact version of the convergence property of the Solow model.

---

## 6. Value function iteration on a computer

For models with no closed form, the contraction argument gives a recipe that always works.

**Algorithm (value function iteration).**

1. Replace the continuous state $$k$$ by a **grid** of points $$k_1 < k_2 < \dots < k_N$$.
2. Guess $$v_0$$, for example $$v_0 \equiv 0$$ at all grid points.
3. For each grid point $$k_i$$, compute $$v_{n+1}(k_i) = \max_j \{ F(k_i, k_j) + \beta v_n(k_j) \}$$, the maximum taken over all grid points $$k_j$$ that are feasible. Record the maximising $$j$$ as the policy.
4. Stop when $$\max_i \lvert v_{n+1}(k_i) - v_n(k_i) \rvert < \text{tol}$$. Because $$T$$ is a contraction, this stopping rule is safe: the distance to the true $$V$$ is at most $$\beta \cdot \text{tol} / (1 - \beta)$$, which follows from the contraction inequality $$\lVert v_{n+1} - V \rVert \le \frac{\beta}{1 - \beta} \lVert v_{n+1} - v_n \rVert$$.

```python
import numpy as np

alpha, beta = 0.3, 0.95
k = np.linspace(0.05, 0.5, 400)               # grid for capital
y = k ** alpha                                 # output at each grid point
c = y[:, None] - k[None, :]                    # consumption for each (k, k') pair
u = np.where(c > 0, np.log(np.maximum(c, 1e-12)), -1e10)   # utility, very bad if c <= 0

v = np.zeros(len(k))
for it in range(2000):
    v_new = np.max(u + beta * v[None, :], axis=1)   # Bellman operator T
    if np.max(np.abs(v_new - v)) < 1e-8:
        break
    v = v_new

policy = k[np.argmax(u + beta * v[None, :], axis=1)]       # k'(k)
# Compare with the exact policy alpha * beta * k**alpha
print(it, np.max(np.abs(policy - alpha * beta * k ** alpha)))
```

The numerical policy differs from $$\alpha \beta k^\alpha$$ only by the grid spacing, which is a good check on the code. This is the reason we studied the log model in closed form: it is a test bed for numerical methods. Faster alternatives are **policy function iteration** (Howard's algorithm: fix a policy, solve the linear equation for its value, improve the policy; it converges in few steps) and the **endogenous grid method** of Carroll (2006), which uses the Euler equation to avoid the maximisation.

*Worked iteration for the cake.* With $$v_0 = 0$$: $$v_1(W) = \max_c \ln c = \ln W$$. Then $$v_2(W) = \max_c \{\ln c + \beta \ln (W - c)\}$$, which by Section 1 equals $$(1 + \beta) \ln W + \text{const}$$. The coefficient on $$\ln W$$ in $$v_n$$ is $$1 + \beta + \dots + \beta^{n-1}$$, which converges to $$1/(1-\beta)$$, exactly the $$B$$ we found. The iteration *is* the backward induction of Section 1.

---

## 7. Uncertainty: the stochastic Bellman equation

Real decisions are made under uncertainty. Suppose a random shock $$z_t$$ (productivity, say) follows a Markov process: the distribution of $$z_{t+1}$$ depends only on $$z_t$$. The state is now the pair $$(k, z)$$, and the household chooses $$k'$$ knowing $$z$$ but not $$z'$$. The Bellman equation changes in one place: the continuation value becomes an **expectation**,

$$
V(k, z) = \max_{k'} \Big\{ u\big(f(k, z) - k'\big) + \beta \, \mathbb{E}\big[ V(k', z') \mid z \big] \Big\}. \tag{8}
$$

Everything in Sections 3 to 5 carries over: $$T$$ is still a contraction (expectation is monotone and linear, so the Blackwell conditions hold), the value function is unique, and the Euler equation becomes

$$
u'(c_t) = \beta \, \mathbb{E}_t \big[ f_k(k_{t+1}, z_{t+1}) \, u'(c_{t+1}) \big]. \tag{9}
$$

In words: *the marginal loss from consuming one unit less today equals the expected discounted marginal gain tomorrow.* Because of the expectation, it is the whole distribution of tomorrow's marginal utility that matters, not only its mean; with a convex $$u'$$ (risk aversion with prudence), higher uncertainty raises saving: **precautionary saving**.

> **Example 3 (Brock–Mirman with shocks).** Let $$f(k, z) = z k^\alpha$$ with $$\ln z_t$$ i.i.d. and $$u = \ln$$. Guess $$V(k, z) = A + B \ln k + C \ln z$$. The same algebra as Example 2 (the extra term in $$\mathbb{E}$$ is $$\beta C \mathbb{E}[\ln z']$$, a constant) gives $$B = \alpha / (1 - \alpha\beta)$$ and the policies
>
> $$
> k' = \alpha \beta \, z k^\alpha, \qquad c = (1 - \alpha\beta) \, z k^\alpha.
> $$
>
> The saving rate is again $$\alpha \beta$$ regardless of the shock. The shock moves output one for one, and consumption and investment both move in proportion. In logs, $$\ln k_{t+1} = \ln \alpha\beta + \alpha \ln k_t + \ln z_t$$: an AR(1) process driven by the productivity shock. This is the cleanest example of how a random technology shock creates persistent fluctuations in output, which is the idea behind real business cycle models (next chapters).

---

## 8. Common mistakes

* **Forgetting the TVC.** An Euler-equation path can be explosive (consumption $$\to 0$$ with ever more capital). Only one path through $$(k_0, \cdot)$$, the **saddle path**, satisfies both the Euler equation and (7).
* **Mixing up the state and the control.** The state is a stock inherited from the past ($$k_t$$). The control is a choice made now ($$c_t$$ or $$k_{t+1}$$). Always write the law of motion first.
* **Differentiating $$V(x')$$ as though $$x'$$ were fixed.** In the first-order condition (4) $$x'$$ is a choice, so $$V'(x')$$ appears. In the envelope step (3) the $$x'$$ derivative disappears, because it is zero at the optimum.
* **Using the Euler equation without the budget constraint.** The Euler equation says *how consumption moves*. The budget constraint (and TVC) says *at which level it starts*.

---

## Exercises

1. In the finite horizon cake problem with $$T + 1$$ periods, show by induction that $$V_t(W) = a_t \ln W + b_t$$ with $$a_t = 1 + \beta a_{t+1}$$, and that the optimal policy is $$c_t = W_t / a_t$$. Compute $$c_0$$ for $$T = 2$$ and $$\beta = 0.9$$.
2. The cake problem with CRRA utility $$u(c) = c^{1-\sigma} / (1 - \sigma)$$, $$\sigma \ne 1$$. Guess $$V(W) = B W^{1 - \sigma} / (1 - \sigma)$$ and find $$B$$ and the policy. For what values of $$\beta$$ and $$\sigma$$ is $$B$$ finite and positive?
3. Prove that the Bellman operator for the cake problem (with a bounded utility function) satisfies the two Blackwell conditions, and hence is a contraction with modulus $$\beta$$.
4. Derive the Euler equation for the household problem $$\max \sum \beta^t u(c_t)$$ subject to $$a_{t+1} = R (a_t - c_t)$$ ($$R$$ is the gross interest rate) by (a) the perturbation argument, and (b) the Bellman equation and the envelope condition. Show that if $$\beta R = 1$$, consumption is constant over time.
5. In Example 2, take $$\alpha = 0.3$$, $$\beta = 0.95$$. Compute the steady state $$k^*$$, the saving rate, and the number of periods needed to close half of the gap $$\ln k_0 - \ln k^*$$.
6. Run the value function iteration code of Section 6 for $$\beta = 0.5$$ and $$\beta = 0.95$$ and compare the number of iterations needed. Explain the difference using the contraction modulus.
7. Verify that the policy $$k' = \alpha \beta k^\alpha$$ satisfies the transversality condition (7). Then explain in words why a plan that saves a larger fraction of output forever can satisfy the budget constraint but is not optimal.
8. In the stochastic growth model (Example 3), compute $$\mathbb{E}[\ln k_{t+1} - \ln k_t]$$ in the long run and the variance of $$\ln k_t$$ in the stationary distribution when $$\ln z_t \sim N(0, s^2)$$ i.i.d.
9. **Economics (precautionary saving).** Let $$u(c) = - e^{-\gamma c} / \gamma$$ and let income in period 2 be risky. Show that an increase in the variance of income raises saving in period 1. (Hint: use Jensen's inequality and $$u''' > 0$$.)
10. **Economics (consumption-savings with a borrowing limit).** A household has income $$y$$ each period, wealth $$a_t$$, interest rate $$r$$ with $$\beta (1 + r) = 1$$ and cannot borrow ($$a_{t+1} \ge 0$$). Write the Bellman equation. Explain why consumption equals income when wealth is zero and income is below its average, and why the Euler equation then holds only as an inequality, $$u'(c_t) \ge \beta (1+r) \mathbb{E}_t u'(c_{t+1})$$.

*Hints.* (1) $$a_T = 1$$, $$a_{T-1} = 1 + \beta$$, $$a_{T-2} = 1 + \beta + \beta^2$$. For $$T = 2$$: $$a_0 = 1 + 0.9 + 0.81 = 2.71$$, so $$c_0 = W_0 / 2.71 = 0.369 \, W_0$$. (2) The first-order condition is $$c^{-\sigma} = \beta B (W - c)^{-\sigma}$$, so $$W - c = (\beta B)^{1/\sigma} c$$, $$c = W / (1 + (\beta B)^{1/\sigma})$$. Matching the coefficient gives $$B = (1 + (\beta B)^{1/\sigma})^{\sigma}$$. Define $$\theta = \beta^{1/\sigma}$$. Then $$B^{1/\sigma} = 1 + \theta B^{1/\sigma}$$, so $$B^{1/\sigma} = 1/(1 - \theta)$$ and $$B = (1 - \beta^{1/\sigma})^{-\sigma}$$; it is finite and positive for all $$\beta \in (0,1)$$. The policy is $$c = (1 - \beta^{1/\sigma}) W$$. (3) Monotone: larger $$v$$ gives larger values for every $$c$$. Discounting: $$T(v + a) = Tv + \beta a$$. (4) Perturbation: lower $$c_t$$ by $$\varepsilon$$, raise $$c_{t+1}$$ by $$R \varepsilon$$. Result: $$u'(c_t) = \beta R \, u'(c_{t+1})$$. If $$\beta R = 1$$, $$u'(c_t) = u'(c_{t+1})$$ and since $$u'$$ is strictly decreasing, $$c_t = c_{t+1}$$. (5) $$k^* = (0.285)^{1/0.7} = 0.1665$$. Saving rate $$\alpha\beta = 0.285$$. The gap in logs shrinks by the factor $$\alpha = 0.3$$ each period, so half is closed in $$\ln 0.5 / \ln 0.3 = 0.58$$ periods, less than one period. (6) The error shrinks like $$\beta^n$$: to reach $$10^{-8}$$ from an error of order one needs about $$n = \ln 10^{-8} / \ln \beta$$ iterations: roughly 27 for $$\beta = 0.5$$ and 360 for $$\beta = 0.95$$. (7) Along the policy, $$\beta^t u'(c_t) k_{t+1} = \beta^{t+1} \alpha / (1 - \alpha \beta) \to 0$$ (computed in Example 2). A plan that saves too much has $$\beta^t u'(c_t) k_{t+1}$$ not going to zero, so it leaves capital unused at infinity; eating some of it earlier makes the household better off, as in the proof of Theorem 4. (8) $$\ln k_{t+1} = \ln \alpha \beta + \alpha \ln k_t + \ln z_t$$ is an AR(1) with persistence $$\alpha$$; its stationary mean is $$\ln (\alpha\beta)/(1 - \alpha)$$ (with $$\mathbb{E} \ln z = 0$$) and its stationary variance is $$s^2 / (1 - \alpha^2)$$. (9) Marginal utility $$u'(c) = e^{-\gamma c}$$ is convex since $$u''' > 0$$. By Jensen, $$\mathbb{E}\, u'(c_2) > u'(\mathbb{E} c_2)$$, so the right side of the Euler equation rises with the variance, and the household saves more to restore the equality. (10) $$V(a, y) = \max_{0 \le a' \le (1+r) a + y} \{ u((1+r) a + y - a') + \beta \mathbb{E} V(a', y') \}$$. With $$a = 0$$ and low $$y$$, the household would like to borrow to smooth consumption, but cannot, so the constraint binds and the multiplier on it makes the Euler equation hold as an inequality.
