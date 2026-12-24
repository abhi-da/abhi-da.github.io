#!/usr/bin/env python3
"""Problem set generator for Mathematics for Economists.

Each run draws fresh numbers from a seed, writes a LaTeX file with the
questions and then fully worked solutions, and compiles it to PDF.
All arithmetic uses exact fractions, so every answer in the solutions is exact.

Examples
    python3 scripts/problem_generator.py --seed 1
    python3 scripts/problem_generator.py --seed 7 --types utility eigen --per-type 3
    python3 scripts/problem_generator.py --seed 7 --no-pdf

Types: utility, eigen, optimum, difference, gauss
"""
import argparse
import random
import subprocess
import sys
from fractions import Fraction as F
from pathlib import Path


# ---------- small LaTeX helpers ----------

def fr(x):
    """Exact number as LaTeX: integer or \\frac{p}{q}, sign in front."""
    x = F(x)
    if x.denominator == 1:
        return str(x.numerator)
    s = "-" if x < 0 else ""
    return f"{s}\\frac{{{abs(x.numerator)}}}{{{x.denominator}}}"


def paren(x):
    """Number wrapped in brackets when negative, for use inside products."""
    x = F(x)
    return f"({fr(x)})" if x < 0 else fr(x)


def term(coef, var, first=False):
    """Signed term such as '+ 3x' or '- x' for polynomials."""
    coef = F(coef)
    if coef == 0:
        return ""
    sign = "-" if coef < 0 else "+"
    mag = abs(coef)
    body = var if (mag == 1 and var) else (fr(mag) + var)
    if first:
        return ("-" if coef < 0 else "") + body
    return f" {sign} {body}"


def poly(pairs):
    out = ""
    for i, (c, v) in enumerate(pairs):
        out += term(c, v, first=(out == ""))
    return out or "0"


def mat(rows):
    body = r" \\ ".join(" & ".join(fr(v) for v in r) for r in rows)
    return r"\begin{pmatrix}" + body + r"\end{pmatrix}"


def augmat(rows):
    n = len(rows[0]) - 1
    body = r" \\ ".join(" & ".join(fr(v) for v in r) for r in rows)
    return r"\left(\begin{array}{" + "c" * n + "|c}" + body + r"\end{array}\right)"


# ---------- problem types ----------
# Each builder returns (question_latex, solution_latex).

def utility(rng):
    a, b = rng.randint(1, 3), rng.randint(1, 3)
    p, q = rng.randint(1, 6), rng.randint(1, 6)
    m = rng.choice([12, 20, 24, 30, 36, 40, 48, 60, 72, 90, 120])
    s = a + b
    x = F(a * m, s * p)
    y = F(b * m, s * q)
    lam = F(s, m)
    u = (x ** a) * (y ** b)
    ux = 'x' if a == 1 else f'x^{{{a}}}'
    uy = 'y' if b == 1 else f'y^{{{b}}}'
    uf = ux + uy
    question = (
        rf"A consumer has utility $u(x,y)={uf}$ and income $m={m}$. "
        rf"The price of $x$ is $p={p}$ and the price of $y$ is $q={q}$. "
        r"Using a Lagrangian, find the utility-maximising bundle, the value of the "
        r"multiplier, and the maximum utility. Check that the budget is exhausted."
    )
    solution = rf"""
\textbf{{Setting up.}} The consumer solves $\max {uf}$ subject to ${p}x+{q}y={m}$.
The logarithm is an increasing transformation, so maximising $\ln u={a if a>1 else ''}\ln x+{b if b>1 else ''}\ln y$ gives the same bundle,
and it is easier to differentiate. The Lagrangian is
\[
\mathcal L={a if a>1 else ''}\ln x+{b if b>1 else ''}\ln y+\lambda\,({m}-{p}x-{q}y).
\]
\textbf{{First-order conditions.}} Differentiating with respect to $x$, $y$ and $\lambda$:
\[
\frac{{{a}}}{{x}}={p}\lambda,\qquad \frac{{{b}}}{{y}}={q}\lambda,\qquad {p}x+{q}y={m}.
\]
\textbf{{Eliminating $\lambda$.}} Divide the first condition by the second:
$\dfrac{{{a}y}}{{{b}x}}=\dfrac{{{p}}}{{{q}}}$, so $y=\dfrac{{{b}\cdot{p}}}{{{a}\cdot{q}}}\,x$.
(The marginal rate of substitution equals the price ratio.)

\textbf{{Using the budget.}} Put this $y$ into ${p}x+{q}y={m}$:
\[
{p}x+{q}\cdot\frac{{{b}\cdot{p}}}{{{a}\cdot{q}}}x={p}x\Big(1+\frac{{{b}}}{{{a}}}\Big)={m}
\;\Longrightarrow\; x^*=\frac{{{a}\cdot{m}}}{{{s}\cdot{p}}}={fr(x)}.
\]
Then $y^*=\dfrac{{{b}\cdot{m}}}{{{s}\cdot{q}}}={fr(y)}$.
(In general, a Cobb--Douglas consumer spends the share $a/(a+b)$ of income on $x$ and $b/(a+b)$ on $y$.)

\textbf{{Multiplier.}} From $a/x=p\lambda$: $\lambda^*=\dfrac{{{a}}}{{{p}\,x^*}}=\dfrac{{{a}}}{{{p}\cdot{paren(x)}}}={fr(lam)}$.
It is the extra utility (in log terms) from one more unit of income, which is $(a+b)/m={s}/{m}$.

\textbf{{Check.}} ${p}\cdot{paren(x)}+{q}\cdot{paren(y)}={fr(p * x + q * y)}={m}$, so the budget is exhausted.

\textbf{{Maximum utility.}} $u^*=({fr(x)})^{{{a}}}({fr(y)})^{{{b}}}={fr(u)}\approx {float(u):.4f}$.
"""
    return question, solution


