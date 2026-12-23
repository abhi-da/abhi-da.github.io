---
layout: single
title: "Romer (1990)"
date: 2026-12-06
subject: "Macroeconomics I"
toc: true
wide: true
order: 5
---
<style>
  /* Override theme container limits for screen view */
  body, 
  main, 
  article, 
  .container, 
  .wrapper, 
  .content, 
  .post-content {
    max-width: 100% !important;
    width: 100% !important;
    margin: 0 auto !important;
  }
  table {
    width: 100% !important;
    display: table !important;
  }

  .back-btn {
    padding: 8px 16px;
    font-size: 14px;
    font-weight: 500;
    border-radius: 6px;
    cursor: pointer;
    border: 1px solid transparent;
    transition: background-color 0.2s ease;
  }

  .back-btn:first-child {
    background-color: transparent;
    color: #555;
    border-color: #ccc;
  }
  .back-btn:first-child:hover {
    background-color: #f0f0f0;
    color: #000;
  }

  .back-btn:last-child {
    background-color: #2563eb;
    color: #ffffff;
  }
  .back-btn:last-child:hover {
    background-color: #1d4ed8;
  }

  @media print {
    @page {
      margin: 0.5in;
    }
    .no-print {
      display: none !important;
    }
  }
</style>

<div class="no-print" style="display: flex; gap: 10px; margin-bottom: 20px;">
  <button class="back-btn" onclick="history.back()">← Back</button>
  <button class="back-btn" onclick="window.print()">📄 Download as PDF</button>
</div>
---


# Romer (1990)

**Endogenous Technological Change**

*Notes, Macroeconomics I*


---

**Contents**

- Mathematical Preliminaries
- 1  The Economy and Its Assumptions
- 2  The Final-Good Sector
- 3  The Intermediate-Goods Monopolist
- 4  Aggregate Output and Income Shares
- 5  Free Entry and the Value of a Patent
- 6  Households
- 7  General Equilibrium
- 8  The Balanced Growth Path
- 9  Comparative Statics and Scale Effects
- 10  The Social Planner and Welfare
- 11  Past-Year Questions and Solutions
- Summary

---

## Mathematical Preliminaries

The derivations below use the following standard results without re-deriving them. Each row states the formula, its meaning, and where it is used. Tags (P.1), (P.2), … refer to the rows of this section.

### A. Interest and compounding

Let $$V_0$$ be an initial sum, $$r$$ the interest rate and $$T$$ the number of periods.

| Line                                                                                         | Justification                                                                                                                                                                                       |
|:---------------------------------------------------------------------------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| $$\displaystyle V_T=V_0(1+r)^T$$ (P.1)                                                         | **Compound interest, once per period.** Interest is earned on interest. In discrete time, one unit saved today yields $$R=1+r$$ units next period.                                                    |
| $$\displaystyle \lim_{m\to\infty}\Big(1+\frac rm\Big)^{mT}=e^{rT},\qquad V_T=V_0e^{rT}$$ (P.2) | **Continuous compounding**: interest is credited $$m$$ times per period, with $$m\to\infty$$. The Romer model is set in continuous time, so $$r$$ is a continuously compounded rate (Sections 5.3 and 6). |
| $$\displaystyle \dot B(s)=r(s)B(s)$$ (P.3)                                                     | The differential form of (P.2): a balance $$B$$ grows at the instantaneous rate $$r(s)$$.                                                                                                               |
| $$\displaystyle B(v)=B(t)\exp\Big(\int_t^vr(s)\,ds\Big)$$ (P.4)                                | Solution of (P.3) when the rate varies over time; for constant $$r$$ it is (P.2) with $$T=v-t$$. Used to obtain the discount factor (P.5) in Section 5.3.                                               |

### B. Discounting and present value

| Line                                                                                                   | Justification                                                                                                                                                                                                                                                      |
|:-------------------------------------------------------------------------------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| $$\displaystyle \exp\Big(-\int_t^vr(s)\,ds\Big)\ \ \Big(=e^{-r(v-t)}\ \text{for constant }r\Big)$$ (P.5) | **Discount factor.** The value at $$t$$ of one unit of output received at $$v$$: the reciprocal of (P.4), since to hold one unit at $$v$$ one invests $$1/B(v)$$ at $$t$$. Used in the value of a patent (Section 5.3) and in the household’s budget constraint (Section 6). |
| $$\displaystyle PV=\int_t^\infty x(v)\,e^{-r(v-t)}dv$$ (P.6)                                             | Present value of a stream of payments $$x(v)$$. Used for $$V(t)$$, the value of the profit stream (Section 5.3).                                                                                                                                                       |
| $$\displaystyle \int_t^\infty\pi e^{-r(v-t)}dv=\frac\pi r$$ (P.7)                                        | Present value of a constant perpetual payment. Used as the check on (5.9) in Section 5.3.                                                                                                                                                                          |
| $$\displaystyle \text{weight }e^{-\rho t}$$ (P.8)                                                        | **Preference discounting.** $$\rho$$ is the rate of time preference: utility received later counts for less. It is not an interest rate, but it enters in the same way. Used in the lifetime utility $$\int_0^\infty e^{-\rho t}u(c_t)\,dt$$ (Sections 6 and 10).      |

### C. Growth rates

| Line                                                                                                     | Justification                                                                                                                                                                                          |
|:---------------------------------------------------------------------------------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| $$\displaystyle \frac{\dot X}X=g\ \Longleftrightarrow\ X(t)=X_0e^{gt},\qquad g_X=\frac{d\ln X}{dt}$$ (P.9) | Constant growth rate $$g$$. $$\dot X=dX/dt$$ is the change per unit of time, so $$\dot X/X$$ is the growth rate. Used for $$N$$, $$C$$ and $$Y$$ on the balanced growth path (Section 8).                          |
| $$\displaystyle g_{XY}=g_X+g_Y,\quad g_{X/Y}=g_X-g_Y,\quad g_{X^a}=a\,g_X$$ (P.10)                         | Growth-rate rules, obtained by taking logs and differentiating (P.9). Used to show that $$Y=\Phi N$$ grows at the rate of $$N$$ (Section 4) and to read off growth rates on the balanced path (Section 8). |

### D. Calculus and optimisation

| Line                                                                                                                         | Justification                                                                                                                                                                           |
|:-----------------------------------------------------------------------------------------------------------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| $$\displaystyle \frac d{dt}\int_{a(t)}^{b(t)}f(t,v)\,dv=f(t,b)\,b'-f(t,a)\,a'+\int_a^b\frac{\partial f}{\partial t}dv$$ (P.11) | **Leibniz rule.** Used to obtain $$\dot V=-\pi+rV$$ in Section 5.3.                                                                                                                       |
| $$\displaystyle \mathcal H=u(c)+\lambda\,\dot k,\qquad \dot\lambda=\rho\lambda-\frac{\partial\mathcal H}{\partial k}$$ (P.12)  | Hamiltonian and costate equation (present-value form, discount rate $$\rho$$); the first-order condition for the control is $$\partial\mathcal H/\partial c=0$$. Used in Sections 6 and 10. |
| $$\displaystyle \lim_{t\to\infty}e^{-\rho t}\lambda(t)k(t)=0$$ (P.13)                                                          | Transversality condition: the present value of assets held at infinity is zero. Used in Sections 6 and 10.                                                                              |

### E. Preferences and pricing

| Line                                                                                | Justification                                                                                                                                        |
|:------------------------------------------------------------------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------|
| $$\displaystyle u(c)=\frac{c^{1-\theta}-1}{1-\theta},\quad u'(c)=c^{-\theta}$$ (P.14) | **CRRA utility.** The elasticity of intertemporal substitution is $$1/\theta$$, and $$u(c)\to\ln c$$ as $$\theta\to1$$. Used in Section 6.                 |
| $$\displaystyle \frac{\dot c}c=\frac{r-\rho}\theta$$ (P.15)                           | Continuous-time Euler equation under (P.14). Used in Sections 6 and 7.                                                                               |
| $$\displaystyle \text{markup}=\frac{P}{MC}=\frac1\alpha$$ (P.16)                      | A monopolist facing iso-elastic demand $$X\propto P^{-1/(1-\alpha)}$$ charges a fixed markup over marginal cost, here equal to $$1$$. Used in Section 3. |

## 1  The Economy and Its Assumptions

### 1.1  The economy

These notes present the “lab-equipment” version of Romer’s (1990) expanding-varieties model. Research is paid for in units of final output, no labour is used in research, and the whole labour force $$L$$ works in final-good production. A competitive final-good sector combines labour with $$N$$ specialised intermediate inputs, or varieties. Each variety is produced by a monopolist that holds a perpetual patent on its design. Inventing a design costs $$\eta$$ units of final output, paid once, and free entry into invention drives the value of a patent down to $$\eta$$. Households own the patents, supply $$L$$ units of labour inelastically and save according to a standard Euler equation. Because the profit of each monopolist does not depend on $$N$$, the return to invention is constant and the economy grows at a constant rate from the initial date. The result is the closed-form growth rate $$\gamma=(r-\rho)/\theta$$, where $$r=\pi/\eta$$ is the return to inventing a new variety.

The model has four types of agent.

| Agent                                     | Objective                                                            | Chooses                          | Market structure                                                                |
|:------------------------------------------|:---------------------------------------------------------------------|:---------------------------------|:--------------------------------------------------------------------------------|
| Final-good firm $$i$$                       | $$\max\ \pi_i=Y_i-wL_i-\sum_j P_jX_{ij}$$                              | $$L_i$$ and $$X_{ij}$$ for every $$j$$ | Perfect competition; takes $$w$$, $$P_j$$ and the price of $$Y$$ (numeraire) as given |
| Intermediate producer $$j$$ (patent holder) | $$\max\ \pi_j=(P_j-1)X_j$$, hence the present value $$V$$                | Price $$P_j$$                      | Monopoly over variety $$j$$, enforced by a perpetual patent                       |
| Inventor (R&D entrant)                    | Create a design if $$V(t)\ge\eta$$                                     | Whether to pay $$\eta$$ now        | Free entry, so $$V(t)=\eta$$                                                      |
| Household                                 | $$\max\ U=\int_0^\infty e^{-\rho t}\frac{c^{1-\theta}-1}{1-\theta}dt$$ | Consumption $$c(t)$$               | Takes $$r,w$$ as given; assets $$a$$ evolve as $$\dot a=wL+ra-C$$                     |

Producing one unit of any intermediate good costs one unit of final output (marginal and average cost normalised to one). Research costs $$\eta$$ units of final output per new design, paid up front, and the design is then owned forever.

### 1.2  The production technology

The final good is produced by firm $$i$$ with $$Y_i=A\,L_i^{1-\alpha}\sum_{j=1}^{N}X_{ij}^{\alpha},\qquad 0<\alpha<1.$$ Three features of this function carry the model.

1.  **Additive separability across varieties.** The marginal product of variety $$j$$ does not depend on how much of variety $$k$$ is used. A new variety therefore does not make an old one obsolete. There is no creative destruction here (that is the Aghion–Howitt model), and each monopolist’s demand is unaffected by what other monopolists do.

2.  **Diminishing returns to each input, constant returns to all inputs together.** For a given $$N$$, doubling $$L_i$$ and every $$X_{ij}$$ doubles $$Y_i$$: the exponents sum to $$(1-\alpha)+\alpha=1$$.

3.  **“Love of variety” sits in production, not in utility.** If every variety is used in the same amount $$X_i$$, then $$\sum_j X_{ij}^\alpha=NX_i^\alpha$$ and $$Y_i=A\,L_i^{1-\alpha}\,N\,X_i^{\alpha}=A\,L_i^{1-\alpha}\,N^{1-\alpha}\,(NX_i)^{\alpha}.$$ The second equality is just $$N=N^{1-\alpha}N^{\alpha}$$. Hold the total quantity of intermediates $$NX_i$$ fixed: output still rises with $$N$$, as $$N^{1-\alpha}$$, because spreading a fixed total over more varieties moves each one down its diminishing-returns curve. This is specialisation in the sense of Ethier (1982). The elasticity of substitution between two varieties is $$1/(1-\alpha)$$, which is why this is called a Dixit–Stiglitz CES aggregate; the same number is the price elasticity of demand for each variety (Section 2).

Technological progress takes the form of a rising $$N$$, not a rising $$A$$. In the notes $$A$$ is a constant.

### 1.3  Discrete varieties or a continuum

The sum over $$j=1,\dots,N$$ in the production function can be replaced by an integral over a continuum of varieties, $$j\in[0,N]$$, without changing any result. Writing $$Y_i=A\,L_i^{1-\alpha}\int_0^{N}X_{ij}^{\alpha}\,dj,\qquad 0<\alpha<1,$$ the number of varieties $$N$$ becomes the length of the interval of varieties, a real number that may change smoothly over time, instead of a count of separate goods. Intermediates then form a continuum, not a discrete list, and $$X_{ij}$$ is the quantity of the variety labelled $$j$$ that firm $$i$$ uses.

**Why nothing changes.** Every step in Sections 2–10 uses the production function in one of four ways, and each has an exact counterpart.

| Object                             | Discrete ($$j=1,\dots,N$$)             | Continuum ($$j\in[0,N]$$)                                      |
|:-----------------------------------|:-------------------------------------|:-------------------------------------------------------------|
| Output                             | $$AL_i^{1-\alpha}\sum_jX_{ij}^\alpha$$ | $$AL_i^{1-\alpha}\int_0^NX_{ij}^\alpha\,dj$$                   |
| Spending on intermediates          | $$\sum_jP_jX_{ij}$$                    | $$\int_0^NP_jX_{ij}\,dj$$                                      |
| Symmetric case, $$X_{ij}=X_i$$       | $$\sum_jX_i^\alpha=NX_i^\alpha$$       | $$\int_0^NX_i^\alpha\,dj=NX_i^\alpha$$                         |
| Marginal value of one more variety | the term $$AL_i^{1-\alpha}X_i^\alpha$$ | $$\dfrac{d}{dN}\int_0^N f\,dj=f(N)=AL_i^{1-\alpha}X_i^\alpha$$ |

1.  **Firm’s first-order condition.** The profit is $$\Pi_i=\int_0^N\big[AL_i^{1-\alpha}X_{ij}^\alpha-P_jX_{ij}\big]dj-wL_i$$. The integrand depends on $$X_{ij}$$ only through variety $$j$$’s own term, so profit is maximised by maximising the integrand at each $$j$$ separately. This gives $$\alpha AL_i^{1-\alpha}X_{ij}^{\alpha-1}=P_j$$, the same condition as in the discrete case, where differentiating the sum with respect to $$X_{ij}$$ also picks out only the $$j$$-th term. Hence demand for each variety, the monopoly price $$1/\alpha$$, the profit $$\pi$$ and the free-entry return $$r=\pi/\eta$$ are unchanged.

2.  **Aggregation.** With identical quantities the integral equals $$NX^\alpha$$, exactly as the sum does, so $$Y=\Phi N$$ and the results of Sections 4 and 8 hold word for word.

3.  **The flow $$\dot N$$.** With a count, $$N$$ jumps by one each time a design is invented, and treating $$\dot N$$ as a smooth flow is an approximation that is good when the number of varieties is large. With a continuum $$N$$ is a real number and $$\dot N=dN/dt$$ is exact: it is the length of the interval of new varieties added per unit of time. Differentiating with respect to $$N$$, as the planner’s costate equation does, is also exact, by the Leibniz rule (P.11) with a fixed lower limit.

