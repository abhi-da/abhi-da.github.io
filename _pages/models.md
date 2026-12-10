---
layout: single
title: "Interactive Models"
permalink: /models/
classes: wide
excerpt: "Move the sliders and watch the Solow and overlapping-generations models respond."
---

These two explorers go with my [Macroeconomics I notes]({{ '/notes/' | relative_url }}). Move a slider and the diagram, the steady state and the efficiency verdict update at once. Everything runs in your browser.

<style>
.mdl { border:1px solid #d0d0d0; border-radius:8px; padding:1rem; margin:1.2rem 0 2rem; }
.mdl h3 { margin-top:0; }
.mdl-grid { display:grid; grid-template-columns:minmax(0,2fr) minmax(0,1fr); gap:1rem; align-items:start; }
@media (max-width:800px){ .mdl-grid { grid-template-columns:1fr; } }
.mdl canvas { width:100%; height:340px; display:block; background:#fff; border:1px solid #e6e6e6; border-radius:4px; }
.mdl label { display:block; font-size:.85em; margin-top:.5rem; }
.mdl input[type=range] { width:100%; }
.mdl .out { font-size:.9em; line-height:1.6; margin-top:.8rem; padding:.6rem; background:#f6f6f6; border-radius:4px; }
.mdl .ok { color:#0072B2; font-weight:bold; }
.mdl .bad { color:#D55E00; font-weight:bold; }
</style>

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

  var sw = ["sw-s", "sw-a", "sw-n", "sw-g", "sw-d"], og = ["og-a", "og-b", "og-n", "og-k"];
  sw.forEach(function (i) { document.getElementById(i).addEventListener("input", solow); });
  og.forEach(function (i) { document.getElementById(i).addEventListener("input", olg); });
  window.addEventListener("resize", function () { solow(); olg(); });
  solow(); olg();
})();
</script>