def eigen(rng):
    while True:
        a = rng.randint(-2, 3)
        l1, l2 = rng.sample(range(-4, 5), 2)
        # A = P D P^{-1}, P = [[1,1],[a,a+1]], P^{-1} = [[a+1,-1],[-a,1]]
        A = [[l1 * (a + 1) - l2 * a, -l1 + l2],
             [a * l1 * (a + 1) - (a + 1) * l2 * a, -a * l1 + (a + 1) * l2]]
        if A[0][1] != 0 and l1 != 0 and l2 != 0:
            break
    tr = A[0][0] + A[1][1]
    det = A[0][0] * A[1][1] - A[0][1] * A[1][0]
    lo, hi = sorted([l1, l2])

    def vec(l):
        return (A[0][1], l - A[0][0])

    big = max(abs(l1), abs(l2))
    if big < 1:
        behaviour = "converges to the origin"
    elif lo < -1 and abs(hi) < 1 or hi > 1 and abs(lo) < 1:
        behaviour = "is a saddle: it diverges except along the stable eigenvector"
    elif abs(lo) < 1 and abs(hi) < 1:
        behaviour = "converges to the origin"
    elif abs(lo) > 1 and abs(hi) > 1:
        behaviour = "is unstable: it diverges from the origin"
    else:
        behaviour = "has an eigenvalue of modulus exactly one, so the long-run behaviour needs a closer look"
    question = (
        rf"Let $A={mat(A)}$. (a) Find the eigenvalues of $A$. (b) Find an eigenvector for each. "
        r"(c) Write $A=PDP^{-1}$. (d) Say whether the system $x_{t+1}=Ax_t$ is stable, "
        r"and why."
    )
    vs = [vec(l1), vec(l2)]
    P = [[vs[0][0], vs[1][0]], [vs[0][1], vs[1][1]]]
    dP = P[0][0] * P[1][1] - P[0][1] * P[1][0]
    Pinv = [[F(P[1][1], dP), F(-P[0][1], dP)], [F(-P[1][0], dP), F(P[0][0], dP)]]
    solution = rf"""
\textbf{{(a) Eigenvalues.}} The eigenvalues solve $\det(A-\lambda I)=0$. For a $2\times2$ matrix this is
$\lambda^2-(\operatorname{{tr}}A)\lambda+\det A=0$.
Here $\operatorname{{tr}}A={A[0][0]}+({A[1][1]})={tr}$ and
$\det A={A[0][0]}\cdot({A[1][1]})-({A[0][1]})({A[1][0]})={det}$. So
\[
\lambda^2{term(-tr, '\\lambda')}{term(det, '')}=0
\;\Longrightarrow\;(\lambda-({l1}))(\lambda-({l2}))=0,
\]
and $\lambda_1={l1}$, $\lambda_2={l2}$. (Check: they add to the trace ${tr}$ and multiply to the determinant ${det}$.)

\textbf{{(b) Eigenvectors.}} For each $\lambda$ solve $(A-\lambda I)v=0$. The first row gives
$({A[0][0]}-\lambda)v_1+({A[0][1]})v_2=0$, so $v=({A[0][1]},\ \lambda-({A[0][0]}))$ works
(the second row is a multiple of the first when $\lambda$ is an eigenvalue).
\[
\lambda_1={l1}:\ v^{{(1)}}=({vs[0][0]},\ {vs[0][1]}),\qquad
\lambda_2={l2}:\ v^{{(2)}}=({vs[1][0]},\ {vs[1][1]}).
\]
Check for $\lambda_1$: $Av^{{(1)}}={mat([[A[0][0]*vs[0][0]+A[0][1]*vs[0][1]],[A[1][0]*vs[0][0]+A[1][1]*vs[0][1]]])}$
and $\lambda_1v^{{(1)}}={mat([[l1*vs[0][0]],[l1*vs[0][1]]])}$.

\textbf{{(c) Diagonalisation.}} Put the eigenvectors in the columns of $P$ and the eigenvalues on the diagonal of $D$:
\[
P={mat(P)},\quad D={mat([[l1,0],[0,l2]])},\quad P^{{-1}}={mat(Pinv)}.
\]
The inverse of a $2\times 2$ matrix is $\frac{{1}}{{\det}}\begin{{pmatrix}}d&-b\\-c&a\end{{pmatrix}}$, with $\det P={dP}$.
Then $A=PDP^{{-1}}$ and $A^t=PD^tP^{{-1}}$.

\textbf{{(d) Stability.}} Since $x_t=PD^tP^{{-1}}x_0$, the long-run behaviour is set by the sizes $|\lambda_i|$:
the system is stable only if both have modulus below one. Here $|\lambda_1|={abs(l1)}$ and $|\lambda_2|={abs(l2)}$,
so the system {behaviour}.
"""
    return question, solution