4.  **Strategic interaction.** A single variety has measure zero in a continuum, so a monopolist cannot affect the aggregate through its own price. In this model the same holds with a finite number of varieties, because the marginal product of variety $$j$$ does not depend on the other varieties (additive separability, Section 1). The two cases would differ only for a non-separable aggregator such as $$\big[\sum_jX_{ij}^\sigma\big]^{\alpha/\sigma}$$ with $$\sigma\neq\alpha$$, where in a finite economy each firm’s price affects the aggregate and the markup depends on $$N$$.

> **The unit of the index.** Each interval of length one in $$j$$ contains one variety. Giving each variety a different weight, or measuring $$j$$ in other units, only rescales $$A$$ and the research cost $$\eta$$. It is a normalisation of units, not a change in the economics.

### 1.4  Why research requires imperfect competition

**Non-rival ideas make research a fixed cost.** One design can be used by every firm at once, in any quantity. Its cost $$\eta$$ is paid once, however much of the good is later produced.

**Increasing returns rule out perfect competition.** Treat $$N$$ as an input. With total intermediate spending $$X=NX_j$$, aggregate output is $$Y=AL^{1-\alpha}N^{1-\alpha}X^{\alpha}$$. The exponents on $$(L,N,X)$$ sum to $$(1-\alpha)+(1-\alpha)+\alpha=2-\alpha>1$$. Replicate every input and output more than doubles. By Euler’s theorem, paying every factor its marginal product would cost $$(2-\alpha)Y>Y$$, which the economy cannot afford. So some factor, here the designs, cannot be paid its marginal product: a competitive equilibrium with marginal-product pricing does not exist.

**Marginal-cost pricing would make invention unprofitable.** If a variety sold at $$P=MC=1$$, its flow profit $$(P-1)X$$ would be zero, so $$V=0$$, and nobody would pay $$\eta>0$$ to invent it. For $$V\ge\eta$$ the inventor needs $$P>MC$$. That requires market power, which requires exclusivity: a patent, or secrecy. The notes assume the right is perpetual and enforced at no cost, and that R&D always succeeds (the “deterministic” case), so each patent pays a sure stream of profit.

The resulting market structure is **monopolistic competition**: each inventor is a monopolist over its own variety and sets its price, but there are many varieties, each negligible in the aggregate, so no inventor reacts to another’s price. Free entry pushes profits, net of the research cost, to zero.

### 1.5  Timing

The inventor decides in two stages: Stage 1, pay $$\eta$$ or not; Stage 2, set the price. We solve backwards: Stage 2 (Sections 2–4) comes first, and Stage 1 (Section 5) uses its output.

### 1.6  The assumptions

The assumptions are numbered A1–A12 so that later derivations can cite them. The third column states the role of each assumption in the model; Section 1.8 spells these roles out.

|     | Assumption                                                                                                                                                             | Role                                                   |
|:----|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|:-------------------------------------------------------|
| A1  | Closed economy; one final good, price $$1$$ (numeraire); it is consumed, used to make intermediates, and used for R&D.                                                   | Single resource constraint.                            |
| A2  | Continuous time, infinite horizon, perfect foresight, no uncertainty.                                                                                                  | Patent values are certain present values.              |
| A3  | Population $$L$$ constant; each person supplies $$1$$ unit of labour inelastically; all labour works in final goods.                                                       | Wage is a payment to a fixed factor; no R&D labour.    |
| A4  | Final-good firms $$i$$ are perfectly competitive price takers with $$Y_i=AL_i^{1-\alpha}\sum_{j=1}^NX_{ij}^\alpha$$, $$0<\alpha<1$$, $$A>0$$ a constant.                       | CRS in $$(L_i,X_{ij})$$; $$A$$ is a level, not progress.   |
| A5  | Varieties enter additively and symmetrically (love of variety).                                                                                                        | Demand for $$X_j$$ depends on $$P_j$$ only.                |
| A6  | One unit of final good produces one unit of any intermediate.                                                                                                          | Marginal cost $$=1$$.                                    |
| A7  | Each variety is made by one monopolist who holds a perpetual patent and sets its price.                                                                                | Allows profit to repay R&D cost.                       |
| A8  | Designs are non-rival: cost $$\eta$$ once, any scale thereafter.                                                                                                         | Increasing returns; need for A7.                       |
| A9  | Inventing one new variety costs $$\eta>0$$ units of output, *constant*; free entry; $$N$$ is large and treated as continuous.                                              | Constant return to R&D.                                |
| A10 | All varieties are symmetric (same price, same quantity).                                                                                                               | Collapses $$N$$ equations to one.                        |
| A11 | Identical infinitely-lived households, utility $$\int_0^\infty e^{-\rho t}\frac{c^{1-\theta}-1}{1-\theta}dt$$, own all patents, perfect capital markets, no Ponzi games. | Euler equation, transversality.                        |
| A12 | $$r>\rho$$; $$\rho>(1-\theta)r$$; $$(1-\alpha^2)\Phi>\eta\gamma$$ (defined below).                                                                                           | Positive growth, finite utility, positive consumption. |

### 1.7  Indices and subscripts

| Symbol                                               | Question it answers                        | Meaning and range                                                                        |
|:-----------------------------------------------------|:-------------------------------------------|:-----------------------------------------------------------------------------------------|
| $$i$$ (first subscript of $$X_{ij}$$, also $$L_i$$, $$Y_i$$) | Which final-good firm?                     | Firms are labelled $$i=1,2,3,\dots$$; there are many identical firms.                      |
| $$j$$ (second subscript of $$X_{ij}$$, also $$P_j$$)       | Which intermediate good (machine variety)? | Varieties are labelled $$j=1,2,\dots,N$$, where $$N$$ is the number of varieties that exist. |

- &#8203;$$X_{i1}$$ is the quantity of variety number $$1$$ used by firm $$i$$. The “$$1$$” is only a label: it is not a power, a quantity or a date. The list $$X_{i1},\dots,X_{iN}$$ is everything firm $$i$$ buys, and $$\sum_{j=1}^NX_{ij}^\alpha$$ adds the contribution of every variety.

- Total demand for variety $$j$$ adds over firms: $$X_j=\sum_iX_{ij}$$. This is the quantity the monopolist of variety $$j$$ sells.

- &#8203;$$P_j$$ carries only $$j$$ because every firm pays the same price for variety $$j$$ (firms are price takers by A4; one monopolist posts one price). $$L_i$$ carries only $$i$$ because labour is not tied to a variety.

- Under A10 all varieties are symmetric, so $$X_{i1}=X_{i2}=\dots=X_{iN}$$; which variety is called “1” has no economic meaning.

### 1.8  The function of each assumption

Each entry says which step of the model breaks, or becomes impossible, without the assumption.

A1 Closed economy, one good, price 1.  
No trade or foreign lending, so everything produced is used at home. The one good has three uses (consumption $$C$$, making machines, paying for R&D), which gives a single resource constraint. Setting its price to $$1$$ makes it the numeraire, so $$w$$, $$P_j$$ and $$\eta$$ are all measured in units of final good.

A2 Continuous time, infinite horizon, perfect foresight.  
With no uncertainty a patent’s future profits are known, so its value is a plain discounted sum with no risk premium. The infinite horizon makes patents and households permanent, which is what the Euler equation and the transversality condition (TVC) need. Continuous time lets us write growth rates and $$rV=\pi+\dot V$$ with derivatives.

A3 Fixed $$L$$, inelastic labour, no R&D labour.  
Growth cannot come from more workers; all growth comes from $$N$$. Inelastic supply means the wage only pays a fixed factor and does not change how much labour is supplied. Since R&D uses final goods (A9), there is no trade-off between producing and researching, so the wage never enters the research cost.

A4 Competitive firms, $$Y_i=AL_i^{1-\alpha}\sum X_{ij}^\alpha$$.  
Price taking lets us solve a plain profit-maximisation problem taking $$w$$ and $$P_j$$ as given. Constant returns to scale (the exponents $$1-\alpha$$ and $$\alpha$$ add to $$1$$) mean doubling every input doubles output, so final-good firms earn zero profit and all income is paid to labour and machines. $$A$$ is a fixed constant, so productivity does not grow by itself: only $$N$$ creates growth.

A5 Additive, symmetric varieties.  
The marginal product of variety $$j$$ depends only on $$X_j$$, so demand for $$j$$ depends only on $$P_j$$ and a monopolist need not guess other firms’ prices. Each new variety adds a term to the sum, so output rises with $$N$$ even if total machine use is unchanged (love of variety). This is the source of growth.

A6 Marginal cost 1.  
Producing $$X_j$$ costs exactly $$X_j$$ units of output, so profit is $$(P_j-1)X_j$$ and the markup is $$P_j/1$$.

A7 One monopolist per variety, perpetual patent.  
The price is $$1/\alpha>1$$, so profit is positive. That profit repays the cost of inventing the variety. With competition the price would be $$1$$, profit $$0$$, and nobody would invent.

A8 Non-rival designs.  
A design costs $$\eta$$ once and then runs at any scale at marginal cost $$1$$. Average cost falls with output (increasing returns), so perfect competition cannot cover the design cost. This is why A7 is needed.

A9 Constant $$\eta$$, free entry, $$N$$ continuous.  
The next design costs the same whatever $$N$$ is: no “fishing out” and no spillovers. This gives a constant return to R&D, $$r=\pi/\eta$$. Free entry drives the patent value $$V$$ down to $$\eta$$ (zero net profit from inventing). Treating $$N$$ as continuous lets us write $$\dot N$$ and makes one variety negligible for the aggregates.

A10 Symmetric varieties.  
A5 and A6 make every variety’s demand and cost identical, so all prices equal $$P$$ and all quantities equal $$X$$. Then $$\sum_jX_{ij}^\alpha=NX_i^\alpha$$, and $$N$$ equations become one.

A11 Identical, infinitely lived households.  
One representative household stands for the economy. CRRA utility gives the Euler equation $$\gamma=(r-\rho)/\theta$$, where $$\theta$$ measures reluctance to let consumption change over time. Households own the patents, so profits return to them as asset income. Perfect capital markets let them borrow and lend at $$r$$; no Ponzi games forbids repaying debt with new debt forever, which gives the TVC.

A12 Parameter restrictions.  
&#8203;$$r>\rho$$ gives $$\gamma>0$$ (positive growth). $$\rho>(1-\theta)r$$ is equivalent to $$r>\gamma$$ and ensures finite lifetime utility and the TVC. $$(1-\alpha^2)\Phi>\eta\gamma$$ keeps consumption positive, since $$C=N[(1-\alpha^2)\Phi-\eta\gamma]$$: $$(1-\alpha^2)\Phi N$$ is output net of machine-production cost $$\alpha^2\Phi N$$, and $$\eta\gamma N$$ is spending on research.

## 2  The Final-Good Sector

Each derivation in Sections 2–10 is a two-column table. The left column is one line of algebra; the right column states exactly what licenses that line: a first-order condition, a definition, an earlier numbered line, a rule of calculus or one of the assumptions A1–A12 of Section 1.6. Lines are numbered $$(n.m)$$ within Section $$n$$. All closed-form results were additionally verified numerically; the checks are reported where they apply.

**Problem.** Firm $$i$$ chooses $$L_i$$ and $$X_{i1},\dots,X_{iN}$$ to maximise profit, taking $$w$$, $$P_1,\dots,P_N$$ as given (A4): $$\Pi_i=AL_i^{1-\alpha}\sum_{j=1}^NX_{ij}^\alpha-wL_i-\sum_{j=1}^NP_jX_{ij}.$$ *Origin of the problem:* A4 (competition means price taking) and A1 (final good is the numeraire, so revenue is $$Y_i$$).

### 2.1  Demand for variety $$j$$

| Line                                                                                                         | Justification                                                                                                                |
|:-------------------------------------------------------------------------------------------------------------|:-----------------------------------------------------------------------------------------------------------------------------|
| $$\displaystyle \frac{\partial\Pi_i}{\partial X_{ij}}=A L_i^{1-\alpha}\,\alpha X_{ij}^{\alpha-1}-P_j=0$$ (2.1) | First-order condition. Derivative of $$X^\alpha$$ is $$\alpha X^{\alpha-1}$$; only the $$j$$-th term of the sum contains $$X_{ij}$$. |
| $$\displaystyle X_{ij}^{\alpha-1}=\frac{P_j}{\alpha AL_i^{1-\alpha}}$$ (2.2)                                   | Rearrange (2.1).                                                                                                             |
| $$\displaystyle X_{ij}=\Big(\frac{\alpha AL_i^{1-\alpha}}{P_j}\Big)^{\frac1{1-\alpha}}$$ (2.3)                 | Raise (2.2) to the power $$\frac1{\alpha-1}$$ and note $$(y)^{1/(\alpha-1)}=(1/y)^{1/(1-\alpha)}$$.                              |
| $$\displaystyle X_{ij}=L_i\Big(\frac{\alpha A}{P_j}\Big)^{\frac1{1-\alpha}}$$ (2.4)                            | $$\big(L_i^{1-\alpha}\big)^{1/(1-\alpha)}=L_i$$.                                                                               |
| $$\displaystyle X_j\equiv\sum_iX_{ij}=L\Big(\frac{\alpha A}{P_j}\Big)^{\frac1{1-\alpha}}$$ (2.5)               | Sum (2.4) over $$i$$; $$\sum_iL_i=L$$ (A3, labour market clears).                                                                |
| $$\displaystyle \varepsilon\equiv-\frac{\partial\ln X_j}{\partial\ln P_j}=\frac1{1-\alpha}>1$$ (2.6)           | From (2.5): $$X_j\propto P_j^{-1/(1-\alpha)}$$, a constant-elasticity demand curve. $$\alpha\in(0,1)\Rightarrow\varepsilon>1$$.  |

*Second-order condition.* $$\partial^2\Pi_i/\partial X_{ij}^2=A\alpha(\alpha-1)L_i^{1-\alpha}X_{ij}^{\alpha-2}<0$$, so (2.1) is a maximum.

> **Intuition.** (2.1) is “marginal product equals price”. Because the production function is additive across varieties (A5), a variety’s demand depends only on its own price; the monopolist of Section 3 therefore has no cross-price effects to worry about. (2.6) is why the monopoly markup will be finite.

### 2.2  The wage and zero profit

| Line                                                                                                     | Justification                                                            |
|:---------------------------------------------------------------------------------------------------------|:-------------------------------------------------------------------------|
| $$\displaystyle \frac{\partial\Pi_i}{\partial L_i}=(1-\alpha)AL_i^{-\alpha}\sum_jX_{ij}^\alpha-w=0$$ (2.7) | FOC for labour; derivative of $$L^{1-\alpha}$$ is $$(1-\alpha)L^{-\alpha}$$. |
| $$\displaystyle w=(1-\alpha)\frac{Y_i}{L_i}$$ (2.8)                                                        | Multiply and divide by $$L_i$$: $$AL_i^{-\alpha}\sum X^\alpha=Y_i/L_i$$.     |
| $$\displaystyle P_jX_{ij}=\alpha AL_i^{1-\alpha}X_{ij}^\alpha$$ (2.9)                                      | Multiply (2.1) by $$X_{ij}$$.                                              |
| $$\displaystyle \sum_jP_jX_{ij}=\alpha Y_i$$ (2.10)                                                        | Sum (2.9) over $$j$$; $$AL_i^{1-\alpha}\sum_jX_{ij}^\alpha=Y_i$$.            |
| $$\displaystyle \Pi_i=Y_i-(1-\alpha)Y_i-\alpha Y_i=0$$ (2.11)                                              | Insert (2.8) times $$L_i$$ and (2.10) in the profit definition.            |

