---
layout: single
title: "Interactive Models"
permalink: /models/
author_profile: true
classes: wide
excerpt: "Move the sliders and watch the Solow and overlapping-generations models respond."
---

These explorers go with my [Macroeconomics I notes]({{ '/notes/' | relative_url }}). Move a slider and the diagram, the numbers and the efficiency verdict update at once. Everything runs in your browser.

## Solow: where does capital settle?

<div class="mdl" id="solow">
  <div class="mdl-grid">
    <canvas id="sw-cv"></canvas>
    <div>
      <label>Saving rate <i>s</i> = <span id="sw-s-v"></span><input type="range" id="sw-s" min="0.02" max="0.8" step="0.01" value="0.2"></label>
      <label>Capital share <i>α</i> = <span id="sw-a-v"></span><input type="range" id="sw-a" min="0.1" max="0.6" step="0.01" value="0.33"></label>
      <label>Population growth <i>n</i> = <span id="sw-n-v"></span><input type="range" id="sw-n" min="0" max="0.05" step="0.001" value="0.01"></label>
      <label>Technology growth <i>g</i> = <span id="sw-g-v"></span><input type="range" id="sw-g" min="0" max="0.05" step="0.001" value="0.02"></label>
      <label>Depreciation <i>δ</i> = <span id="sw-d-v"></span><input type="range" id="sw-d" min="0.01" max="0.15" step="0.005" value="0.05"></label>
      <div class="out" id="sw-out"></div>
    </div>
  </div>
  <p><small>Blue: saving per effective worker, <i>s k<sup>α</sup></i>. Orange: break-even investment, <i>(n+g+δ)k</i>. Capital settles where they cross. The golden rule is where the slope of the blue curve equals the slope of the orange line. Try pushing <i>s</i> above <i>α</i>.</small></p>
</div>

## Overlapping generations: when is there too much capital?

<div class="mdl" id="olg">
  <div class="mdl-grid">
    <canvas id="og-cv"></canvas>
    <div>
      <label>Capital share <i>α</i> = <span id="og-a-v"></span><input type="range" id="og-a" min="0.05" max="0.6" step="0.01" value="0.2"></label>
      <label>Discount factor <i>β</i> = <span id="og-b-v"></span><input type="range" id="og-b" min="0.1" max="1" step="0.01" value="0.5"></label>
      <label>Population growth <i>n</i> = <span id="og-n-v"></span><input type="range" id="og-n" min="0" max="0.5" step="0.01" value="0"></label>
      <label>Starting capital <i>k</i><sub>0</sub> = <span id="og-k-v"></span><input type="range" id="og-k" min="0.01" max="0.6" step="0.01" value="0.5"></label>
      <div class="out" id="og-out"></div>
    </div>
  </div>
  <p><small>Log utility, Cobb-Douglas production, full depreciation. The blue curve is the law of motion <i>k<sub>t+1</sub></i> against <i>k<sub>t</sub></i>, the grey line is the 45° line, and the black staircase is the path of capital from <i>k</i><sub>0</sub>. The orange tick is the golden-rule capital stock. Following Das's lecture notes, the steady state is inefficient when <i>β/(1+β) &gt; α/(1−α)</i>.</small></p>
</div>

## Ramsey-Cass-Koopmans: the saddle path

<div class="mdl" id="rck">
  <div class="mdl-grid">
    <canvas id="rk-cv"></canvas>
    <div>
      <label>Risk aversion <i>θ</i> = <span id="rk-t-v"></span><input type="range" id="rk-t" min="0.5" max="5" step="0.1" value="2"></label>
      <label>Discount rate <i>ρ</i> = <span id="rk-r-v"></span><input type="range" id="rk-r" min="0.01" max="0.12" step="0.005" value="0.04"></label>
      <label>Capital share <i>α</i> = <span id="rk-a-v"></span><input type="range" id="rk-a" min="0.2" max="0.5" step="0.01" value="0.33"></label>
      <label>Depreciation <i>δ</i> = <span id="rk-d-v"></span><input type="range" id="rk-d" min="0.02" max="0.1" step="0.005" value="0.05"></label>
      <label>Population growth <i>n</i> = <span id="rk-n-v"></span><input type="range" id="rk-n" min="0" max="0.03" step="0.001" value="0.01"></label>
      <label>Technology growth <i>g</i> = <span id="rk-g-v"></span><input type="range" id="rk-g" min="0" max="0.04" step="0.001" value="0.02"></label>
      <div class="out" id="rk-out"></div>
    </div>
  </div>
  <p><small>Orange: <i>k̇ = 0</i>. Blue vertical line: <i>ċ = 0</i>. Black: the saddle path, the only path that reaches the steady state without breaking the transversality condition. Raise <i>ρ</i> and the blue line moves left: more impatience means less capital in the long run. Households choose a saving rate here, so there is no <i>s</i> slider.</small></p>