def optimum(rng):
    while True:
        a, c = rng.randint(1, 4), rng.randint(1, 4)
        b = rng.randint(-4, 4)
        det = 4 * a * c - b * b
        if det != 0:
            break
    x0, y0 = rng.randint(-3, 4), rng.randint(-3, 4)
    d = 2 * a * x0 - b * y0
    e = 2 * c * y0 - b * x0
    f = [(-a, "x^2"), (b, "xy"), (-c, "y^2"), (d, "x"), (e, "y")]
    # solve -2a x + b y = -d ; b x - 2c y = -e by Cramer's rule
    D = F((-2 * a) * (-2 * c) - b * b)
    xs = F((-d) * (-2 * c) - b * (-e)) / D
    ys = F((-2 * a) * (-e) - b * (-d)) / D
    assert xs == x0 and ys == y0
    d1 = -2 * a
    d2 = 4 * a * c - b * b
    if d1 < 0 and d2 > 0:
        verdict = (r"Both leading principal minors alternate in sign correctly ($D_1<0$, $D_2>0$), so the Hessian is "
                   r"negative definite, $f$ is strictly concave, and the critical point is the unique global maximum.")
    elif d2 < 0:
        verdict = (r"$D_2<0$, so the Hessian is indefinite. The critical point is a saddle point: "
                   r"it is neither a maximum nor a minimum.")
    else:
        verdict = (r"$D_2>0$ but $D_1>0$, so the Hessian is positive definite there; "
                   r"the critical point is a strict minimum.")
    question = (
        rf"Let $f(x,y)={poly(f)}$. Find the critical point, write down the Hessian, "
        r"and use leading principal minors to classify the critical point."
    )
    solution = rf"""
\textbf{{First-order conditions.}} Set both partial derivatives to zero:
\[
f_x={poly([(-2*a,'x'),(b,'y'),(d,'')])}=0,\qquad f_y={poly([(b,'x'),(-2*c,'y'),(e,'')])}=0 .
\]
This is a linear system: $\begin{{pmatrix}}{-2*a}&{b}\\{b}&{-2*c}\end{{pmatrix}}\begin{{pmatrix}}x\\y\end{{pmatrix}}=\begin{{pmatrix}}{-d}\\{-e}\end{{pmatrix}}$.
Its determinant is $({-2*a})({-2*c})-({b})^2={int(D)}$, which is not zero, so there is exactly one solution.
By Cramer's rule,
\[
x^*=\frac{{({-d})({-2*c})-({b})({-e})}}{{{int(D)}}}={fr(xs)},\qquad
y^*=\frac{{({-2*a})({-e})-({-d})({b})}}{{{int(D)}}}={fr(ys)}.
\]
\textbf{{Hessian.}} The second derivatives are $f_{{xx}}={-2*a}$, $f_{{yy}}={-2*c}$, $f_{{xy}}={b}$. So
\[
H={mat([[-2*a,b],[b,-2*c]])},\qquad D_1=f_{{xx}}={d1},\qquad D_2=\det H={d2}.
\]
\textbf{{Classification.}} For a $2\times2$ symmetric matrix, negative definite needs $D_1<0$ and $D_2>0$;
positive definite needs $D_1>0$ and $D_2>0$; $D_2<0$ means indefinite. {verdict}
Because $f$ is quadratic, $H$ is the same at every point, so this conclusion does not depend on where we evaluate it.
"""
    return question, solution