> **Intuition.** Labour receives the share $$1-\alpha$$ of output, the intermediates $$\alpha$$ (2.10), and nothing is left over: production is constant returns in the factors the firm itself chooses ($$L_i,X_{ij}$$), so competition gives zero profit. The increasing returns arise only because $$N$$ is not chosen by the final-good firm.

## 3  The Intermediate-Goods Monopolist

**Problem.** The owner of variety $$j$$ chooses $$P_j$$ to maximise instantaneous profit $$(P_j-1)X_j(P_j)$$, taking the demand curve (2.5) (A6: unit cost $$1$$; A7: price setter).

| Line                                                                                                    | Justification                                                                                                                            |
|:--------------------------------------------------------------------------------------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------|
| $$\displaystyle \Pi_j(P)=(P-1)\kappa P^{-\varepsilon},\quad\kappa\equiv L(\alpha A)^{\varepsilon}$$ (3.1) | Insert (2.5) written with $$\varepsilon=\frac1{1-\alpha}$$.                                                                                |
| $$\displaystyle \Pi_j'(P)=\kappa P^{-\varepsilon-1}\big[P-\varepsilon(P-1)\big]$$ (3.2)                   | Product rule: $$\frac d{dP}[(P-1)P^{-\varepsilon}]=P^{-\varepsilon}-\varepsilon(P-1)P^{-\varepsilon-1}$$; factor out $$P^{-\varepsilon-1}$$. |
| $$\displaystyle P-\varepsilon(P-1)=0\ \Rightarrow\ P=\frac\varepsilon{\varepsilon-1}$$ (3.3)              | FOC; solve for $$P$$ (needs $$\varepsilon>1$$).                                                                                              |
| $$\displaystyle P=\frac{1/(1-\alpha)}{\alpha/(1-\alpha)}=\frac1\alpha$$ (3.4)                             | Insert $$\varepsilon=\frac1{1-\alpha}$$; $$\varepsilon-1=\frac\alpha{1-\alpha}$$.                                                            |

*Why it is a maximum:* the bracket in (3.2) is $$\varepsilon-(\varepsilon-1)P$$, which is positive for $$P<P^*$$ and negative for $$P>P^*$$, and $$\kappa P^{-\varepsilon-1}>0$$. So $$\Pi_j$$ rises then falls: $$P^*$$ is the global maximum.

| Line                                                                                                                                                   | Justification                                                       |
|:-------------------------------------------------------------------------------------------------------------------------------------------------------|:--------------------------------------------------------------------|
| $$\displaystyle X=L\Big(\frac{\alpha A}{1/\alpha}\Big)^{\frac1{1-\alpha}}=L(\alpha^2A)^{\frac1{1-\alpha}}$$ (3.5)                                        | (2.5) at $$P=1/\alpha$$.                                              |
| $$\displaystyle X=L\,A^{\frac1{1-\alpha}}\alpha^{\frac2{1-\alpha}}$$ (3.6)                                                                               | $$(\alpha^2A)^{1/(1-\alpha)}=\alpha^{2/(1-\alpha)}A^{1/(1-\alpha)}$$. |
| $$\displaystyle \pi=\Big(\frac1\alpha-1\Big)X=\frac{1-\alpha}{\alpha}LA^{\frac1{1-\alpha}}\alpha^{\frac2{1-\alpha}}$$ (3.7)                              | Definition of profit, (3.4), (3.6).                                 |
| $$\displaystyle \frac2{1-\alpha}-1=\frac{1+\alpha}{1-\alpha}\ \Rightarrow\ \pi=(1-\alpha)\alpha^{\frac{1+\alpha}{1-\alpha}}A^{\frac1{1-\alpha}}L$$ (3.8) | Combine the powers of $$\alpha$$: $$\alpha^{-1}\alpha^{2/(1-\alpha)}$$. |

> **Numerical check.** Numerical check at $$\alpha=0.33$$, $$A=1.7$$, $$L=2.3$$: the closed-form $$X$$ and $$\pi$$ equal the values computed directly from (2.5) and the definition of profit to machine precision (the global maximum of profit at $$P=1/\alpha$$ follows from the sign argument above).

> **Intuition.** The price is a markup $$1/\alpha$$ over unit cost; the smaller $$\alpha$$, the less the inputs substitute for labour and the bigger the markup. Profit $$\pi$$ is the reward for inventing. It does not depend on $$N$$: the demand for any one variety (2.5) is independent of how many other varieties exist, which is the source of the constant return to R&D below. It is proportional to $$L$$ (larger market, larger reward).

## 4  Aggregate Output and Income Shares

| Line                                                                                                      | Justification                                                                                                                                                                |
|:----------------------------------------------------------------------------------------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| $$\displaystyle X_{ij}=\frac{L_i}LX$$ (4.1)                                                                 | (2.4) holds with the same price $$1/\alpha$$ for all firms $$i$$, so $$X_{ij}/L_i$$ is the same for all $$i$$; $$\sum_iX_{ij}=X$$ by (2.5)/(3.6).                                      |
| $$\displaystyle Y_i=AL_i^{1-\alpha}N\Big(\frac{L_i}{L}X\Big)^\alpha=\frac{AN X^\alpha}{L^\alpha}L_i$$ (4.2) | Insert (4.1) in A4 and use A10 (every $$j$$ has the same $$X_{ij}$$): the sum over $$j$$ is $$N$$ times one term.                                                                    |
| $$\displaystyle Y=\sum_iY_i=AL^{1-\alpha}NX^\alpha$$ (4.3)                                                  | Sum (4.2) over $$i$$; $$\sum_iL_i=L$$.                                                                                                                                           |
| $$\displaystyle X^\alpha=L^\alpha A^{\frac\alpha{1-\alpha}}\alpha^{\frac{2\alpha}{1-\alpha}}$$ (4.4)        | Raise (3.6) to the power $$\alpha$$.                                                                                                                                           |
| $$\displaystyle Y=A\cdot A^{\frac\alpha{1-\alpha}}\alpha^{\frac{2\alpha}{1-\alpha}}\,LN=\Phi N$$ (4.5)      | Insert (4.4) in (4.3); $$L^{1-\alpha}L^\alpha=L$$; $$1+\frac\alpha{1-\alpha}=\frac1{1-\alpha}$$. Definition $$\Phi\equiv A^{\frac1{1-\alpha}}\alpha^{\frac{2\alpha}{1-\alpha}}L$$. |
| $$\displaystyle wL=(1-\alpha)Y$$ (4.6)                                                                      | Sum (2.8) times $$L_i$$ over $$i$$.                                                                                                                                              |
| $$\displaystyle NX=\alpha^2Y$$ (4.7)                                                                        | $$\alpha^2\Phi N=A^{\frac1{1-\alpha}}\alpha^{2+\frac{2\alpha}{1-\alpha}}LN$$ and $$2+\frac{2\alpha}{1-\alpha}=\frac2{1-\alpha}$$; compare (3.6).                                 |
| $$\displaystyle N\pi=N\frac{1-\alpha}{\alpha}X=\alpha(1-\alpha)Y$$ (4.8)                                    | (3.7) and (4.7).                                                                                                                                                             |
| $$\displaystyle wL+NX+N\pi=\big[(1-\alpha)+\alpha^2+\alpha(1-\alpha)\big]Y=Y$$ (4.9)                        | Add (4.6)–(4.8): $$1-\alpha+\alpha^2+\alpha-\alpha^2=1$$.                                                                                                                      |

> **Intuition.** Output is *linear in $$N$$*: $$Y/N=\Phi$$ does not fall as $$N$$ rises, so there are no diminishing returns to adding varieties. Of each unit of output, $$1-\alpha$$ goes to wages, $$\alpha^2$$ pays for producing intermediates, and $$\alpha(1-\alpha)$$ is monopoly profit. Net of the cost of producing intermediates, the economy has $$(1-\alpha^2)Y$$ available for consumption and research.

## 5  Free Entry and the Value of a Patent

### 5.1  Free entry

An entrant pays $$\eta$$ (A9) and obtains a patent worth $$V(t)$$.

| Line                                                       | Justification                                                                            |
|:-----------------------------------------------------------|:-----------------------------------------------------------------------------------------|
| $$\displaystyle V(t)\le\eta\ \text{ for all }t$$ (5.1)       | If $$V>\eta$$ unlimited entry would occur and bid $$V$$ down (A9: free entry).               |
| $$\displaystyle V(t)=\eta\ \text{ whenever }\dot N>0$$ (5.2) | If $$V<\eta$$ nobody invents ($$\dot N=0$$); an equilibrium with research requires equality. |
| $$\displaystyle \dot V(t)=0$$ (5.3)                          | (5.2) and $$\eta$$ constant (A9).                                                          |

### 5.2  The meaning of $$\dot N$$ and why research is active

&#8203;$$N(t)$$ is the number of varieties (blueprints, patents) in existence at date $$t$$: the economy’s stock of ideas. Its time derivative $$\dot N=dN/dt$$ is the number of new varieties invented per unit of time, that is, the flow of research output. If $$\dot N=0$$ nobody is inventing and $$N$$ is constant. Since aggregate output is $$Y=\Phi N$$ (Section 4), the growth rate of output equals the growth rate of $$N$$; an equilibrium with $$\dot N>0$$ is therefore the only kind in which the economy grows, and it is the case analysed here.

Conditions (5.1) and (5.2) are two halves of one complementary-slackness statement, $$\dot N\,(\eta-V)=0$$ with $$V\le\eta$$:

- If $$V>\eta$$, inventing a variety (cost $$\eta$$) yields a patent worth more than it costs, so entry is unlimited and drives $$V$$ down. Hence $$V>\eta$$ cannot persist.

- If $$V<\eta$$, inventing loses money, nobody does it and $$\dot N=0$$.

- Research is positive ($$\dot N>0$$) only when $$V=\eta$$ exactly.

Because $$\eta$$ is constant, $$V(t)=\eta$$ at all dates implies $$\dot V=0$$ (5.3). This is the only place where $$\dot N>0$$ enters: it licenses setting $$V=\eta$$ and $$\dot V=0$$ in step (5.10) below.

### 5.3  The asset equation

**Why the discount factor is $$e^{-\int_t^vr(s)\,ds}$$**.

A patent pays profit $$\pi(v)$$ at every date $$v\ge t$$. A payment received later is worth less today, so the present value at $$t$$ of one unit of output received at $$v$$ is needed. Lend one unit at $$t$$ at the continuously compounded rate $$r(s)$$: its value $$B$$ satisfies $$dB/ds=r(s)B$$, hence $$B(v)=\exp\big(\int_t^vr(s)\,ds\big)$$. To hold one unit at $$v$$ one need invest only $$1/B(v)$$ today, and this is the discount factor $$e^{-\int_t^vr(s)\,ds}$$. With constant $$r$$ it reduces to $$e^{-r(v-t)}$$; the integral appears only because $$r$$ may vary over time, and the exponential form comes from continuous compounding. In the integral (5.4), $$v$$ is the date at which the profit is received and $$s$$ is a dummy variable inside the discount factor.

**The Leibniz rule in full**.

For an integral whose limits depend on $$t$$, $$\frac{d}{dt}\int_{a(t)}^{b(t)}f(t,v)\,dv=f\big(t,b(t)\big)\,b'(t)-f\big(t,a(t)\big)\,a'(t)+\int_{a(t)}^{b(t)}\frac{\partial f(t,v)}{\partial t}\,dv .$$ The three terms are: the effect of the moving upper limit, the effect of the moving lower limit, and the effect of the integrand itself depending on $$t$$. Here $$b=\infty$$ is fixed, so $$b'=0$$ and the first term vanishes; $$a(t)=t$$, so $$a'=1$$ and the second term is $$-f(t,t)$$. This gives (5.5). The minus sign has a simple meaning: as $$t$$ advances, the payment at the first instant has been received and drops out of the sum of future payments.

| Line                                                                                                                                      | Justification                                                                                                                                                |
|:------------------------------------------------------------------------------------------------------------------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------|
| $$\displaystyle V(t)=\int_t^\infty\pi(v)\,e^{-\int_t^vr(s)\,ds}\,dv$$ (5.4)                                                                 | Definition: present value of the profit stream $$\pi$$ from $$t$$ forever (A7 perpetual patent; A2 certainty).                                                   |
| $$\displaystyle \frac{\partial}{\partial t}\int_t^\infty f(t,v)dv=-f(t,t)+\int_t^\infty\frac{\partial f}{\partial t}dv$$ (5.5)              | Leibniz rule: lower limit depends on $$t$$.                                                                                                                    |
| $$\displaystyle f(t,t)=\pi(t)$$ (5.6)                                                                                                       | $$e^{-\int_t^tr}=e^0=1$$.                                                                                                                                      |
| $$\displaystyle \frac{\partial}{\partial t}e^{-\int_t^vr(s)ds}=r(t)\,e^{-\int_t^vr(s)ds}$$ (5.7)                                            | Derivative of $$-\int_t^vr$$ with respect to its lower limit is $$+r(t)$$.                                                                                       |
| $$\displaystyle \dot V=-\pi+rV$$ (5.8)                                                                                                      | Insert (5.6), (5.7) in (5.5); the remaining integral is $$r(t)V(t)$$ by (5.4).                                                                                 |
| $$\displaystyle rV=\pi+\dot V$$ (5.9)                                                                                                       | Rearrange (5.8): the *no-arbitrage* (asset) equation.                                                                                                        |
| $$\displaystyle r=\frac\pi\eta$$ (5.10)                                                                                                     | Insert $$V=\eta$$ (5.2) and $$\dot V=0$$ (5.3) in (5.9).                                                                                                         |
| $$\displaystyle r=\frac{(1-\alpha)\alpha^{\frac{1+\alpha}{1-\alpha}}A^{\frac1{1-\alpha}}L}{\eta}=\frac{\alpha(1-\alpha)\Phi}{\eta}$$ (5.11) | (3.8); $$\alpha(1-\alpha)\Phi=(1-\alpha)\alpha^{1+\frac{2\alpha}{1-\alpha}}A^{\frac1{1-\alpha}}L$$ and $$1+\frac{2\alpha}{1-\alpha}=\frac{1+\alpha}{1-\alpha}$$. |

> **Intuition.** (5.9) is arbitrage between two ways of holding wealth $$V$$: lend it at $$r$$ and earn $$rV$$, or hold the patent and earn the dividend $$\pi$$ plus the capital gain $$\dot V$$. Because the patent’s value is pinned at $$\eta$$ by free entry, there is no capital gain, and the interest rate in the whole economy is simply the profit-to-cost ratio $$\pi/\eta$$, a constant.

**The steps in detail**.

Take $$f(t,v)=\pi(v)\exp\big(-\int_t^vr(s)\,ds\big)$$, so that $$V(t)=\int_t^\infty f(t,v)\,dv$$.