</div>

## Public goods: Nash against the efficient outcome

<div class="mdl" id="pg">
  <div class="mdl-grid">
    <canvas id="pg-cv"></canvas>
    <div>
      <label>Number of players <i>n</i> = <span id="pg-n-v"></span><input type="range" id="pg-n" min="2" max="50" step="1" value="5"></label>
      <label>Value of the public good <i>γ</i> = <span id="pg-g-v"></span><input type="range" id="pg-g" min="0.1" max="3" step="0.05" value="1"></label>
      <div class="out" id="pg-out"></div>
    </div>
  </div>
  <p><small>Each player has income 1, gives <i>x</i> to a public good and consumes the rest. Utility is <i>ln(1−x) + γ ln(G)</i>, where <i>G</i> is total giving. The curve is one player's utility if every player gives the same <i>x</i>. The Nash outcome is where nobody wants to change their own gift. The efficient outcome is the peak of the curve. Free riding means the Nash point always sits to the left of the peak, and it gets worse as <i>n</i> grows.</small></p>
</div>

<p class="muted">The explorers on this page were developed with the assistance of Claude.ai.</p>

<script>
(function () {
  var BLUE = "#0072B2", ORG = "#D55E00", GREY = "#888", INK = "#222";
  function setup(cv) {
    var r = window.devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
    cv.width = w * r; cv.height = h * r;
    var c = cv.getContext("2d"); c.setTransform(r, 0, 0, r, 0, 0);
    c.clearRect(0, 0, w, h); c.font = "12px sans-serif";
    return { c: c, w: w, h: h };
  }
  function frame(S, xmax, ymax, xl, yl) {
    var c = S.c, L = 44, B = 34, T = 10, R = 12;
    var X = function (x) { return L + (x / xmax) * (S.w - L - R); };
    var Y = function (y) { return S.h - B - (y / ymax) * (S.h - B - T); };
    c.strokeStyle = INK; c.lineWidth = 1; c.beginPath();
    c.moveTo(L, T); c.lineTo(L, S.h - B); c.lineTo(S.w - R, S.h - B); c.stroke();
    c.fillStyle = INK; c.textAlign = "center"; c.fillText(xl, (L + S.w - R) / 2, S.h - 8);
    c.save(); c.translate(12, (T + S.h - B) / 2); c.rotate(-Math.PI / 2); c.fillText(yl, 0, 0); c.restore();
    return { X: X, Y: Y };
  }
  function line(S, f, x0, x1, col, lw, P) {
    var c = S.c; c.strokeStyle = col; c.lineWidth = lw; c.beginPath();
    for (var i = 0; i <= 200; i++) {
      var x = x0 + (x1 - x0) * i / 200, y = f(x);
      if (i === 0) c.moveTo(P.X(x), P.Y(y)); else c.lineTo(P.X(x), P.Y(y));
    }
    c.stroke();
  }
  function dot(S, x, y, col, P) { S.c.fillStyle = col; S.c.beginPath(); S.c.arc(P.X(x), P.Y(y), 4, 0, 7); S.c.fill(); }
  function tick(S, x, label, col, P) {
    var c = S.c; c.strokeStyle = col; c.setLineDash([4, 3]); c.beginPath();
    c.moveTo(P.X(x), P.Y(0)); c.lineTo(P.X(x), 10); c.stroke(); c.setLineDash([]);
    c.fillStyle = col; c.textAlign = "center"; c.fillText(label, P.X(x), S.h - 22);
  }
  function val(id) { return parseFloat(document.getElementById(id).value); }
  function show(id, v, d) { document.getElementById(id + "-v").textContent = v.toFixed(d); }

  /* ---------- Solow ---------- */
  function solow() {
    var s = val("sw-s"), a = val("sw-a"), n = val("sw-n"), g = val("sw-g"), d = val("sw-d"), m = n + g + d;
    show("sw-s", s, 2); show("sw-a", a, 2); show("sw-n", n, 3); show("sw-g", g, 3); show("sw-d", d, 3);
    var ks = Math.pow(s / m, 1 / (1 - a)), kg = Math.pow(a / m, 1 / (1 - a));
    var xmax = 1.25 * Math.max(ks, kg), f = function (k) { return Math.pow(k, a); };
    var ymax = 1.1 * Math.max(s * f(xmax), m * xmax) ;
    var S = setup(document.getElementById("sw-cv")), P = frame(S, xmax, ymax, "capital per effective worker, k", "per effective worker");
    line(S, function (k) { return m * k; }, 0, xmax, ORG, 2, P);
    line(S, function (k) { return s * f(k); }, 0, xmax, BLUE, 2.5, P);
    tick(S, kg, "k_gr", GREY, P); tick(S, ks, "k*", INK, P);
    dot(S, ks, s * f(ks), INK, P);
    var cs = (1 - s) * f(ks), cg = f(kg) - m * kg, inef = s > a;
    document.getElementById("sw-out").innerHTML =
      "Steady state k* = <b>" + ks.toFixed(2) + "</b><br>Golden rule k<sub>gr</sub> = <b>" + kg.toFixed(2) + "</b><br>" +
      "Consumption c* = <b>" + cs.toFixed(3) + "</b> (maximum possible " + cg.toFixed(3) + ")<br>" +
      "Convergence speed (1&minus;α)(n+g+δ) = <b>" + ((1 - a) * m * 100).toFixed(1) + "%</b> a year<br>" +
      (inef ? "<span class='bad'>s &gt; α: dynamically inefficient. Saving less would raise consumption forever.</span>"
            : "<span class='ok'>s ≤ α: dynamically efficient.</span>");
  }

  /* ---------- OLG ---------- */
  function olg() {
    var a = val("og-a"), b = val("og-b"), n = val("og-n"), k0 = val("og-k");
    show("og-a", a, 2); show("og-b", b, 2); show("og-n", n, 2); show("og-k", k0, 2);
    var A = (1 / (1 + n)) * (b / (1 + b)) * (1 - a);
    var ks = Math.pow(A, 1 / (1 - a)), kg = Math.pow(a / (1 + n), 1 / (1 - a));
    var xmax = 0.6, S = setup(document.getElementById("og-cv")), P = frame(S, xmax, xmax, "k(t)", "k(t+1)");
    var h = function (k) { return A * Math.pow(k, a); };
    line(S, function (k) { return k; }, 0, xmax, GREY, 1.2, P);
    line(S, h, 0, xmax, BLUE, 2.5, P);
    var c = S.c, x = k0; c.strokeStyle = INK; c.lineWidth = 1; c.beginPath(); c.moveTo(P.X(x), P.Y(0));
    for (var i = 0; i < 30; i++) { var y = h(x); c.lineTo(P.X(x), P.Y(y)); c.lineTo(P.X(y), P.Y(y)); x = y; }
    c.stroke();
    if (kg < xmax) tick(S, kg, "k_g", ORG, P);
    if (ks < xmax) { tick(S, ks, "k*", INK, P); dot(S, ks, ks, INK, P); }
    var inef = b / (1 + b) > a / (1 - a);
    var cons = function (k) { return (1 + n) / (2 + n) * (Math.pow(k, a) - n * k - k); };
    document.getElementById("og-out").innerHTML =
      "Steady state k* = <b>" + ks.toFixed(3) + "</b><br>Golden rule k<sub>g</sub> = <b>" + kg.toFixed(3) + "</b><br>" +
      "Consumption per head at k*: <b>" + cons(ks).toFixed(4) + "</b><br>at k<sub>g</sub>: <b>" + cons(kg).toFixed(4) + "</b><br>" +
      "Saving rate out of wages β/(1+β) = <b>" + (b / (1 + b)).toFixed(3) + "</b><br>Capital/labour share α/(1−α) = <b>" + (a / (1 - a)).toFixed(3) + "</b><br>" +
      (inef ? "<span class='bad'>Too much capital: k* &gt; k<sub>g</sub>. Households acting on their own do not fix it.</span>"
            : "<span class='ok'>Dynamically efficient: k* ≤ k<sub>g</sub>.</span>");
  }


  /* ---------- RCK ---------- */
  function rck() {
    var th = val("rk-t"), rho = val("rk-r"), al = val("rk-a"), dl = val("rk-d"), n = val("rk-n"), g = val("rk-g"), m = n + g + dl;
    show("rk-t", th, 1); show("rk-r", rho, 3); show("rk-a", al, 2); show("rk-d", dl, 3); show("rk-n", n, 3); show("rk-g", g, 3);
    var f = function (k) { return Math.pow(k, al); }, fp = function (k) { return al * Math.pow(k, al - 1); };
    var fpp = function (k) { return al * (al - 1) * Math.pow(k, al - 2); };
    var ks = Math.pow(al / (rho + th * g + dl), 1 / (1 - al)), kg = Math.pow(al / m, 1 / (1 - al));
    var cs = f(ks) - m * ks, B = rho - n - (1 - th) * g;
    var xmax = 1.6 * Math.max(ks, 1), ymax = 1.25 * (f(kg) - m * kg);
    var S = setup(document.getElementById("rk-cv")), P = frame(S, xmax, ymax, "capital per effective worker, k", "consumption per effective worker, c");
    line(S, function (k) { return Math.max(0, f(k) - m * k); }, 0.001, xmax, ORG, 2, P);
    var c = S.c; c.strokeStyle = BLUE; c.lineWidth = 2; c.beginPath(); c.moveTo(P.X(ks), P.Y(0)); c.lineTo(P.X(ks), P.Y(ymax)); c.stroke();
    var msg;
    if (B > 0) {
      var det = cs * fpp(ks) / th, mu = (B - Math.sqrt(B * B - 4 * det)) / 2, slope = B - mu;
      var F = function (k, cc) { return [f(k) - cc - m * k, cc * (fp(k) - dl - rho - th * g) / th]; };
      [1, -1].forEach(function (sg) {
        var k = ks + sg * 0.002, cc = cs + sg * 0.002 * slope, pts = [[k, cc]];
        for (var i = 0; i < 40000; i++) {
          var a1 = F(k, cc), a2 = F(k + -0.025 / 2 * a1[0], cc + -0.025 / 2 * a1[1]), a3 = F(k - 0.025 / 2 * a2[0], cc - 0.025 / 2 * a2[1]), a4 = F(k - 0.025 * a3[0], cc - 0.025 * a3[1]);
          k -= 0.025 / 6 * (a1[0] + 2 * a2[0] + 2 * a3[0] + a4[0]); cc -= 0.025 / 6 * (a1[1] + 2 * a2[1] + 2 * a3[1] + a4[1]);
          if (k > xmax || k < 0.02 || cc > ymax * 1.05 || cc < 0.005 || !isFinite(k + cc)) break;
          pts.push([k, cc]);
        }
        c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath();
        pts.forEach(function (q, i) { if (i === 0) c.moveTo(P.X(q[0]), P.Y(q[1])); else c.lineTo(P.X(q[0]), P.Y(q[1])); }); c.stroke();
      });
      dot(S, ks, cs, INK, P); tick(S, ks, "k*", INK, P);
      msg = "Steady state k* = <b>" + ks.toFixed(3) + "</b>, c* = <b>" + cs.toFixed(3) + "</b><br>Golden rule k<sub>gr</sub> = <b>" + kg.toFixed(3) + "</b><br>" +
        "Stable root = <b>" + mu.toFixed(4) + "</b> (speed of adjustment)<br>Return r* = ρ+θg = <b>" + (rho + th * g).toFixed(3) + "</b> against n+g = <b>" + (n + g).toFixed(3) + "</b><br>" +
        "B = ρ − n − (1−θ)g = <b>" + B.toFixed(4) + "</b><br><span class='ok'>B &gt; 0: dynamically efficient. The market outcome is Pareto optimal.</span>";
    } else {
      dot(S, ks, cs, INK, P);
      msg = "B = ρ − n − (1−θ)g = <b>" + B.toFixed(4) + "</b><br><span class='bad'>B ≤ 0: lifetime utility is unbounded or the transversality condition fails, so there is no well-defined equilibrium. Raise ρ or θ.</span>";
    }
    document.getElementById("rk-out").innerHTML = msg;
  }

  /* ---------- Public goods ---------- */
  function pg() {
    var n = Math.round(val("pg-n")), ga = val("pg-g"); show("pg-n", n, 0); show("pg-g", ga, 2);
    var xn = ga / (n + ga), xe = ga / (1 + ga);
    var u = function (x) { return Math.log(1 - x) + ga * Math.log(n * x); };
    var ue = u(xe), un = u(xn), ymin = ue - 1.2, ymax = ue + 0.2;
    var S = setup(document.getElementById("pg-cv")), c = S.c;
    var L = 44, B2 = 34, T = 10, R = 12;
    var X = function (x) { return L + x * (S.w - L - R); }, Y = function (y) { return S.h - B2 - ((y - ymin) / (ymax - ymin)) * (S.h - B2 - T); };
    c.strokeStyle = INK; c.lineWidth = 1; c.beginPath(); c.moveTo(L, T); c.lineTo(L, S.h - B2); c.lineTo(S.w - R, S.h - B2); c.stroke();
    c.fillStyle = INK; c.textAlign = "center"; c.fillText("gift per player, x (everyone gives the same)", (L + S.w - R) / 2, S.h - 8);
    c.save(); c.translate(12, (T + S.h - B2) / 2); c.rotate(-Math.PI / 2); c.fillText("utility of each player", 0, 0); c.restore();
    c.strokeStyle = BLUE; c.lineWidth = 2.5; c.beginPath(); var started = false;
    for (var i = 1; i < 400; i++) {
      var x = i / 400, y = u(x);
      if (y < ymin) { started = false; continue; }
      if (!started) { c.moveTo(X(x), Y(y)); started = true; } else c.lineTo(X(x), Y(y));
    }
    c.stroke();
    [[xn, un, ORG, "Nash"], [xe, ue, INK, "efficient"]].forEach(function (q) {
      c.strokeStyle = q[2]; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(X(q[0]), S.h - B2); c.lineTo(X(q[0]), Y(q[1])); c.stroke(); c.setLineDash([]);
      c.fillStyle = q[2]; c.beginPath(); c.arc(X(q[0]), Y(q[1]), 5, 0, 7); c.fill();
      c.textAlign = "center"; c.fillText(q[3], X(q[0]), S.h - B2 + 14);
    });
    document.getElementById("pg-out").innerHTML =
      "Nash gift x<sub>N</sub> = γ/(n+γ) = <b>" + xn.toFixed(3) + "</b><br>Efficient gift x<sub>E</sub> = γ/(1+γ) = <b>" + xe.toFixed(3) + "</b><br>" +
      "Total public good: Nash <b>" + (n * xn).toFixed(3) + "</b>, efficient <b>" + (n * xe).toFixed(3) + "</b><br>" +
      "Nash provides <b>" + (100 * (1 + ga) / (n + ga)).toFixed(0) + "%</b> of the efficient amount<br>" +
      "Utility: Nash <b>" + un.toFixed(3) + "</b>, efficient <b>" + ue.toFixed(3) + "</b><br>" +
      "<span class='bad'>Everyone is better off at the efficient point, yet nobody will move there alone.</span>";
  }

  var sw = ["sw-s", "sw-a", "sw-n", "sw-g", "sw-d"], og = ["og-a", "og-b", "og-n", "og-k"];
  sw.forEach(function (i) { document.getElementById(i).addEventListener("input", solow); });
  og.forEach(function (i) { document.getElementById(i).addEventListener("input", olg); });
  var rk = ["rk-t", "rk-r", "rk-a", "rk-d", "rk-n", "rk-g"], pgs = ["pg-n", "pg-g"];
  rk.forEach(function (i) { document.getElementById(i).addEventListener("input", rck); });
  pgs.forEach(function (i) { document.getElementById(i).addEventListener("input", pg); });
  window.addEventListener("resize", function () { solow(); olg(); rck(); pg(); });
  solow(); olg(); rck(); pg();
})();
</script>