def difference(rng):
    num = rng.choice([-4, -3, -2, -1, 1, 2, 3, 4])
    den = rng.choice([2, 3, 4, 5])
    if abs(num) >= den + 3:
        num = rng.choice([1, 2, -1, -2])
    a = F(num, den)
    if a == 1:
        a = F(1, 2)
    b = rng.randint(1, 9)
    x0 = rng.randint(0, 12)
    xs = F(b) / (1 - a)
    x3 = a ** 3 * (x0 - xs) + xs
    xs_val = fr(xs)
    if abs(a) < 1:
        stab = (rf"Since $|a|={fr(abs(a))}<1$, the term $a^t$ goes to zero and $x_t\to x^*={xs_val}$ from any starting value; "
                r"the fixed point is stable.")
    elif abs(a) > 1:
        stab = (rf"Since $|a|={fr(abs(a))}>1$, the term $a^t$ grows, so $x_t$ moves away from $x^*$ "
                r"unless $x_0=x^*$; the fixed point is unstable.")
    else:
        stab = r"Here $|a|=1$ so $a^t$ does not shrink; $x_t$ does not settle."
    osc = "It alternates in sign, so $x_t$ jumps from one side of $x^*$ to the other each period." if a < 0 else \
        "It is positive, so $x_t$ stays on the same side of $x^*$ and moves in one direction."
    question = (
        rf"A variable follows $x_{{t+1}}={fr(a)}\,x_t+{b}$ with $x_0={x0}$. "
        r"(a) Find the steady state. (b) Find the closed-form solution $x_t$. "
        r"(c) Decide whether the steady state is stable. (d) Compute $x_3$."
    )
    solution = rf"""
\textbf{{(a) Steady state.}} A steady state satisfies $x^*=ax^*+b$ with $a={fr(a)}$, $b={b}$. So
$x^*(1-a)=b$ and
\[
x^*=\frac{{b}}{{1-a}}=\frac{{{b}}}{{1-{paren(a)}}}={xs_val}.
\]
\textbf{{(b) Closed form.}} Subtract the steady-state equation from the law of motion:
$x_{{t+1}}-x^*=a\,(x_t-x^*)$. The gap shrinks (or grows) by the factor $a$ each period, so
$x_t-x^*=a^t(x_0-x^*)$ and
\[
x_t={xs_val}+({fr(a)})^t\,({x0}-{paren(xs)}).
\]
\textbf{{(c) Stability.}} {stab} {osc}

\textbf{{(d) The value $x_3$.}} Put $t=3$ in the closed form:
$x_3={xs_val}+({fr(a)})^3({fr(x0 - xs)})={fr(x3)}$.
As a check, iterate directly: $x_1={fr(a*x0+b)}$, $x_2={fr(a*(a*x0+b)+b)}$, $x_3={fr(a*(a*(a*x0+b)+b)+b)}$.
"""
    return question, solution