1.  *Boundary term (5.6).* At $$v=t$$ the integral $$\int_t^tr(s)\,ds$$ is zero, so the discount factor is $$e^0=1$$ and $$f(t,t)=\pi(t)$$. The payment that drops out is current profit.

2.  *Derivative of the integrand (5.7).* Only the discount factor depends on $$t$$, and $$t$$ is the lower limit of the integral in its exponent. Writing $$-\int_t^vr(s)\,ds=\int_v^tr(s)\,ds$$, its derivative with respect to $$t$$ is $$+r(t)$$. By the chain rule $$\partial f/\partial t=r(t)f(t,v)$$. Intuitively, every future payment is one date nearer, so it is discounted slightly less, at the rate $$r(t)$$.

3.  *Integrate over $$v$$.* $$\int_t^\infty r(t)f(t,v)\,dv=r(t)\int_t^\infty f(t,v)\,dv=r(t)V(t)$$: the factor $$r(t)$$ does not depend on $$v$$ and so comes outside the integral, and the remaining integral is $$V(t)$$ by (5.4).

4.  *Combine (5.8)–(5.10).* Steps 1 and 3 give $$\dot V=-\pi+rV$$. Rearranged, $$rV=\pi+\dot V$$. With $$V=\eta$$ and $$\dot V=0$$ from free entry, $$r\eta=\pi$$, so $$r=\pi/\eta$$.

> **Check with constant $$\pi$$ and $$r$$.** The integral gives $$V=\int_t^\infty\pi e^{-r(v-t)}dv=\pi/r$$. Then $$\dot V=0$$ and $$rV=\pi$$, which is (5.9) with $$\dot V=0$$.

## 6  Households

| Line                                                                                                                                  | Justification                                                          |
|:--------------------------------------------------------------------------------------------------------------------------------------|:-----------------------------------------------------------------------|
| $$\displaystyle \max\int_0^\infty e^{-\rho t}\frac{c^{1-\theta}-1}{1-\theta}dt\ \text{ s.t. }\ \dot a=ra+w-c,\ a_0\text{ given}$$ (6.1) | A11; $$a$$ is wealth per person (patent shares), $$w$$ labour income (A3). |
| $$\displaystyle \mathcal H=e^{-\rho t}\frac{c^{1-\theta}-1}{1-\theta}+\lambda(ra+w-c)$$ (6.2)                                           | Present-value Hamiltonian; $$\lambda$$ is the costate.                   |
| $$\displaystyle \frac{\partial\mathcal H}{\partial c}=e^{-\rho t}c^{-\theta}-\lambda=0$$ (6.3)                                          | FOC for the control.                                                   |
| $$\displaystyle \dot\lambda=-\frac{\partial\mathcal H}{\partial a}=-\lambda r$$ (6.4)                                                   | Costate equation.                                                      |
| $$\displaystyle \ln\lambda=-\rho t-\theta\ln c$$ (6.5)                                                                                  | Log of (6.3).                                                          |
| $$\displaystyle \frac{\dot\lambda}\lambda=-\rho-\theta\frac{\dot c}c$$ (6.6)                                                            | Differentiate (6.5) in $$t$$.                                            |
| $$\displaystyle -\rho-\theta\frac{\dot c}c=-r\ \Rightarrow\ \frac{\dot c}c=\frac{r-\rho}\theta\equiv\gamma$$ (6.7)                      | Equate (6.6) with (6.4) divided by $$\lambda$$; solve.                   |
| $$\displaystyle \lim_{t\to\infty}\lambda(t)a(t)=0$$ (6.8)                                                                               | Transversality condition (necessary and, with concavity, sufficient).  |

**The transversality condition in parameters**.

In equilibrium $$aL=N\eta$$ (Section 7), so $$a$$ grows at $$\gamma$$ on the balanced path; $$\lambda=e^{-\rho t}c^{-\theta}$$ up to a constant, with $$c$$ growing at $$\gamma$$. Then $$\lambda a\propto e^{[-\rho-\theta\gamma+\gamma]t}$$, which tends to $$0$$ iff $$\rho>(1-\theta)\gamma$$. Substituting $$\gamma=(r-\rho)/\theta$$: $$\theta\rho>(1-\theta)(r-\rho)\iff\rho>(1-\theta)r\iff r>\gamma$$ (A12). (For $$\theta\ge1$$ it is automatic when $$r>\rho$$.)

> **Intuition.** The household equates the marginal utility cost of saving one unit (the left side of (6.3), through $$\lambda$$) with its discounted future benefit. If the market return $$r$$ exceeds impatience $$\rho$$, consumption rises over time; $$\theta$$ measures how much the household dislikes uneven consumption, so a larger $$\theta$$ damps the response of growth to the incentive. The TVC rules out the plan of accumulating wealth forever without ever consuming it.

## 7  General Equilibrium

| Line                                                                             | Justification                                                                                    |
|:---------------------------------------------------------------------------------|:-------------------------------------------------------------------------------------------------|
| $$\displaystyle aL=N V=N\eta$$ (7.1)                                               | Asset market clearing: the only assets are claims on the $$N$$ patents, each worth $$V=\eta$$ (5.2). |
| $$\displaystyle L\dot a=\eta\dot N$$ (7.2)                                         | Differentiate (7.1); $$L$$ and $$\eta$$ constant (A3, A9).                                           |
| $$\displaystyle L\dot a=raL+wL-C$$ (7.3)                                           | (6.1) times $$L$$; $$C\equiv cL$$.                                                                   |
| $$\displaystyle raL=rN\eta=N\pi$$ (7.4)                                            | (7.1) and $$r\eta=\pi$$ (5.10).                                                                    |
| $$\displaystyle \eta\dot N=N\pi+wL-C$$ (7.5)                                       | (7.2), (7.3), (7.4).                                                                             |
| $$\displaystyle \eta\dot N=\alpha(1-\alpha)Y+(1-\alpha)Y-C=(1-\alpha^2)Y-C$$ (7.6) | (4.8), (4.6); $$(1-\alpha)(\alpha+1)=1-\alpha^2$$.                                                 |
| $$\displaystyle \eta\dot N=(1-\alpha^2)\Phi N-C$$ (7.7)                            | (4.5).                                                                                           |
| $$\displaystyle Y=C+NX+\eta\dot N$$ (7.8)                                          | Equivalent to (7.6) using $$NX=\alpha^2Y$$ (4.7): the economy’s resource constraint.               |

> **Intuition.** Households’ saving buys the patents of new firms, so saving *is* investment in new varieties: $$\eta\dot N$$ is output diverted from consumption to research. (7.8) says output is split among consumption, producing intermediates and research.

## 8  The Balanced Growth Path

| Line                                                                                       | Justification                                                                                             |
|:-------------------------------------------------------------------------------------------|:----------------------------------------------------------------------------------------------------------|
| $$\displaystyle \frac{\dot N}N=\frac{(1-\alpha^2)\Phi-z}{\eta},\quad z\equiv\frac CN$$ (8.1) | Divide (7.7) by $$\eta N$$.                                                                                 |
| $$\displaystyle \frac{\dot z}z=\frac{\dot C}C-\frac{\dot N}N$$ (8.2)                         | Log-differentiate $$z=C/N$$.                                                                                |
| $$\displaystyle \frac{\dot C}C=\gamma$$ (8.3)                                                | (6.7); $$L$$ constant so $$\dot C/C=\dot c/c$$; $$\gamma=(r-\rho)/\theta$$ is a constant because $$r$$ is (5.11). |
| $$\displaystyle \dot z=z\Big[\gamma-\frac{(1-\alpha^2)\Phi-z}\eta\Big]$$ (8.4)               | (8.1)–(8.3).                                                                                              |
| $$\displaystyle z^*=(1-\alpha^2)\Phi-\eta\gamma$$ (8.5)                                      | Set $$\dot z=0$$ in (8.4) with $$z>0$$.                                                                       |
| $$\displaystyle \frac{\partial\dot z}{\partial z}\Big\vert _{z^*}=\frac{z^*}\eta>0$$ (8.6)        | Differentiate (8.4); the bracket vanishes at $$z^*$$.                                                       |

**Conclusion**.

By (8.6) $$z^*$$ is an *unstable* steady state of a one-dimensional system. If $$z_0 \gt z^*$$, then $$\dot{z} \gt 0$$ by (8.4) and $$z$$ grows without bound; once $$z \gt (1-\alpha^2)\Phi$$, (8.1) would require $$\dot{N} \lt 0$$, which is impossible (a patent cannot be un-invented), i.e. consumption would exceed the resources available: infeasible. If $$z_0 \lt z^*$$, then $$\dot{z} \lt 0$$ and $$z \to 0$$: consumption falls relative to wealth $$N\eta$$ and wealth accumulates faster than $$\lambda^{-1}$$ decays, violating the transversality condition (6.8). The only feasible path has $$z_0 = z^*$$, so $$C/N = z^*$$ at all times and, by (8.1) and (8.5),

$$
\frac{\dot{N}}{N} = \frac{(1-\alpha^2)\Phi - z^*}{\eta} = \gamma.
$$

So $$N$$, $$C$$, $$Y = \Phi N$$ all grow at the same rate $$\gamma$$; $$X$$ per variety (3.6) is constant. **There is no transition**: the economy is on its balanced growth path from the first instant ($$N$$ is the state variable, but $$C/N$$ jumps to $$z^*$$). Positivity $$z^* \gt 0$$ is assumption A12; a sufficient condition is $$\theta \ge \alpha/(1+\alpha)$$, because $$\eta\gamma = \frac{\alpha(1-\alpha)\Phi - \eta\rho}{\theta} \lt \frac{\alpha(1-\alpha)\Phi}{\theta} \le (1-\alpha^2)\Phi$$.By (8.6) $$z^*$$ is an *unstable* steady state of a one-dimensional system. If $$z_0>z^*$$, then $$\dot z>0$$ by (8.4) and $$z$$ grows without bound; once $$z>(1-\alpha^2)\Phi$$, (8.1) would require $$\dot N<0$$, which is impossible (a patent cannot be un-invented), i.e. consumption would exceed the resources available: infeasible. If $$z_0<z^*$$, then $$\dot z<0$$ and $$z\to0$$: consumption falls relative to wealth $$N\eta$$ and wealth accumulates faster than $$\lambda^{-1}$$ decays, violating the transversality condition (6.8). The only feasible path has $$z_0=z^*$$, so $$C/N=z^*$$ at all times and, by (8.1) and (8.5), $$\frac{\dot N}N=\frac{(1-\alpha^2)\Phi-z^*}\eta=\gamma.$$ So $$N$$, $$C$$, $$Y=\Phi N$$ all grow at the same rate $$\gamma$$; $$X$$ per variety (3.6) is constant. **There is no transition**: the economy is on its balanced growth path from the first instant (N is the state variable, but $$C/N$$ jumps to $$z^*$$). Positivity $$z^*>0$$ is assumption A12; a sufficient condition is $$\theta\ge\alpha/(1+\alpha)$$, because $$\eta\gamma=\frac{\alpha(1-\alpha)\Phi-\eta\rho}\theta<\frac{\alpha(1-\alpha)\Phi}\theta\le(1-\alpha^2)\Phi$$.

> **Intuition.** In Solow the return to capital falls as capital accumulates, which makes the economy converge slowly. Here the return to inventing, $$\pi/\eta$$, is constant, whatever $$N$$ is, so the economy has no reason to speed up or slow down: it grows at rate $$\gamma$$ immediately.

### 8.1  The level of consumption

Using $$\eta r=\alpha(1-\alpha)\Phi$$ and $$\gamma=(r-\rho)/\theta$$ in $$z^*$$: $$\begin{aligned}
\frac{C}{N}=z^*&=(1-\alpha^2)\Phi-\frac{\eta r}{\theta}+\frac{\eta\rho}{\theta}
=(1-\alpha^2)\Phi-\frac{\alpha(1-\alpha)\Phi}{\theta}+\frac{\eta\rho}{\theta}\\
&=\frac1\theta\Big\{(1-\alpha)\Phi\big[\theta(1+\alpha)-\alpha\big]+\eta\rho\Big\}
=\frac1\theta\Big\{(1-\alpha)\Phi\big[\theta-\alpha(1-\theta)\big]+\eta\rho\Big\}.
\end{aligned}$$ The last step uses $$\theta(1+\alpha)-\alpha=\theta-\alpha(1-\theta)$$. Multiplying by $$N$$ and expanding $$\Phi$$ gives the level of consumption. Positivity of $$C$$ requires the bracket to be positive, a third parameter restriction.

### 8.2  Growth rates along the balanced path

&#8203;$$Y=\Phi N$$ gives $$g_Y=g_N$$; $$C=z^*N$$ gives $$g_C=g_N$$; the Euler equation gives $$g_C=\gamma$$. Hence $$g_Y=g_C=g_N=\gamma .$$ Technology in this model is the number of varieties (TFP is proportional to $$N$$, while $$A$$ is constant), so the steady-state growth rate of technology is $$g_N=\gamma$$. Output per worker also grows at $$\gamma$$.

Not growing: the quantity per variety $$X_j$$, price $$P_j$$, profit per variety $$\pi$$, patent value $$V=\eta$$, interest rate $$r$$ and the labour share. Wages grow at $$\gamma$$ since $$w=(1-\alpha)\Phi N/L$$.

## 9  Comparative Statics and Scale Effects

From (6.7) and (5.11): $$\displaystyle\gamma=\frac1\theta\Big[\frac{\alpha(1-\alpha)\Phi}\eta-\rho\Big]$$ with $$\Phi=A^{\frac1{1-\alpha}}\alpha^{\frac{2\alpha}{1-\alpha}}L$$.

| Line                                                                                                                                         | Justification                                                                             |
|:---------------------------------------------------------------------------------------------------------------------------------------------|:------------------------------------------------------------------------------------------|
| $$\displaystyle \frac{\partial\gamma}{\partial\eta}=-\frac{\alpha(1-\alpha)\Phi}{\theta\eta^2}<0$$ (9.1)                                       | Differentiate $$\gamma$$ in $$\eta$$.                                                         |
| $$\displaystyle \frac{\partial\gamma}{\partial\rho}=-\frac1\theta<0$$ (9.2)                                                                    | Direct.                                                                                   |
| $$\displaystyle \frac{\partial\gamma}{\partial\theta}=-\frac\gamma\theta$$ (9.3)                                                               | $$\gamma=\frac{r-\rho}\theta$$: derivative of $$1/\theta$$; sign: negative if $$r>\rho$$ (A12). |
| $$\displaystyle \frac{\partial\gamma}{\partial L}=\frac{\alpha(1-\alpha)\Phi}{\theta\eta L}>0,\quad\frac{\partial\gamma}{\partial A}>0$$ (9.4) | $$\Phi$$ is proportional to $$L$$ and increasing in $$A$$.                                      |

> **Intuition.** Anything that raises the profit of an inventor relative to its cost (a bigger market $$L$$, higher productivity $$A$$, a cheaper $$\eta$$) raises the return and so growth. Impatience and a strong desire for smooth consumption lower it. The effect of $$L$$ is the scale effect discussed in Section 9.2.

### 9.1  Summary of parameter effects

| Parameter              | Effect on $$\gamma$$ | Reason                                                                        |
|:-----------------------|:-------------------|:------------------------------------------------------------------------------|
| $$L$$ (market size)      | Rises              | Larger market for each patent raises $$\pi$$ and $$r$$                            |
| $$\eta$$ (research cost) | Falls              | Lower return $$r=\pi/\eta$$                                                     |
| $$A$$                    | Rises              | Raises demand for every variety, hence $$\pi$$                                  |
| $$\rho$$ (impatience)    | Falls              | $$\partial\gamma/\partial\rho=-1/\theta$$                                       |
| $$\theta$$               | Falls              | Lower intertemporal elasticity of substitution                                |
| $$\alpha$$               | Ambiguous          | Enters markup and productivity of intermediates; $$r$$ not monotone in $$\alpha$$ |

Policy enters through these parameters: a research subsidy lowers the effective $$\eta$$, and patent protection that raises profits raises $$r$$. Both raise the growth rate permanently.

### 9.2  Scale effects

&#8203;$$\gamma$$ is increasing in $$L$$. The mechanism is non-rivalry: a design costs $$\eta$$ once but can be used across the entire economy, so the cost per unit of $$L$$ falls as $$L$$ rises. Raising $$L$$ acts like lowering $$\eta$$. Two readings: (1) a larger economy grows faster forever, hard to find in the data; (2) if $$L$$ grows at rate $$n$$, then $$\pi$$ and $$r$$ grow too, the growth rate rises without bound, and the Euler equation no longer sits with a constant $$r$$. The statement that high population growth implies high growth rates is the mild version; the strong version is explosive growth.

This is Jones’s (1995, 1999) criticism: researcher numbers in advanced economies rose sharply after 1950 while TFP growth was roughly flat. His fix lets research productivity fall with knowledge, $$\dot N=\delta N^{\phi}L_A^{\lambda}$$ with $$\phi<1$$, giving long-run growth $$\lambda n/(1-\phi)$$, set by the *growth rate* of population rather than its level (semi-endogenous growth). It removes the scale effect but also makes long-run growth immune to policy.

## 10  The Social Planner and Welfare

**Problem.** The planner chooses $$C(t)$$ and the (symmetric) quantity $$X(t)$$ per variety to maximise household utility subject to the resource constraint with $$Y=AL^{1-\alpha}NX^\alpha$$ (4.3): $$\eta\dot N=AL^{1-\alpha}NX^\alpha-NX-C.$$ *Origin:* (7.8) with $$Y$$ written as a function of the planner’s choice of $$X$$.