def gauss(rng):
    while True:
        sol = [rng.randint(-3, 4) for _ in range(3)]
        A = [[rng.randint(-3, 4) for _ in range(3)] for _ in range(3)]
        det = (A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1])
               - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0])
               + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]))
        if det != 0 and A[0][0] != 0:
            break
    rhs = [sum(A[i][j] * sol[j] for j in range(3)) for i in range(3)]
    names = ["x", "y", "z"]
    eqs = [poly([(A[i][j], names[j]) for j in range(3)]) + f" = {rhs[i]}" for i in range(3)]
    M = [[F(v) for v in A[i]] + [F(rhs[i])] for i in range(3)]
    steps = [("Start with the augmented matrix.", [r[:] for r in M])]
    n = 3
    for c in range(n):
        piv = next((r for r in range(c, n) if M[r][c] != 0), None)
        if piv != c:
            M[c], M[piv] = M[piv], M[c]
            steps.append((f"Row {c+1} has a zero pivot, so swap it with row {piv+1}.", [r[:] for r in M]))
        for r in range(c + 1, n):
            if M[r][c] != 0:
                k = M[r][c] / M[c][c]
                M[r] = [M[r][j] - k * M[c][j] for j in range(n + 1)]
                steps.append((rf"$R_{r+1}\to R_{r+1}-({fr(k)})R_{c+1}$, which clears the entry below the pivot in column {c+1}.",
                              [rr[:] for rr in M]))
    z = M[2][3] / M[2][2]
    y = (M[1][3] - M[1][2] * z) / M[1][1]
    x = (M[0][3] - M[0][1] * y - M[0][2] * z) / M[0][0]
    assert [x, y, z] == [F(s) for s in sol]
    question = (
        r"Solve the system by Gaussian elimination, showing each row operation: "
        r"\[\begin{aligned}" + r" \\ ".join(e.replace("=", "&=", 1) for e in eqs) + r"\end{aligned}\]"
        rf" Then state $\det A$ and explain what it says about the number of solutions."
    )
    body = "\n".join(rf"\item {txt}\[{augmat(m)}\]" for txt, m in steps)
    solution = rf"""
\textbf{{Elimination.}} Work on the augmented matrix $(A\mid b)$. Each step below adds a multiple of a pivot row to a row beneath it, which does not change the solution set.
\begin{{enumerate}}
{body}
\end{{enumerate}}
\textbf{{Back-substitution.}} The last row gives ${fr(M[2][2])}z={fr(M[2][3])}$, so $z={fr(z)}$.
The second row gives ${fr(M[1][1])}y+{paren(M[1][2])}z={fr(M[1][3])}$, so $y={fr(y)}$.
The first row gives ${fr(M[0][0])}x+{paren(M[0][1])}y+{paren(M[0][2])}z={fr(M[0][3])}$, so $x={fr(x)}$.

\textbf{{Check.}} Substituting $(x,y,z)=({fr(x)},{fr(y)},{fr(z)})$ into the original equations gives the right-hand sides ${rhs[0]}$, ${rhs[1]}$, ${rhs[2]}$.

\textbf{{Determinant.}} Row swaps flip the sign and the other operations leave $\det$ unchanged, so $\det A$ is $\pm$ the product of the pivots.
Direct expansion gives $\det A={det}\neq0$. A nonzero determinant means $A$ is invertible, so the system has exactly one solution for any right-hand side.
"""
    return question, solution


BUILDERS = {
    "utility": ("Constrained utility maximisation (Lagrangian)", utility),
    "eigen": ("Eigenvalues and diagonalisation", eigen),
    "optimum": ("Unconstrained optimisation and the Hessian", optimum),
    "difference": ("Linear difference equation and steady state", difference),
    "gauss": ("Linear systems by Gaussian elimination", gauss),
}

PREAMBLE = r"""\documentclass[11pt,a4paper]{article}
\usepackage[margin=2.4cm]{geometry}
\usepackage{amsmath,amssymb}
\usepackage[T1]{fontenc}
\usepackage{lmodern}
\usepackage{enumitem}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0.6em}
\begin{document}
"""


def build(seed, types, per_type):
    rng = random.Random(seed)
    qs, sols = [], []
    n = 0
    for t in types:
        title, fn = BUILDERS[t]
        for _ in range(per_type):
            n += 1
            q, s = fn(rng)
            qs.append((n, title, q))
            sols.append((n, title, s))
    out = PREAMBLE
    out += rf"\begin{{center}}{{\Large\textbf{{Mathematics for Economists: problem set}}}}\\[0.3em] Seed {seed}\end{{center}}" + "\n\n"
    out += r"\section*{Questions}" + "\n"
    for n, title, q in qs:
        out += rf"\textbf{{Question {n}.}} \emph{{{title}.}} {q}" + "\n\n"
    out += r"\newpage\section*{Worked solutions}" + "\n"
    for n, title, s in sols:
        out += rf"\subsection*{{Solution {n}}}" + "\n" + s + "\n"
    out += r"\end{document}" + "\n"
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--seed", type=int, default=1)
    ap.add_argument("--types", nargs="+", default=list(BUILDERS), choices=list(BUILDERS))
    ap.add_argument("--per-type", type=int, default=2)
    ap.add_argument("--out", default="problem_sets")
    ap.add_argument("--no-pdf", action="store_true")
    a = ap.parse_args()
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    tex = out / f"problem_set_seed{a.seed}.tex"
    tex.write_text(build(a.seed, a.types, a.per_type), encoding="utf-8")
    print("wrote", tex)
    if not a.no_pdf:
        r = subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", tex.name],
                           cwd=out, capture_output=True, text=True)
        if r.returncode != 0:
            print(r.stdout[-2000:])
            sys.exit("pdflatex failed")
        for ext in (".aux", ".log"):
            (out / (tex.stem + ext)).unlink(missing_ok=True)
        print("wrote", out / (tex.stem + ".pdf"))


if __name__ == "__main__":
    main()