| Line                                                                                                                                                           | Justification                                                                                                              |
|:---------------------------------------------------------------------------------------------------------------------------------------------------------------|:---------------------------------------------------------------------------------------------------------------------------|
| $$\displaystyle \mathcal H=u(C/L)+\mu\,\frac{AL^{1-\alpha}NX^\alpha-NX-C}\eta$$ (10.1)                                                                           | Current-value Hamiltonian; control $$(C,X)$$, state $$N$$, co-state $$\mu$$.                                                     |
| $$\displaystyle \frac{\partial\mathcal H}{\partial X}=\frac{\mu N}\eta\big[\alpha AL^{1-\alpha}X^{\alpha-1}-1\big]=0$$ (10.2)                                    | FOC for $$X$$.                                                                                                               |
| $$\displaystyle X^S=(\alpha A)^{\frac1{1-\alpha}}L$$ (10.3)                                                                                                      | Solve (10.2): $$X^{\alpha-1}=\frac1{\alpha AL^{1-\alpha}}$$; raise to $$\frac1{\alpha-1}$$; $$(L^{1-\alpha})^{1/(1-\alpha)}=L$$. |
| $$\displaystyle \frac{\partial\mathcal H}{\partial C}=\frac{u'(c)}L-\frac\mu\eta=0$$ (10.4)                                                                      | FOC for $$C$$.                                                                                                               |
| $$\displaystyle \dot\mu=\rho\mu-\frac{\partial\mathcal H}{\partial N}=\rho\mu-\frac\mu\eta\big[AL^{1-\alpha}X^\alpha-X\big]$$ (10.5)                             | Current-value costate equation.                                                                                            |
| $$\displaystyle r^S\equiv\frac{AL^{1-\alpha}(X^S)^\alpha-X^S}\eta$$ (10.6)                                                                                       | Definition: the net output a new variety adds, divided by its cost.                                                        |
| $$\displaystyle AL^{1-\alpha}(X^S)^\alpha=A\,(\alpha A)^{\frac\alpha{1-\alpha}}L=\alpha^{\frac\alpha{1-\alpha}}A^{\frac1{1-\alpha}}L$$ (10.7)                    | (10.3) raised to $$\alpha$$; $$1+\frac\alpha{1-\alpha}=\frac1{1-\alpha}$$.                                                     |
| $$\displaystyle X^S=\alpha\cdot\alpha^{\frac\alpha{1-\alpha}}A^{\frac1{1-\alpha}}L$$ (10.8)                                                                      | (10.3); $$\alpha^{\frac1{1-\alpha}}=\alpha\cdot\alpha^{\frac\alpha{1-\alpha}}$$.                                             |
| $$\displaystyle r^S=\frac{(1-\alpha)\alpha^{\frac\alpha{1-\alpha}}A^{\frac1{1-\alpha}}L}\eta$$ (10.9)                                                            | (10.6), (10.7), (10.8).                                                                                                    |
| $$\displaystyle \frac{\dot\mu}\mu=\rho-r^S$$ (10.10)                                                                                                             | (10.5), (10.6).                                                                                                            |
| $$\displaystyle -\theta\frac{\dot c}c=\frac{\dot\mu}\mu$$ (10.11)                                                                                                | Log-differentiate (10.4): $$u'(c)=c^{-\theta}$$.                                                                             |
| $$\displaystyle \gamma^S=\frac{r^S-\rho}\theta$$ (10.12)                                                                                                         | (10.10), (10.11).                                                                                                          |
| $$\displaystyle \frac r{r^S}=\frac{(1-\alpha)\alpha^{\frac{1+\alpha}{1-\alpha}}}{(1-\alpha)\alpha^{\frac\alpha{1-\alpha}}}=\alpha^{\frac1{1-\alpha}}<1$$ (10.13) | (5.11) divided by (10.9); $$\frac{1+\alpha}{1-\alpha}-\frac\alpha{1-\alpha}=\frac1{1-\alpha}$$.                              |

> **Numerical check.** Numerically (at $$\alpha=0.33$$, $$A=1.7$$, $$L=2.3$$, $$N=5$$, $$\eta=4$$): maximising $$Y-NX$$ over $$X$$ by search gives $$X/X^S=1.0000$$ with (10.3); $$r/r^S=0.191145\ldots=\alpha^{1/(1-\alpha)}$$, exactly as (10.13).

> **Intuition.** The planner uses intermediates up to the point where their marginal product equals their true resource cost $$1$$ (10.3), while the monopolist restricts them (price $$1/\alpha$$). The planner also values a new variety by its whole net contribution (10.6), whereas the inventor receives only the monopoly profit $$\pi$$. Both effects make $$r^S>r$$, so the market grows too slowly: $$\gamma^S>\gamma$$. Policy: subsidise intermediates (to undo the markup) and/or subsidise R&D, financed by lump-sum taxes.

### 10.1  The decentralised economy and the planner compared

| Object         | Decentralised                                                                      | Planner                                                  | Ratio                                         |
|:---------------|:-----------------------------------------------------------------------------------|:---------------------------------------------------------|:----------------------------------------------|
| Price          | $$1/\alpha$$                                                                         | $$1$$                                                      | —                                             |
| $$X$$            | $$A^{\frac1{1-\alpha}}\alpha^{\frac2{1-\alpha}}LN$$                                  | $$A^{\frac1{1-\alpha}}\alpha^{\frac1{1-\alpha}}LN$$        | $$X^*/X^{**}=\alpha^{\frac1{1-\alpha}}<1$$      |
| $$Y$$ (same $$N$$) | $$A^{\frac1{1-\alpha}}\alpha^{\frac{2\alpha}{1-\alpha}}LN$$                          | $$A^{\frac1{1-\alpha}}\alpha^{\frac{\alpha}{1-\alpha}}LN$$ | $$Y^*/Y^{**}=\alpha^{\frac\alpha{1-\alpha}}<1$$ |
| Return $$r$$     | $$\frac L\eta A^{\frac1{1-\alpha}}\frac{1-\alpha}{\alpha}\alpha^{\frac2{1-\alpha}}$$ | same with $$\alpha^{\frac1{1-\alpha}}$$                    | $$r^*/r^{**}=\alpha^{\frac1{1-\alpha}}<1$$      |
| Growth         | $$\gamma^*=(r^*-\rho)/\theta$$                                                       | $$\gamma^{**}=(r^{**}-\rho)/\theta$$                       | $$\gamma^*<\gamma^{**}$$                        |

> **Comparing growth rates.** The factor $$\alpha^{1/(1-\alpha)}$$ relates the two interest rates, $$r^*=\alpha^{1/(1-\alpha)}r^{**}$$, but it does not relate the two growth rates. That ratio holds for $$r$$, not for $$\gamma$$, unless $$\rho=0$$. What holds in general is $$\gamma^*<\gamma^{**}$$, because $$r^*<r^{**}$$.

### 10.2  Why the decentralised economy falls short

Both distortions come from the monopoly price $$1/\alpha>1$$.

1.  **Static inefficiency.** Intermediates are under-used ($$X^*<X^{**}$$), so output at a given $$N$$ is too low: the usual deadweight loss.

2.  **Dynamic inefficiency.** The inventor captures only part of the social surplus a new variety creates, so $$r^*<r^{**}$$, too few resources go to research and $$\gamma^*<\gamma^{**}$$. There is no offsetting “business-stealing” force in this version, since new varieties do not make old ones obsolete.

### 10.3  Policy: a subsidy to intermediates

A subsidy on purchases of intermediates, financed lump sum, that lowers the price final-good firms pay from $$1/\alpha$$ to $$1$$ (per-unit subsidy $$(1-\alpha)/\alpha$$) raises demand to $$X^{**}/N$$ while the monopolist still charges $$1/\alpha$$. Profit per variety rises by $$X^{**}/X^*=\alpha^{-1/(1-\alpha)}$$, so $$r=\alpha^{-\frac{1}{1-\alpha}}r^*=\frac L\eta A^{\frac1{1-\alpha}}\left(\frac{1-\alpha}{\alpha}\right)\alpha^{\frac2{1-\alpha}}\alpha^{-\frac1{1-\alpha}}=r^{**}.$$ One instrument removes both distortions. A research subsidy alone corrects only the dynamic distortion, and a subsidy to final goods likewise falls short. The financing tax must be lump sum, or it reintroduces an inefficiency.

## 11  Past-Year Questions and Solutions

Each question is restated in a shaded block, followed by its solution and, where the economics merits separate comment, an Intuition block. Displayed equations in the solutions are unnumbered, and results from the preceding sections are cited by section number. The questions are restated in condensed form from the examination papers; where a paper admits more than one reading, the solution states the reading adopted. Question 3 of the 2021 paper (Grossman–Helpman product cycles) is an extension of the expanding-varieties framework and is reconstructed from the original article.

### 11.1  2021 End-Semester, Question 1: Romer model with a generalised aggregator

> **Question 1 (30 marks).** Final-good firm $$i$$ produces $$Y_i=AL_i^{1-\alpha}\Big[\sum_{j=1}^NX_{ij}^\sigma\Big]^{\alpha/\sigma}$$ with $$0<\sigma<1$$; the case $$\sigma=\alpha$$ is the standard model of Sections 2–8. The final good is the numeraire, each intermediate is made one-for-one from the final good, and each variety is supplied by a single patent-holding monopolist. Write $$S_i=\sum_jX_{ij}^\sigma$$. (1) Derive the price and quantity of each intermediate. (2) State the free-entry condition for research and the resulting rate of return. (3) Find the steady-state growth rates and discuss whether a balanced growth path exists. *(Compare Sections 2–8.)*

**1. Prices and quantities.**

*Final goods firm.* $$\max_{L_i,X_{ij}}\ Y_i-wL_i-\sum_jP_jX_{ij}$$. The first-order condition for $$X_{ij}$$: $$\frac{\partial Y_i}{\partial X_{ij}}=AL_i^{1-\alpha}\frac\alpha\sigma S_i^{\frac\alpha\sigma-1}\,\sigma X_{ij}^{\sigma-1}=P_j\ \Longrightarrow\ P_j=\alpha AL_i^{1-\alpha}S_i^{\frac\alpha\sigma-1}X_{ij}^{\sigma-1}.$$ Solving for the demand: $$X_{ij}=\big[\alpha AL_i^{1-\alpha}S_i^{\alpha/\sigma-1}/P_j\big]^{\frac1{1-\sigma}}$$. The elasticity of demand with respect to the price is $$\varepsilon=\dfrac1{1-\sigma}$$ (constant), which is why $$\sigma$$ “determines the elasticity of demand”. (The aggregator $$S$$ is the same for all varieties, so it is taken as given by the monopolist, who is small relative to the whole.)

*Monopolist.* $$\max_{P_j}\ (P_j-1)X_j(P_j)$$. With constant elasticity, the markup rule gives $$\boxed{P_j=\frac{\varepsilon}{\varepsilon-1}=\frac1\sigma>1}.$$ (Derivation: $$d[(P-1)X]/dP=X+(P-1)X'=0\Rightarrow P-1=P/\varepsilon\Rightarrow P=\varepsilon/(\varepsilon-1)$$.)

*Quantity.* All varieties have the same price, so $$X_{ij}=x_i$$ for every $$j$$, $$S_i=Nx_i^\sigma$$. Insert in the demand condition at $$P_j=1/\sigma$$: $$\frac1\sigma=\alpha AL_i^{1-\alpha}N^{\frac\alpha\sigma-1}x_i^{\alpha-1}\ \Longrightarrow\ x_i=L_i\big(\sigma\alpha AN^{\frac\alpha\sigma-1}\big)^{\frac1{1-\alpha}}.$$ (The powers of $$x_i$$ combine as $$(x_i^\sigma)^{\alpha/\sigma-1}x_i^{\sigma-1}=x_i^{\alpha-1}$$.) Aggregating over firms with $$\sum_iL_i=L$$: $$\boxed{X_j=Lx,\qquad x=\big(\sigma\alpha A\,N^{\frac\alpha\sigma-1}\big)^{\frac1{1-\alpha}}}.$$ Profit: $$\pi=(P_j-1)X_j=\dfrac{1-\sigma}{\sigma}Lx=\dfrac{1-\sigma}\sigma L(\sigma\alpha A)^{\frac1{1-\alpha}}N^{\zeta}$$ with $$\zeta\equiv\frac{\alpha/\sigma-1}{1-\alpha}=\frac{\alpha-\sigma}{\sigma(1-\alpha)}.$$ Note $$\zeta=0$$ iff $$\sigma=\alpha$$, $$\zeta<0$$ iff $$\sigma>\alpha$$, $$\zeta>0$$ iff $$\sigma<\alpha$$. Total output: $$Y=\sum_iY_i=ALN^{\alpha/\sigma}x^\alpha\propto N^{1+\zeta}$$ (check: $$\frac\alpha\sigma+\zeta\alpha=\frac{\alpha(1-\sigma)}{\sigma(1-\alpha)}=1+\zeta$$), and total intermediate spending $$NX_j=\sigma\alpha Y$$.

**2. Free entry and the rate of return.** A would-be innovator pays $$\eta$$ units of the final good for a blueprint (an infinite patent) and receives the discounted profit stream: $$V(t)=\int_t^\infty\pi(v)\,e^{-\int_t^vr(s)ds}dv.$$ Differentiating (Leibniz): $$\dot V=rV-\pi$$. Free entry (with $$\eta$$ constant) means $$V(t)=\eta$$ for all $$t$$ at which $$\dot N>0$$, so $$\dot V=0$$ and $$\boxed{r(t)=\frac{\pi(t)}{\eta}=\frac{1-\sigma}{\sigma\eta}\,L\,(\sigma\alpha A)^{\frac1{1-\alpha}}N(t)^{\zeta}}.$$ The household’s Euler equation gives $$\dot c/c=(r-\rho)/\theta$$. *Interpretation:* the rate of return on saving equals the profit-to-cost ratio of R&D. For $$\zeta=0$$ it is a constant; for $$\zeta\ne0$$ it moves with $$N$$: if $$\zeta<0$$ more varieties dilute the profit per variety (the market for each shrinks), driving $$r$$ down; if $$\zeta>0$$ more varieties raise profits.

> **Intuition.** The aggregator determines the elasticity of substitution between varieties and hence the monopolist’s markup, $$1/\sigma$$. In the standard case $$\sigma=\alpha$$ the demand for any one variety does not depend on how many other varieties exist, so profit per variety, and with it the return to research $$\pi/\eta$$, is constant (Section 3). When $$\sigma\neq\alpha$$ the number of varieties enters each monopolist’s demand through the aggregator $$S_i$$, profit changes as $$N$$ grows, and a constant return is lost.

**3. Steady-state growth rates.** From $$x\propto N^\zeta$$ and $$Y\propto N^{1+\zeta}$$: $$g_{X}=\zeta\,g_N,\qquad g_Y=(1+\zeta)\,g_N.$$ A balanced growth path needs $$r$$ constant (otherwise $$\dot c/c$$ varies), and $$r\propto N^\zeta$$.

- **$$\sigma=\alpha$$ ($$\zeta=0$$):** $$r=\pi/\eta$$ is constant. The standard result: $$g_N=g_Y=g_C=\gamma=\dfrac{r-\rho}\theta$$, and $$g_X=0$$ (each variety’s output $$X_j$$ is constant). The resource constraint $$\eta\dot N=(1-\alpha^2)\Phi N-C$$ with $$C\propto N$$ gives $$g_N=\gamma$$.

- **$$\sigma>\alpha$$ ($$\zeta<0$$):** $$r$$ falls as $$N$$ grows, so growth fades out and $$N\to N^*$$ with $$r(N^*)=\rho$$: no sustained growth.

- **$$\sigma<\alpha$$ ($$\zeta>0$$):** $$r$$ rises with $$N$$, growth accelerates without bound; there is no BGP with a finite constant rate.

So a true BGP exists only in the knife-edge case $$\sigma=\alpha$$; this is the point of the question.

> **Intuition.** A balanced growth path requires a constant return to research, and that holds only on the knife-edge $$\sigma=\alpha$$. If $$\sigma>\alpha$$ additional varieties dilute each producer’s market and growth fades; if $$\sigma<\alpha$$ they enlarge it and growth accelerates without bound.

### 11.2  2021 End-Semester, Question 2: Patents of finite duration

> **Question 2 (20 marks).** In the model of Question 1 with $$\sigma=\alpha$$, a patent lapses after $$\tau$$ periods and the variety is then produced competitively at marginal cost, with zero profit. (1) How does this change the free-entry condition? (2) Does the economy necessarily converge to a balanced growth path, and how does $$\tau$$ affect it? (3) Can a longer patent life raise welfare?

**1. Free entry.** A patent holder only earns profits for $$\tau$$ periods: $$V(t)=\int_t^{t+\tau}\pi(v)\,e^{-\int_t^vr(s)ds}\,dv=\eta .$$ Differentiate with respect to $$t$$ and use $$\dot V=0$$: $$0=\pi(t+\tau)e^{-\int_t^{t+\tau}r}-\pi(t)+r(t)\,\eta\quad\Longrightarrow\quad\boxed{r(t)\,\eta=\pi(t)-\pi(t+\tau)\,e^{-\int_t^{t+\tau}r(s)ds}}.$$ *Comment.* With infinite patents $$r=\pi/\eta$$. Now the return is lower: the second term subtracts the value of the profits the innovator would have earned after expiry $$(t+\tau)$$ but that are lost. Constant case ($$\pi$$, $$r$$ constant): $$r\eta=\pi(1-e^{-r\tau})$$. Let $$h(r)=\pi(1-e^{-r\tau})/(r\eta)$$; $$h$$ is decreasing in $$r$$ with $$h(0^+)=\pi\tau/\eta$$ and $$h(\infty)=0$$. Therefore a unique $$\hat r$$ with $$h(\hat r)=1$$ exists iff $$\pi\tau>\eta$$. It satisfies $$\hat r<\pi/\eta$$, increases with $$\tau$$, and tends to $$\pi/\eta$$ as $$\tau\to\infty$$. Growth is positive iff $$\hat r>\rho$$, i.e. iff $$\tau>\tau_{\min}=-\frac1\rho\ln\!\big(1-\frac{\eta\rho}{\pi}\big)$$ (which requires $$\pi>\eta\rho$$).

**2. Convergence and the role of $$\tau$$.** *Not necessarily.* The condition above relates $$r(t)$$ to the *future* profit and rate of return at $$t+\tau$$. Moreover $$\pi$$ depends on the *composition* of the market: with $$N_p(t)=N(t)-N(t-\tau)$$ patented varieties and the rest competitive, the monopolist’s demand depends on $$N_p/N$$. This is a delay (functional) differential system, which does not automatically converge to the BGP; there may be multiple solutions, cycles in the entry of new firms (a burst of innovation, then a wave of expiries), and slow transitional dynamics (history matters for $$\tau$$ periods).

*On the BGP* (constant growth $$\gamma$$): $$N(t-\tau)=N(t)e^{-\gamma\tau}$$, so the fraction of monopolised varieties is $$\frac{N_p}{N}=1-e^{-\gamma\tau}.$$ A longer patent life raises the return $$\hat r$$ (so $$\gamma=(\hat r-\rho)/\theta$$ rises), but also raises the share of monopolised varieties. In the extreme, $$\tau\to\infty$$ gives the standard Romer model; $$\tau\downarrow\tau_{\min}$$ gives zero growth.

**3. Can a longer $$\tau$$ raise welfare?** Intuition: a trade-off.

- *Dynamic gain.* Higher $$\tau$$ $$\Rightarrow$$ higher return to R&D $$\Rightarrow$$ faster creation of varieties $$\Rightarrow$$ higher long-run growth of consumption. The decentralised economy under-invests in R&D relative to the planner (monopolists capture only part of the surplus), so more protection moves the economy towards the optimum.

- *Static loss.* Monopolised varieties are priced at $$1/\sigma>1$$ and produced in smaller quantities than the competitive ones ($$x_c/x_m=\sigma^{-1/(1-\sigma)}>1$$), a deadweight loss, and a longer patent keeps more varieties monopolised.

So an increase in $$\tau$$ *can* be welfare improving, most plausibly when $$\tau$$ is short (the growth gain per extra period of protection is large, especially near $$\tau_{\min}$$). It can be welfare-reducing when $$\tau$$ is already long, so that the extra growth is small compared with the monopoly distortions. An interior optimum $$\tau^*$$ is therefore possible. (Closed forms need $$\sigma=\alpha$$ so that $$\pi$$ is independent of $$N$$.)

> **Intuition.** A patent of finite duration truncates the stream of monopoly profits that rewards the inventor, so the return to research falls below the perpetual-patent value $$\pi/\eta$$, and research is unprofitable altogether when $$\tau$$ is short. Longer protection raises the return and the growth rate, but it also prolongs the period during which a variety is priced above marginal cost. The optimal duration balances the dynamic gain from faster invention against this static loss.

### 11.3  2021 End-Semester, Question 3: Product cycles (Grossman–Helpman)

> **Question 3 (25 marks; reconstructed).** In the Grossman–Helpman product-cycle model the North innovates and the South imitates, and governments may subsidise learning costs in either region. (1) How does an innovation subsidy enter the no-arbitrage condition, and what is its long-run effect on the rates of innovation and imitation? (2) Repeat for an imitation subsidy. (3) Are subsidies in both regions necessarily welfare improving?

> **Source note.** The equations below are *reconstructed* from Grossman and Helpman, “Endogenous Product Cycles” (Economic Journal, 1991; NBER w2913) using the standard formulation (log preferences, constant-elasticity-of-substitution varieties, expenditure fixed). If a text uses different notation (e.g. $$a_I$$, $$a_M$$), map the symbols; the logic of the answers is the same. Direction of effects in the narrow-gap innovation case was verified numerically, not by general proof.

**Set-up.** Two regions: North (N) innovates and South (S) imitates. $$n$$ = number of varieties produced in the North, $$m$$ = in the South, $$N=n+m$$ the total (a steady state has $$\dot N/N=g$$, the rate of innovation). Imitation hits a Northern variety at the rate $$\mu$$ (the imitation rate); steady state requires the Northern share $$\nu=n/N=\dfrac g{g+\mu}$$. Utility is $$\int e^{-\rho t}\ln u\,dt$$ with $$u=(\int x^\alpha)^{1/\alpha}$$ and constant world nominal expenditure, so $$r=\rho$$ in the numeraire (Northern wage $$w_N=1$$). Learning costs: a new variety costs $$a_N/N$$ units of Northern labour, an imitation $$a_S/m$$ units of Southern labour; the government pays the fraction $$1-\gamma_i$$, so the firm’s private cost is $$\gamma_i\times$$ the full cost. Let $$h_i=L_i/a_i$$. Subsidies are financed by lump-sum taxes, which do not distort decisions.

**1. Innovation subsidy and the no-arbitrage condition (North).**

*Free entry:* the value of a Northern firm equals its private cost of development, $$v_N=\gamma_Na_N/N$$. As $$N$$ grows at $$g$$, $$v_N$$ falls at $$g$$: $$\dot v_N/v_N=-g$$.

*Profit:* price $$p_N=1/\alpha$$ (markup over wage $$1$$); manufacturing labour is $$L_N-a_Ng$$ (total labour less innovation labour $$a_N\dot N/N$$), spread over $$n=\nu N$$ firms: $$x_N=(L_N-a_Ng)/(\nu N)$$, so $$\pi_N=\dfrac{1-\alpha}{\alpha}x_N$$.

*No-arbitrage* (return on a Northern firm equals the riskless rate $$\rho$$ allowing for the imitation risk $$\mu$$, a Poisson loss of the whole firm): $$\dfrac{\pi_N}{v_N}+\dfrac{\dot v_N}{v_N}=\rho+\mu$$. Substituting, $$\boxed{\frac{1-\alpha}{\alpha\gamma_N}\,(h_N-g)\,\frac{g+\mu}g=\rho+g+\mu}\qquad(NN).$$ So yes, the subsidy enters: $$\gamma_N$$ divides profit-to-cost. Solving for $$\mu$$: $$g+\mu=\frac{\rho}{\dfrac{1-\alpha}{\alpha\gamma_N}\dfrac{h_N-g}{g}-1}.$$ A lower $$\gamma_N$$ (a larger subsidy) increases the denominator, so for every $$g$$ the $$NN$$ curve is at a *lower* $$\mu$$: $$NN$$ shifts down (towards less imitation risk consistent with free entry). With $$\gamma_N=1$$, $$\mu=\dfrac{g(g-\hat g)}{(1-\alpha)h_N-g}$$ with $$\hat g=(1-\alpha)h_N-\alpha\rho$$.

*Long-run effect.* The equilibrium is the intersection of $$NN$$ with the South’s curve.

- **Wide gap** ($$w_N/w_S$$ large, so Southern imitators charge the unconstrained monopoly price): South’s no-arbitrage gives the $$SS$$ curve *independent of $$\mu$$*, derived below, a vertical line at $$g_{SS}$$. Then the innovation subsidy shifts $$NN$$ only: *$$g$$ unchanged, $$\mu$$ lower*.

- **Narrow gap**: $$NN$$ and the labour-market-clearing curve $$XX$$ determine $$(g,\mu)$$; $$XX$$ does not contain $$\gamma_N$$. The shift of $$NN$$ raises both the rate of innovation $$g$$ and the rate of imitation $$\mu$$ (obtained numerically for a benchmark parameter set). Cheaper innovation draws labour into R&D and the larger stock of Northern products gives the South more to imitate.

**2. Imitation subsidy and the no-arbitrage condition (South).**

*Wide gap.* Value of a Southern firm: $$v_S=\gamma_Sa_Sw_S/m$$, again falling at $$g$$ (since $$m$$ grows at $$g$$ in steady state). The monopoly price is $$w_S/\alpha$$, profit $$\pi_S=\frac{1-\alpha}\alpha w_Sx_S$$ with $$mx_S=L_S-a_Sg$$ (labour used in imitation: $$a_S\dot m/m$$). The Southern firm faces no imitation risk, so $$\pi_S/v_S+\dot v_S/v_S=\rho$$: $$\frac{1-\alpha}{\alpha\gamma_S}(h_S-g)=\rho+g\ \Longrightarrow\ \boxed{g=\frac{(1-\alpha)h_S-\alpha\gamma_S\rho}{1-\alpha+\alpha\gamma_S}}\qquad(SS).$$ The condition is vertical in $$(g,\mu)$$. Since $$\dfrac{\partial g}{\partial\gamma_S}=-\dfrac{\alpha(1-\alpha)(h_S+\rho)}{(1-\alpha+\alpha\gamma_S)^2}<0$$, **an imitation subsidy ($$\gamma_S\downarrow$$) shifts $$SS$$ to the right: $$g$$ rises**, and along $$NN$$ the rate of imitation $$\mu$$ rises as well. (In the wide gap the long-run rate of innovation is pinned down by Southern resources, not by Northern ones.)

*Narrow gap.* The Southern imitator must limit-price at the Northern wage, $$p_S=w_N=1$$, with profit $$(1-w_S)x_S$$ per unit; with the relative wage $$\omega=w_S/w_N$$ no-arbitrage reads $$\Big(\dfrac1\omega-1\Big)(h_S-g)=\gamma_S(\rho+g)$$: $$\omega=\frac{h_S-g}{h_S-g+\gamma_S(\rho+g)} .$$ The pair $$(NN,XX)$$ determines $$(g,\mu)$$ and does not involve $$\gamma_S$$, so an imitation subsidy leaves $$g$$ and $$\mu$$ unchanged; it only raises $$\omega$$, the South’s relative wage: the subsidy ends up in the Southern wage, not in more imitation.

**3. Are subsidies in both regions necessarily welfare improving?** **No**, for several reasons:

- *Growth vs. level and distribution.* Faster innovation raises the growth rate, but the subsidy is financed by lump-sum taxes; the resources diverted to R&D lower current consumption. With high $$\rho$$ this loses.

- *Zero-sum imitation.* Imitation transfers monopoly rents from the North to the South without creating new varieties. An imitation subsidy raises $$\mu$$ (wide gap), which shortens the expected life of Northern products and so cuts Northern profit streams; this redistribution is a loss for the North and a gain for the South, so the net global effect is ambiguous.

- *Pecuniary effects.* Subsidies change relative wages $$\omega$$ and the terms of trade; in the narrow gap the imitation subsidy only raises $$\omega$$, which redistributes between regions (one region’s gain is the other’s loss) without raising $$g$$.

- *Strategic effects.* If both governments subsidise, a subsidy war can lower welfare in both; and the competitive equilibrium already overstates monopoly profits (markup $$1/\alpha$$) so the distortion of subsidised entry may offset the gains.

### 11.4  2023 End-Semester, Question 2: Romer model with a subsidy to intermediates

> **Question 2 (15 marks).** The economy is the Romer economy of the 2021 end-semester Question 1 (Section 11.1); parts 1–3 repeat that question. Set $$\sigma=\alpha$$. (4) The government subsidises the purchase of intermediates, paying the fraction $$\chi$$ of their price. What value of $$\chi$$ makes the decentralised quantity equal to the planner’s? (5) The subsidy is financed by a constant consumption tax $$\tau$$. What rate balances the budget? Does the policy deliver the social planner’s allocation?

Parts 1–3 are the same as 2021 Q1 (generalised Romer model with $$Y_i=AL_i^{1-\alpha}[\sum_jX_{ij}^\sigma]^{\alpha/\sigma}$$); see Section 11.1 for the full derivation: $$P_j=1/\sigma$$, $$X_j=L(\sigma\alpha AN^{\alpha/\sigma-1})^{1/(1-\alpha)}$$, free entry $$V=\eta\Rightarrow r=\pi/\eta$$, and a true BGP only if $$\sigma=\alpha$$ (growth $$\gamma=(r-\rho)/\theta$$). Parts 4–5 set $$\sigma=\alpha$$.

**Benchmark quantities ($$\sigma=\alpha$$).** Write $$b\equiv\alpha^{\frac\alpha{1-\alpha}}A^{\frac1{1-\alpha}}L .$$ *Decentralised, no policy:* $$P=1/\alpha$$ and $$X^D=(\alpha^2A)^{\frac1{1-\alpha}}L=\alpha^{\frac2{1-\alpha}}A^{\frac1{1-\alpha}}L$$. *Social planner:* the planner chooses $$X$$ to maximise net output $$AL^{1-\alpha}NX^\alpha-NX$$: $$\alpha AL^{1-\alpha}X^{\alpha-1}=1$$ gives $$X^S=(\alpha A)^{\frac1{1-\alpha}}L=\alpha b,\qquad Y^S=AL^{1-\alpha}N(X^S)^\alpha=bN,\qquad r^S=\frac{Y^S/N-X^S}{\eta}=\frac{(1-\alpha)b}{\eta}.$$ (The planner uses intermediates until their marginal product equals their resource cost 1; the decentralised monopolist restricts them because it charges $$1/\alpha$$.) Note $$X^D/X^S=\alpha^{\frac1{1-\alpha}}<1$$.

**4. Required subsidy rate $$\chi$$.** The government pays the fraction $$\chi$$ of the price, so the final-good firm faces net price $$(1-\chi)P=(1-\chi)/\alpha$$ and demands $$X_j=L\Big(\frac{\alpha A}{(1-\chi)/\alpha}\Big)^{\frac1{1-\alpha}}=\frac{L(\alpha^2A)^{\frac1{1-\alpha}}}{(1-\chi)^{\frac1{1-\alpha}}}.$$ (The monopolist’s price stays $$1/\alpha$$: demand as a function of the gross price has the same constant elasticity $$\frac1{1-\alpha}$$, so the markup rule is unchanged.) Equate to the planner’s quantity: $$\frac{\alpha^{\frac2{1-\alpha}}}{(1-\chi)^{\frac1{1-\alpha}}}=\alpha^{\frac1{1-\alpha}}\ \Longrightarrow\ (1-\chi)^{\frac1{1-\alpha}}=\alpha^{\frac1{1-\alpha}}\ \Longrightarrow\ \boxed{\chi=1-\alpha}.$$ Equivalent argument: the subsidy must make the *net* price equal to marginal cost, $$(1-\chi)/\alpha=1$$.

> **Intuition.** The static allocation contains a single wedge: the monopoly price $$1/\alpha$$ exceeds the marginal cost $$1$$ of an intermediate, so final-good firms use too little of each variety. A subsidy that lowers the buyer’s net price to marginal cost removes the wedge, while the monopolist still receives $$1/\alpha$$ per unit. Its profit therefore rises, and the government pays the difference of $$(1-\alpha)/\alpha$$ per unit. Section 10.3 gives the same argument in the notation of the model.

**5. Required consumption tax $$\tau$$.** Budget balance: subsidy bill $$=$$ tax revenue, $$\chi\,P\,N X^S=\tau\,C\ \Longrightarrow\ \tau=\frac{1-\alpha}{\alpha}\cdot\frac{N X^S}{C}.$$ With the subsidy the monopolist earns $$\pi=(P-1)X^S=\frac{1-\alpha}\alpha\alpha b=(1-\alpha)b$$, so $$r=\pi/\eta=(1-\alpha)b/\eta=r^S$$. A constant consumption tax does not enter the Euler equation (it multiplies consumption in every period), so $$\gamma=(r^S-\rho)/\theta=\gamma^S$$. The resource constraint $$\eta\dot N=Y-NX-C=(1-\alpha)bN-C$$ then gives (by the same stability argument as in Section 8) $$C=zN$$ with $$z=(1-\alpha)b-\eta\gamma^S>0$$. Therefore, using $$NX^S=\alpha bN$$, $$\tau=\frac{1-\alpha}\alpha\cdot\frac{\alpha b}{(1-\alpha)b-\eta\gamma^S}=\frac{r^S}{r^S-\gamma^S}=\boxed{\frac{\theta r^S}{(\theta-1)r^S+\rho}}.$$ It is a constant because $$NX^S$$ and $$C$$ both grow at $$\gamma^S$$ on the balanced path. (It exceeds $$1$$: the subsidy bill equals total monopoly profit $$N\pi=(1-\alpha)bN$$, which is larger than consumption $$C=(1-\alpha)bN-\eta\dot N$$. Numerically, for $$\alpha=0.33$$, $$\theta=2$$, $$\rho=0.02$$, $$\eta=4$$, $$A=L=1$$: $$r^S=0.0970$$, $$\gamma^S=0.0385$$, $$\tau=1.658$$, and both formulas agree.)

> **Intuition.** The subsidy must be financed. A constant consumption tax is used because it does not distort the Euler equation: it raises the price of consumption by the same factor at every date, so the intertemporal trade-off is unchanged. The required rate exceeds one because the subsidy bill equals total monopoly profit, which is larger than consumption once research spending is deducted from net output. The figure is a property of the stylised model, not a realistic tax design.

**Does the policy necessarily give the social planner’s allocation?** Yes in this model: the quantity of each intermediate equals $$X^S$$; $$r=r^S$$ so the growth rate equals $$\gamma^S$$; the resource constraint is identical to the planner’s, so $$C/N$$ and the level path coincide. A constant $$\tau$$ is consistent with budget balance at every date because there are no transition dynamics. The caveats: (i) it relies on $$\sigma=\alpha$$ and on the government knowing $$\alpha$$; with $$\sigma\ne\alpha$$ there is no BGP and no constant pair $$(\chi,\tau)$$ works; (ii) the required tax rate is large ($$>1$$), which may be infeasible or cause evasion; (iii) it relies on the consumption tax being non-distortionary (constant, with inelastic labour); a time-varying $$\tau$$ would distort the Euler equation; (iv) it corrects the monopoly distortion only; other distortions (e.g. research externalities in other versions) would need other instruments.

### 11.5  2023 End-Semester, Question 3: Government consultants

> **Question 3 (10 marks).** Set $$\sigma=\alpha$$. The government employs a fraction $$\omega\in(0,1)$$ of the labour force as consultants, whose services affect neither utility nor production. They are paid the market wage, financed by a constant consumption tax $$\tau>0$$. (1) Find the growth rates of consumption and of the number of varieties. (2) How does an increase in $$\omega$$ affect growth? (3) Suppose consultants provide services that build social trust and lower research costs. How could this change the answer to (2)?

**1. Growth rates of $$c$$ and $$N$$.** Final-good production uses only $$L'=(1-\omega)L$$. Repeating the derivations of Sections 2–5 (demand $$X_j=L'(\alpha A/P_j)^{1/(1-\alpha)}$$; price $$P=1/\alpha$$; $$X=L'A^{\frac1{1-\alpha}}\alpha^{\frac2{1-\alpha}}$$): $$\pi'=\frac{1-\alpha}\alpha X=(1-\omega)\,\pi,\qquad \pi=(1-\alpha)\alpha^{\frac{1+\alpha}{1-\alpha}}A^{\frac1{1-\alpha}}L,$$ and $$Y'=(1-\omega)\Phi N$$ with $$\Phi=A^{\frac1{1-\alpha}}\alpha^{\frac{2\alpha}{1-\alpha}}L$$, $$NX=\alpha^2Y'$$. Free entry $$V=\eta$$ gives $$r=\pi'/\eta=(1-\omega)\pi/\eta$$. The constant consumption tax does not distort the Euler equation: $$\boxed{\frac{\dot c}c=\gamma(\omega)=\frac1\theta\Big[\frac{(1-\omega)\pi}\eta-\rho\Big]}.$$ Resource constraint: $$Y'=C+NX+\eta\dot N$$ (consultants consume their wages out of $$C$$ but produce nothing), so $$\eta\dot N=(1-\alpha^2)(1-\omega)\Phi N-C$$. As in Section 8, $$z=C/N$$ is unstable at its steady value $$z^*=(1-\alpha^2)(1-\omega)\Phi-\eta\gamma(\omega)$$, so $$C=z^*N$$ and $$\dot N/N=\dot C/C$$: $$g_c=g_N=\gamma(\omega),$$ provided $$z^*>0$$ and $$r>\rho$$, i.e. $$\omega<1-\eta\rho/\pi$$ (“$$\omega$$ of moderate size”). The tax rate that balances the budget is $$\tau=\dfrac{wL\omega}{C}=\dfrac{\omega(1-\alpha)\Phi N}{C}$$, a constant on the BGP.

**2. Effect of higher $$\omega$$.** $$\dfrac{\partial\gamma}{\partial\omega}=-\dfrac{\pi}{\theta\eta}<0$$. A higher $$\omega$$ *lowers growth*. Intuition: the consultants produce nothing, so fewer workers use the intermediate inputs; the market for each variety shrinks, monopoly profit $$\pi'=(1-\omega)\pi$$ falls, the return to R&D falls and so does the rate at which new varieties are created. (The consumption tax itself is neutral for growth.)

> **Intuition.** Consultants produce nothing, so each worker moved into consulting shrinks the market in which machine-makers sell. Monopoly profit is proportional to the labour that uses the machines, so the return to inventing falls with $$\omega$$, and so does the growth rate. The consumption tax that pays the consultants is neutral for growth because it is constant.

**3. Consultants provide trust and research-cost reduction.** Social-trust services plausibly reduce the perceived risk of investing or the effective impatience/discount rate, so $$\rho=\rho(\omega)$$ with $$\rho'<0$$ (alternatively they reduce an expropriation hazard, which enters like a lower discount rate). Technical-scientific services lower the research cost: $$\eta=\eta(\omega)$$ with $$\eta'<0$$. Then $$\gamma(\omega)=\frac1\theta\Big[\frac{(1-\omega)\pi}{\eta(\omega)}-\rho(\omega)\Big],\qquad
\frac{\partial\gamma}{\partial\omega}=\frac1\theta\Big\{\pi\,\frac{-\eta(\omega)-(1-\omega)\eta'(\omega)}{\eta(\omega)^2}-\rho'(\omega)\Big\}.$$ The term $$-\rho'>0$$ is always positive; the first term is positive iff $$(1-\omega)\vert \eta'(\omega)\vert >\eta(\omega)$$. So the conclusion of part 2 can be *reversed*: growth can rise with $$\omega$$ when consultants’ services strongly cut research costs or discount rates. In that case the growth-maximising share $$\omega^*$$ solves $$\partial\gamma/\partial\omega=0$$, and for $$\omega<\omega^*$$ more consultants raise growth, beyond it they reduce it.

> **Intuition.** Public employment need not be unproductive. If some services lower the effective discount rate or the cost of research, the loss of production labour can be outweighed, and growth rises with $$\omega$$ up to a maximum $$\omega^*$$. Beyond that point the loss of market size dominates.

### 11.6  2024 End-Semester, Question 3: Romer model with rising research costs

> **Question 3 (28 marks).** In the model of Sections 2–8 the cost of a new blueprint is $$\eta(N)=\psi N^\sigma$$ with $$\sigma>0$$ and $$\psi>0$$; write $$\Phi=A^{1/(1-\alpha)}\alpha^{2\alpha/(1-\alpha)}L$$. (1) Why might $$\eta'(N)>0$$? (2) How does this change prices, quantities and profits? (3) State the free-entry condition and solve for $$r(t)$$ using Leibniz’s rule; interpret the result. (4) How is $$\dot c/c$$ related to $$\dot N/N$$? (5) Find the steady-state values of $$C$$ and $$N$$ and analyse the dynamics.

**1. Why $$\eta'(N)>0$$?** The cheapest ideas are found first (“fishing out”): as the stock of ideas grows, new ideas become harder and more expensive to find; also, a larger set of existing varieties means more congestion and duplication in research. Another view: R&D uses scarce inputs (researchers’ time, laboratory capacity) whose price rises with more activity. The consequence is diminishing returns to R&D in $$N$$: ideas get harder to find (Jones/Bloom et al.).

**2. Effect on prices, quantities, profits.** None. Stage 1 and 2 decisions (final-goods demand for $$X_j$$, monopoly pricing) are static and do not involve the cost of R&D. As in Sections 3 and 4: $$P=\frac1\alpha,\qquad X=L\,A^{\frac1{1-\alpha}}\alpha^{\frac2{1-\alpha}},\qquad \pi=(1-\alpha)\,\alpha^{\frac{1+\alpha}{1-\alpha}}A^{\frac1{1-\alpha}}L,$$ all independent of $$N$$ and of $$\eta$$ (marginal cost of making a variety is still $$1$$). Output is $$Y=\Phi N$$ and $$NX=\alpha^2Y$$. The cost $$\eta$$ affects only the R&D (free entry) stage.

**3. Free entry and the interest rate.** The value of a patent is $$V(t)=\int_t^\infty\pi\,e^{-\int_t^vr}dv$$ and free entry sets $$V(t)=\eta(N(t))$$. Differentiate (Leibniz): $$\dot V=rV-\pi,\qquad\text{and}\qquad \dot V=\eta'(N)\dot N=\sigma\psi N^{\sigma-1}\dot N .$$ So $$r\eta-\pi=\eta'\dot N$$ and $$\boxed{r(t)=\frac{\pi}{\psi N^\sigma}+\sigma\frac{\dot N}N}.$$ *Interpretation.* The first term is the dividend yield $$\pi/V$$; the second is the *capital gain*: since new patents cost more as $$N$$ grows, the value of an existing patent grows at $$\sigma\dot N/N$$ along the free-entry condition, so holding it earns a capital gain. (In the constant-$$\eta$$ model, $$r=\pi/\eta$$: no capital gain.)

**4. Consumption growth and idea growth.** Euler equation $$\dot c/c=(r-\rho)/\theta$$ gives $$\boxed{\frac{\dot c}c=\frac1\theta\Big[\frac{\pi}{\psi N^\sigma}+\sigma\frac{\dot N}N-\rho\Big]}.$$ Faster idea growth raises consumption growth (through the capital gain), but the dividend yield falls as $$N$$ increases because costs rise.

**5. Steady state.** The resource constraint: $$Y=C+NX+\eta\dot N$$, i.e. with $$Y=\Phi N$$ and $$NX=\alpha^2Y$$, $$\dot N=\frac{(1-\alpha^2)\Phi N-C}{\psi N^\sigma}.$$ Together with $$\dot C=\dfrac C\theta\Big[\dfrac\pi{\psi N^\sigma}+\sigma\dfrac{\dot N}{N}-\rho\Big]$$ this is a two-dimensional system in $$(N,C)$$.

*Steady state* ($$\dot N=0$$, $$\dot C=0$$): $$\dot N=0$$ gives $$C^*=(1-\alpha^2)\Phi N^*$$. $$\dot C=0$$ with $$\dot N=0$$ gives $$\pi/(\psi N^{*\sigma})=\rho$$: $$\boxed{N^*=\Big[\frac\pi{\rho\psi}\Big]^{1/\sigma},\qquad C^*=(1-\alpha^2)\Phi N^*}.$$ *Dynamics.* The Jacobian at $$(N^*,C^*)$$ is (with $$a=(1-\alpha^2)\Phi$$, $$\eta^*=\psi N^{*\sigma}$$) $$J=\begin{pmatrix}a/\eta^*&-1/\eta^*\\ \dfrac{C^*\sigma}{\theta N^*}\Big(\dfrac a{\eta^*}-\rho\Big)&-\dfrac{C^*\sigma}{\theta N^*\eta^*}\end{pmatrix},\qquad\det J=-\frac{C^*\sigma\rho}{\theta N^*\eta^*}<0,$$ so the steady state is a saddle point: a unique stable arm; $$N$$ converges monotonically to $$N^*$$ and growth fades. The economy has *no sustained growth*: rising R&D costs bring the growth of ideas, and with it consumption growth, to zero in the long run, just like in a semi-endogenous model.

  
Schematic phase diagram: $$\dot N>0$$ below the $$\dot N=0$$ line, $$\dot C>0$$ below the $$\dot C=0$$ curve; the stable arm slopes upward to the saddle.

> **Intuition.** With a constant research cost an inventor’s patent has a stable value, and the return to research is the dividend yield $$\pi/\eta$$ alone. When the cost rises with $$N$$, the value of existing patents rises with it, so holders earn a capital gain $$\sigma\dot N/N$$ in addition to the dividend yield. The dividend yield falls as $$N$$ grows, because research becomes dearer while profit per variety is constant. Invention therefore stops where the dividend yield equals the rate of time preference, at $$N^*$$: the economy settles at a level of technology determined by parameters, with no endogenous growth in the long run.

### 11.7  2025 End-Semester, Question 2: Romer model with skilled and unskilled labour

> **Question 2 (17 marks).** Skilled labour $$L_s$$ and unskilled labour $$L_u$$ satisfy $$L_s+L_u=\bar L$$. Output is $$Y=L_u^{1-\alpha}\sum_{i=1}^NX_i^\alpha$$, new varieties are created according to $$\dot N=\delta NL_s$$, and monopolists make intermediates one-for-one from the final good. The supplies $$L_s=\bar L_s$$ and $$L_u=\bar L-\bar L_s$$ are fixed. (1) Explain the roles of $$L_s$$ and $$L_u$$. (2) Find the growth rate of $$N$$. (3) Derive the demand for intermediates. (4) Find the growth rate of output. (5) Analyse a reallocation of $$d$$ workers from unskilled to skilled employment. (6) Analyse a subsidy that permanently raises $$L_s$$: effects on output, growth and welfare. (7) How does the analysis change if $$\dot N=\delta N^\phi L_s$$ with $$0<\phi<1$$? *(Compare Sections 2 and 3.)*

**1. Roles of $$L_s$$ and $$L_u$$.** Skilled labour is the only input into inventing new varieties: $$\dot N=\delta NL_s$$ (each skilled researcher produces ideas at rate $$\delta N$$, where $$N$$ is the existing stock of ideas, a knowledge spillover). Unskilled labour is the complementary factor in final production, with output elasticity $$1-\alpha$$, and its wage is the marginal product $$w_u=(1-\alpha)Y/L_u$$. It is natural because designing new blueprints needs advanced training (high-skill, non-routine tasks), whereas final goods production uses routine tasks with standard inputs. The two stocks together exhaust $$\bar L$$.

**2. Growth of varieties.** $$g_N(t)=\frac{\dot N}{N}=\delta L_s(t),\qquad\boxed{g_N^*=\delta\bar L_s}.$$

> **Intuition.** Skilled labour is the only input into invention, and the productivity of a researcher is proportional to the stock of existing ideas $$N$$ (a knowledge spillover). This makes the growth rate of varieties constant and proportional to $$L_s$$.

**3. Final-goods firm and demand.** With symmetry, $$Y=L_u^{1-\alpha}NX^\alpha$$. The firm solves $$\max\ L_u^{1-\alpha}\sum_iX_i^\alpha-wL_u-\sum_iP_iX_i$$: $$\pi_F=L_u^{1-\alpha}NX^\alpha-w_uL_u-NP\,X,\qquad\frac{\partial\pi_F}{\partial X_i}=\alpha L_u^{1-\alpha}X_i^{\alpha-1}-P_i=0\ \Longrightarrow\ \boxed{X_i=L_u\Big(\frac\alpha{P_i}\Big)^{\frac1{1-\alpha}}}.$$ Elasticity of demand $$\frac1{1-\alpha}$$; monopolists therefore charge $$P=1/\alpha$$, so $$X=L_u\,\alpha^{\frac2{1-\alpha}}$$.

**4. Output growth.** Take logs of $$Y=L_u^{1-\alpha}NX^\alpha$$ with $$L_u$$ constant: $$\boxed{g_Y=g_N+\alpha g_X}.$$ With the monopoly price $$P=1/\alpha$$ constant, $$X=L_u\alpha^{2/(1-\alpha)}$$ is constant, $$g_X=0$$, hence on the balanced growth path $$g_Y=g_N=\delta\bar L_s .$$

> **Intuition.** Output has three components: unskilled labour, the number of varieties and the quantity of each variety. Unskilled labour and the quantity per variety are constant, since the monopoly price is constant, so only $$N$$ grows.

**5. Reallocating $$d$$ of labour from unskilled to skilled.** With $$P=1/\alpha$$: $$Y(t)=\kappa L_uN(t)$$ with $$\kappa=\alpha^{\frac{2\alpha}{1-\alpha}}$$ (from $$L_u^{1-\alpha}N(L_u\alpha^{2/(1-\alpha)})^\alpha$$), and $$N(t)=N_0e^{\delta L_st}$$. Hence $$Y(t)=\kappa\,L_u\,N_0\,e^{\delta L_st}.$$ *Short run:* $$N_0$$ is a given stock, so the level of output falls immediately in proportion to the fall in unskilled labour: $$\Delta\ln Y=-d/L_u<0$$ (wages of unskilled workers and output per worker fall). *Long run:* the growth rate rises from $$\delta L_s$$ to $$\delta(L_s+d)$$. **Level–growth trade-off:** output is lower at first, higher later; the paths cross when $$(L_u-d)e^{\delta(L_s+d)t}=L_ue^{\delta L_st}$$, i.e. at $$t^*=\frac{\ln\!\big(L_u/(L_u-d)\big)}{\delta d}\approx\frac1{\delta L_u}\quad(d\text{ small}),$$ after which output is permanently higher (and the gap widens). Intuition: moving workers out of production sacrifices current output; moving them into R&D adds to the stock of ideas, which compounds.

> **Intuition.** Moving workers into research lowers current output at once, because $$N_0$$ is a given stock, but raises the growth rate. The two output paths cross after about $$1/(\delta L_u)$$ periods. The response is a level–growth trade-off, as in an individual’s decision to study: earnings fall during training and rise faster afterwards.

**6. Policy: subsidising advanced education to raise $$L_s$$ permanently.**

- *Short run:* aggregate output falls, because fewer unskilled workers produce final goods (plus the fiscal cost of the subsidy, financed by taxes).

- *Long run:* the growth rate of $$N$$, $$Y$$ and $$c$$ rises from $$\delta L_s$$ to $$\delta(L_s+d)$$, a permanent growth effect (the policy changes a growth rate, not just a level).

- *Welfare:* not necessarily improving. Take log utility with $$c=(1-\alpha^2)Y/\bar L$$ (intermediates use $$\alpha^2Y$$). Then $$\ln c(t)=\ln[(1-\alpha^2)\kappa L_uN_0/\bar L]+\delta L_st$$ and $$W=\int_0^\infty e^{-\rho t}\ln c(t)\,dt=\frac1\rho\ln\!\Big[\frac{(1-\alpha^2)\kappa(\bar L-L_s)N_0}{\bar L}\Big]+\frac{\delta L_s}{\rho^2}.$$ Then $$\dfrac{\partial W}{\partial L_s}=-\dfrac1{\rho L_u}+\dfrac\delta{\rho^2}>0\iff\delta L_u>\rho$$. So an increase in $$L_s$$ raises welfare only if the economy is patient enough ($$\rho$$ small) and enough unskilled labour is left ($$L_u>\rho/\delta$$); the welfare-maximising allocation is $$L_s^*=\bar L-\rho/\delta$$ (if positive). Impatient societies value the initial output loss more than future growth. Other reasons for ambiguity: the education subsidy has a resource cost, and because researchers do not internalise the spillover from $$N$$ the market tends to under-provide $$L_s$$ (a case for the policy), whereas too much $$L_s$$ starves production.

> **Intuition.** Welfare weights the initial loss and the later gains by the discount rate. The condition $$\delta L_u>\rho$$ says that the growth gain outweighs the output loss only when the society is sufficiently patient and enough unskilled labour remains in production.

**7. Diminishing returns in the number of varieties: $$\dot N=\delta N^\phi L_s$$, $$0<\phi<1$$.** $$g_N=\frac{\dot N}N=\delta L_sN^{\phi-1},$$ which *falls* as $$N$$ rises. A balanced path would need $$g_N$$ constant, i.e. $$N^{\phi-1}$$ constant, which is impossible for $$N$$ growing. Solve exactly: $$N^{-\phi}\dot N=\delta L_s\Rightarrow\frac d{dt}N^{1-\phi}=(1-\phi)\delta L_s$$, so $$N(t)^{1-\phi}=N_0^{1-\phi}+(1-\phi)\delta L_st\ \Longrightarrow\ g_N(t)=\frac{\delta L_s}{N_0^{1-\phi}+(1-\phi)\delta L_st}\ \xrightarrow[t\to\infty]{}0 .$$ Since $$Y=\kappa L_uN$$, $$g_Y=g_N\to0$$: **no endogenous long-run growth**; $$N$$ grows only polynomially, like $$t^{1/(1-\phi)}$$. Ideas become harder to find ($$\phi<1$$ means that the stock of knowledge helps research less than proportionally). Positive long-run growth would require a growing research input: if $$L_s$$ grew at rate $$n_s$$ the balanced growth rate would be $$g_N=n_s/(1-\phi)$$ (semi-endogenous growth), independent of $$\delta$$ and of the level of $$L_s$$.

> **Intuition.** If each idea is harder to find than the last, a constant research input yields growth that declines to zero. Sustained growth requires a growing research input, which is the semi-endogenous result: long-run growth depends on the growth rate of the researcher population rather than on its level.

### 11.8  2025 End-Semester, Question 3: The asset-pricing equation

> **Question 3 (8 marks).** Let $$v(t)=\displaystyle\int_t^\infty\exp\Big(-\int_t^sr(u)\,du\Big)\pi(s)\,ds$$. (1) Derive the asset-pricing equation using Leibniz’s rule. (2) Interpret each term. (3) Find $$v$$ when $$r$$ and $$\pi$$ are constant. *(This equation underlies Section 5.3.)*

&#8203;$$v(t)=\displaystyle\int_t^\infty\exp\Big(-\int_t^sr(u)\,du\Big)\pi(s)\,ds$$.

**1. Leibniz derivation.** Write $$v(t)=\int_t^\infty h(t,s)ds$$ with $$h(t,s)=e^{-\int_t^sr(u)du}\pi(s)$$. Leibniz’s rule (lower limit depends on $$t$$, upper limit does not): $$\dot v(t)=-h(t,t)+\int_t^\infty\frac{\partial h(t,s)}{\partial t}ds .$$

- &#8203;$$h(t,t)=e^{0}\pi(t)=\pi(t)$$ because $$\int_t^tr=0$$.

- &#8203;$$\dfrac{\partial}{\partial t}\Big(-\displaystyle\int_t^sr(u)du\Big)=+r(t)$$ (differentiating an integral with respect to its lower limit), so $$\dfrac{\partial h}{\partial t}=r(t)\,h(t,s)$$.

- &#8203;$$\displaystyle\int_t^\infty r(t)h(t,s)ds=r(t)v(t)$$.

Therefore $$\dot v(t)=-\pi(t)+r(t)v(t)\qquad\Longleftrightarrow\qquad\boxed{r(t)\,v(t)=\pi(t)+\dot v(t)}.$$ This is the asset-pricing (no-arbitrage) equation. Equivalently $$r(t)=\dfrac{\pi(t)}{v(t)}+\dfrac{\dot v(t)}{v(t)}$$.

**2. Meaning of the terms.** $$r\,v$$: the return the owner could earn by selling the firm and lending the proceeds $$v$$ at the market interest rate (the opportunity cost of holding it). $$\pi$$: the dividend (profit flow) the firm pays per unit of time. $$\dot v$$: the capital gain (or loss) on the firm’s value. In equilibrium, holding the firm must earn the same total return as lending: dividend yield $$\pi/v$$ plus capital-gain rate $$\dot v/v$$ equals the interest rate (no arbitrage).

**3. Constant $$r$$ and $$\pi$$.** In a steady state $$\dot v=0$$, so $$rv=\pi$$ and $$\boxed{v=\frac\pi r}.$$ Check from the definition: $$v=\int_t^\infty e^{-r(s-t)}\pi\,ds=\pi\Big[\frac{-e^{-r(s-t)}}r\Big]_t^\infty=\frac\pi r$$. (The general solution of the differential equation is $$v=\pi/r+Ce^{rt}$$; the transversality/no-bubble condition $$e^{-rt}v\to0$$ sets $$C=0$$.) In the Romer model free entry sets $$v=\eta$$, which gives $$r=\pi/\eta$$.

> **Intuition.** An asset that pays a dividend $$\pi$$ and appreciates at rate $$\dot v/v$$ must offer the same total return as a loan of equal size. Differentiating the definition yields the same relation from the other side: as time advances, the payment about to be made drops out of the sum (the term $$-\pi$$), and all remaining payments are discounted less (the term $$rv$$). In a steady state the capital gain vanishes and the value is the perpetuity $$\pi/r$$. With free entry $$v=\eta$$, which delivers the return $$r=\pi/\eta$$ used throughout these notes.

## Summary
