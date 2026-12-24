/* Small interactive figures for the Mathematics for Economists notes.
   Plain JavaScript and canvas; no libraries. */
(function () {
  function css(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#888";
  }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in (attrs || {})) e.setAttribute(k, attrs[k]);
    if (html) e.innerHTML = html;
    return e;
  }
  function fmt(v, d) { return isFinite(v) ? v.toFixed(d === undefined ? 2 : d) : "–"; }

  // Builds slider rows; returns {values, onchange}
  function sliders(box, defs, redraw) {
    var vals = {};
    var wrap = el("div", { "class": "w-controls" });
    defs.forEach(function (d) {
      var row = el("label", { "class": "w-row" });
      var lab = el("span", { "class": "w-lab" }, d.label);
      var inp = el("input", { type: "range", min: d.min, max: d.max, step: d.step, value: d.value });
      var out = el("span", { "class": "w-val" });
      vals[d.key] = +d.value;
      function upd() { vals[d.key] = +inp.value; out.textContent = fmt(vals[d.key], d.dp === undefined ? 2 : d.dp); }
      inp.addEventListener("input", function () { upd(); redraw(); });
      upd();
      row.appendChild(lab); row.appendChild(inp); row.appendChild(out);
      wrap.appendChild(row);
    });
    box.appendChild(wrap);
    return vals;
  }

  function canvas(box, w, h) {
    var c = el("canvas", { "class": "w-canvas" });
    var dpr = Math.max(3, window.devicePixelRatio || 1); // drawn large so it stays sharp when the page is wide
    c.width = w * dpr; c.height = h * dpr;
    c.style.aspectRatio = w + " / " + h;
    var ctx = c.getContext("2d");
    ctx.scale(dpr, dpr);
    box.appendChild(c);
    return { c: c, ctx: ctx, w: w, h: h };
  }

  // Axes helper: maps data to pixels.
  function frame(cv, xmax, ymax, xl, yl) {
    var m = { l: 44, r: 14, t: 12, b: 34 }, ctx = cv.ctx;
    var W = cv.w - m.l - m.r, H = cv.h - m.t - m.b;
    ctx.clearRect(0, 0, cv.w, cv.h);
    ctx.strokeStyle = css("--line"); ctx.fillStyle = css("--muted"); ctx.lineWidth = 1;
    ctx.font = "12px sans-serif";
    var i, v, step;
    function nice(mx) { var p = Math.pow(10, Math.floor(Math.log10(mx / 4))); var s = [1, 2, 5, 10].find(function (k) { return k * p >= mx / 5; }); return s * p; }
    var sx = nice(xmax), sy = nice(ymax);
    ctx.textAlign = "center";
    for (v = 0; v <= xmax + 1e-9; v += sx) {
      var px = m.l + v / xmax * W;
      ctx.beginPath(); ctx.moveTo(px, m.t); ctx.lineTo(px, m.t + H); ctx.stroke();
      ctx.fillText(+v.toFixed(2), px, m.t + H + 14);
    }
    ctx.textAlign = "right";
    for (v = 0; v <= ymax + 1e-9; v += sy) {
      var py = m.t + H - v / ymax * H;
      ctx.beginPath(); ctx.moveTo(m.l, py); ctx.lineTo(m.l + W, py); ctx.stroke();
      ctx.fillText(+v.toFixed(2), m.l - 6, py + 4);
    }
    ctx.textAlign = "center"; ctx.fillText(xl, m.l + W / 2, cv.h - 4);
    ctx.save(); ctx.translate(11, m.t + H / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(yl, 0, 0); ctx.restore();
    return {
      X: function (x) { return m.l + x / xmax * W; },
      Y: function (y) { return m.t + H - y / ymax * H; },
      inv: function (px, py) { return [(px - m.l) / W * xmax, (m.t + H - py) / H * ymax]; },
      clip: function () { ctx.save(); ctx.beginPath(); ctx.rect(m.l, m.t, W, H); ctx.clip(); },
      unclip: function () { ctx.restore(); }
    };
  }

  function line(ctx, f, x0, x1, X, Y, n) {
    ctx.beginPath();
    for (var i = 0; i <= n; i++) {
      var x = x0 + (x1 - x0) * i / n, y = f(x);
      if (i === 0) ctx.moveTo(X(x), Y(y)); else ctx.lineTo(X(x), Y(y));
    }
    ctx.stroke();
  }
  function dot(ctx, x, y, col, r) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r || 5, 0, 7); ctx.fill();
  }

  /* 1. Cobb-Douglas consumer: budget line, indifference curve, Lagrange optimum */
  function utility(box) {
    var cv, vals, chosen = null;
    function draw() {
      var a = vals.a, p = vals.p, q = vals.q, m = vals.m;
      var xs = a * m / p, ys = (1 - a) * m / q, lam = 1 / m; // for u = a ln x + (1-a) ln y
      var u = function (x, y) { return Math.pow(x, a) * Math.pow(y, 1 - a); };
      var xmax = m / p * 1.15, ymax = m / q * 1.15;
      var f = frame(cv, xmax, ymax, "good x", "good y"), ctx = cv.ctx;
      f.clip();
      ctx.lineWidth = 2; ctx.strokeStyle = css("--soft");
      ctx.beginPath(); ctx.moveTo(f.X(0), f.Y(m / q)); ctx.lineTo(f.X(m / p), f.Y(0)); ctx.stroke();
      ctx.strokeStyle = css("--accent");
      var us = u(xs, ys);
      line(ctx, function (x) { return Math.pow(us / Math.pow(x, a), 1 / (1 - a)); }, xmax * 0.01, xmax, f.X, f.Y, 160);
      ctx.setLineDash([4, 4]); ctx.strokeStyle = css("--muted"); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(f.X(xs), f.Y(0)); ctx.lineTo(f.X(xs), f.Y(ys)); ctx.lineTo(f.X(0), f.Y(ys)); ctx.stroke();
      ctx.setLineDash([]);
      var info = "";
      if (chosen !== null) {
        var cx = Math.min(Math.max(chosen, 0), m / p), cy = (m - p * cx) / q;
        dot(ctx, f.X(cx), f.Y(cy), css("--muted"), 5);
        var uc = u(cx, cy);
        ctx.strokeStyle = css("--muted"); ctx.lineWidth = 1.5;
        line(ctx, function (x) { return Math.pow(uc / Math.pow(x, a), 1 / (1 - a)); }, xmax * 0.01, xmax, f.X, f.Y, 160);
        info = "<br>Your point on the budget line: (" + fmt(cx) + ", " + fmt(cy) + "), utility " + fmt(uc, 3) + " (" + fmt(uc / us * 100, 1) + "% of the maximum).";
      }
      dot(ctx, f.X(xs), f.Y(ys), css("--accent"), 6);
      f.unclip();
      cv.f = f;
      read.innerHTML = "Maximise <i>x<sup>a</sup>y<sup>1&minus;a</sup></i> subject to <i>px + qy = m</i>.<br>" +
        "<b>x* = am/p = " + fmt(xs) + "</b>, <b>y* = (1&minus;a)m/q = " + fmt(ys) + "</b>, maximum utility " + fmt(us, 3) + ".<br>" +
        "Multiplier (for log utility) &lambda;* = 1/m = " + fmt(lam, 4) + ". At the optimum the slope of the indifference curve, " +
        fmt(a * ys / ((1 - a) * xs)) + ", equals the price ratio p/q = " + fmt(p / q) + "." + info;
    }
    box.appendChild(el("p", { "class": "w-hint" }, "Move the sliders. Click on the budget line to try another bundle and compare its utility with the optimum."));
    cv = canvas(box, 560, 380);
    vals = sliders(box, [
      { key: "a", label: "Weight on x, a", min: 0.1, max: 0.9, step: 0.05, value: 0.5 },
      { key: "p", label: "Price of x, p", min: 1, max: 10, step: 0.5, value: 2 },
      { key: "q", label: "Price of y, q", min: 1, max: 10, step: 0.5, value: 4 },
      { key: "m", label: "Income, m", min: 20, max: 200, step: 5, value: 100, dp: 0 }
    ], draw);
    var read = el("p", { "class": "w-read" });
    box.appendChild(read);
    cv.c.addEventListener("click", function (e) {
      var r = cv.c.getBoundingClientRect();
      var px = (e.clientX - r.left) * cv.w / r.width, py = (e.clientY - r.top) * cv.h / r.height;
      chosen = cv.f.inv(px, py)[0]; draw();
    });
    draw();
  }

  /* 2. Concavity: chord below the graph */
  function concavity(box) {
    var cv, vals, read;
    function draw() {
      var a = vals.a, x1 = vals.x1, x2 = vals.x2, t = vals.t;
      var f0 = function (x) { return Math.pow(x, a); };
      var ymax = Math.max(f0(3), 1) * 1.1;
      var f = frame(cv, 3, ymax, "x", "f(x) = x^a"), ctx = cv.ctx;
      ctx.lineWidth = 2; ctx.strokeStyle = css("--accent");
      line(ctx, f0, 0, 3, f.X, f.Y, 160);
      ctx.strokeStyle = css("--soft"); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(f.X(x1), f.Y(f0(x1))); ctx.lineTo(f.X(x2), f.Y(f0(x2))); ctx.stroke();
      var xm = t * x1 + (1 - t) * x2, ch = t * f0(x1) + (1 - t) * f0(x2), fv = f0(xm);
      dot(ctx, f.X(x1), f.Y(f0(x1)), css("--soft"), 4); dot(ctx, f.X(x2), f.Y(f0(x2)), css("--soft"), 4);
      dot(ctx, f.X(xm), f.Y(ch), css("--muted"), 5); dot(ctx, f.X(xm), f.Y(fv), css("--accent"), 5);
      var shape = a < 1 ? "concave (a < 1): the graph lies above every chord" : a > 1 ? "convex (a > 1): the graph lies below every chord" : "linear (a = 1): the chord and the graph coincide";
      read.innerHTML = "Point on the chord: " + fmt(ch, 3) + " &nbsp; Value of f at the same x: " + fmt(fv, 3) + "<br>" +
        "f(tx<sub>1</sub> + (1&minus;t)x<sub>2</sub>) " + (fv >= ch - 1e-12 ? "&ge;" : "&lt;") + " tf(x<sub>1</sub>) + (1&minus;t)f(x<sub>2</sub>).<br>" +
        "On (0, 3) the function is " + shape + ". Second derivative at x = " + fmt(xm) + ": " + fmt(a * (a - 1) * Math.pow(xm, a - 2), 3) + ".";
    }
    box.appendChild(el("p", { "class": "w-hint" }, "Change the power a and the two points. The grey dot is on the chord, the blue dot on the graph."));
    cv = canvas(box, 560, 340);
    vals = sliders(box, [
      { key: "a", label: "Power, a", min: 0.2, max: 2.5, step: 0.05, value: 0.5 },
      { key: "x1", label: "Point x\u2081", min: 0.1, max: 3, step: 0.05, value: 0.5 },
      { key: "x2", label: "Point x\u2082", min: 0.1, max: 3, step: 0.05, value: 2.5 },
      { key: "t", label: "Weight t on x\u2081", min: 0, max: 1, step: 0.05, value: 0.5 }
    ], draw);
    read = el("p", { "class": "w-read" }); box.appendChild(read);
    draw();
  }

  /* 3. Fixed point and cobweb: Solow map k' = s k^alpha + (1-delta) k */
  function cobweb(box) {
    var cv, vals, read;
    function draw() {
      var s = vals.s, al = vals.al, d = vals.d, k0 = vals.k0;
      var g = function (k) { return s * Math.pow(k, al) + (1 - d) * k; };
      var ks = Math.pow(s / d, 1 / (1 - al));
      var kmax = Math.max(ks * 1.8, k0 * 1.1, 1);
      var f = frame(cv, kmax, kmax, "k(t)", "k(t+1)"), ctx = cv.ctx;
      f.clip();
      ctx.lineWidth = 1.5; ctx.strokeStyle = css("--muted");
      ctx.beginPath(); ctx.moveTo(f.X(0), f.Y(0)); ctx.lineTo(f.X(kmax), f.Y(kmax)); ctx.stroke();
      ctx.lineWidth = 2; ctx.strokeStyle = css("--accent");
      line(ctx, g, 0, kmax, f.X, f.Y, 200);
      ctx.lineWidth = 1; ctx.strokeStyle = css("--soft");
      var k = k0; ctx.beginPath(); ctx.moveTo(f.X(k), f.Y(0));
      for (var i = 0; i < 40; i++) { var n = g(k); ctx.lineTo(f.X(k), f.Y(n)); ctx.lineTo(f.X(n), f.Y(n)); k = n; }
      ctx.stroke();
      f.unclip();
      dot(ctx, f.X(ks), f.Y(ks), css("--accent"), 6);
      var slope = s * al * Math.pow(ks, al - 1) + 1 - d;
      var k40 = k0; for (var j = 0; j < 40; j++) k40 = g(k40);
      read.innerHTML = "Map: k<sub>t+1</sub> = s k<sub>t</sub><sup>&alpha;</sup> + (1&minus;&delta;)k<sub>t</sub>. Steady state k* = (s/&delta;)<sup>1/(1&minus;&alpha;)</sup> = <b>" + fmt(ks) + "</b>.<br>" +
        "Slope of the map at k*: " + fmt(slope, 3) + (Math.abs(slope) < 1 ? " (modulus below 1, so k* is stable)" : " (modulus at least 1, so k* is unstable)") +
        ".<br>Starting from k<sub>0</sub> = " + fmt(k0) + ", the 40th iterate is " + fmt(k40, 3) + ". The map is increasing and concave, so convergence is monotone: no cycles.";
    }
    box.appendChild(el("p", { "class": "w-hint" }, "The staircase starts at k\u2080 on the horizontal axis. The blue dot is the steady state where the curve meets the 45\u00b0 line."));
    cv = canvas(box, 560, 400);
    vals = sliders(box, [
      { key: "s", label: "Saving rate, s", min: 0.05, max: 0.6, step: 0.01, value: 0.3 },
      { key: "al", label: "Capital share, \u03b1", min: 0.1, max: 0.9, step: 0.05, value: 0.35 },
      { key: "d", label: "Depreciation, \u03b4", min: 0.02, max: 0.3, step: 0.01, value: 0.1 },
      { key: "k0", label: "Initial capital, k\u2080", min: 0.1, max: 20, step: 0.1, value: 1, dp: 1 }
    ], draw);
    read = el("p", { "class": "w-read" }); box.appendChild(read);
    draw();
  }

  /* 4. Linear system x' = Ax in the plane: eigenvalues and a trajectory */
  function linear(box) {
    var cv, vals, read;
    function draw() {
      var a = vals.a, b = vals.b, c = vals.c, d = vals.d, x0 = vals.x0, y0 = vals.y0;
      var tr = a + d, det = a * d - b * c, disc = tr * tr - 4 * det;
      var R = 5, f = frame(cv, 2 * R, 2 * R, "", ""), ctx = cv.ctx;
      // custom axes: shift so that origin is centre
      ctx.clearRect(0, 0, cv.w, cv.h);
      var m = { l: 14, r: 14, t: 12, b: 12 }, W = cv.w - m.l - m.r, H = cv.h - m.t - m.b;
      var X = function (x) { return m.l + (x + R) / (2 * R) * W; }, Y = function (y) { return m.t + H - (y + R) / (2 * R) * H; };
      ctx.strokeStyle = css("--line"); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(X(-R), Y(0)); ctx.lineTo(X(R), Y(0)); ctx.moveTo(X(0), Y(-R)); ctx.lineTo(X(0), Y(R)); ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.rect(m.l, m.t, W, H); ctx.clip();
      // direction field
      ctx.strokeStyle = css("--muted"); ctx.lineWidth = 1;
      for (var i = -4; i <= 4; i++) for (var j = -4; j <= 4; j++) {
        var vx = a * i + b * j, vy = c * i + d * j, n = Math.hypot(vx, vy);
        if (n < 1e-9) continue;
        var L = 0.3; ctx.beginPath(); ctx.moveTo(X(i), Y(j)); ctx.lineTo(X(i + L * vx / n), Y(j + L * vy / n)); ctx.stroke();
      }
      // eigen-directions (real eigenvalues)
      if (disc >= 0) {
        var l1 = (tr + Math.sqrt(disc)) / 2, l2 = (tr - Math.sqrt(disc)) / 2;
        ctx.strokeStyle = css("--soft"); ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
        [l1, l2].forEach(function (l) {
          var v = Math.abs(b) > 1e-9 ? [b, l - a] : (Math.abs(c) > 1e-9 ? [l - d, c] : (Math.abs(l - a) < 1e-9 ? [1, 0] : [0, 1]));
          var n = Math.hypot(v[0], v[1]); v = [v[0] / n, v[1] / n];
          ctx.beginPath(); ctx.moveTo(X(-R * v[0] * 2), Y(-R * v[1] * 2)); ctx.lineTo(X(R * v[0] * 2), Y(R * v[1] * 2)); ctx.stroke();
        });
        ctx.setLineDash([]);
      }
      // trajectory by small Euler steps, forward and back
      ctx.strokeStyle = css("--accent"); ctx.lineWidth = 2;
      [1, -1].forEach(function (dir) {
        var x = x0, y = y0; ctx.beginPath(); ctx.moveTo(X(x), Y(y));
        for (var s = 0; s < 4000; s++) {
          var dt = 0.003 * dir, nx = x + (a * x + b * y) * dt, ny = y + (c * x + d * y) * dt; x = nx; y = ny;
          if (Math.abs(x) > 60 || Math.abs(y) > 60) break;
          ctx.lineTo(X(x), Y(y));
        }
        ctx.stroke();
      });
      ctx.restore();
      dot(ctx, X(x0), Y(y0), css("--accent"), 5);
      var kind, eig;
      if (disc >= 0) {
        var r1 = (tr + Math.sqrt(disc)) / 2, r2 = (tr - Math.sqrt(disc)) / 2;
        eig = "&lambda;<sub>1</sub> = " + fmt(r1, 3) + ", &lambda;<sub>2</sub> = " + fmt(r2, 3);
        kind = (r1 < 0 && r2 < 0) ? "stable node: every path goes to the origin" : (r1 > 0 && r2 > 0) ? "unstable node: every path leaves the origin" : (r1 * r2 < 0) ? "saddle: only paths along the stable eigenvector (one dashed line) reach the origin" : "one eigenvalue is zero: a line of steady states or a degenerate case";
      } else {
        var re = tr / 2, im = Math.sqrt(-disc) / 2;
        eig = "&lambda; = " + fmt(re, 3) + " &plusmn; " + fmt(im, 3) + "i";
        kind = re < 0 ? "stable spiral: paths spiral into the origin" : re > 0 ? "unstable spiral: paths spiral away" : "centre: closed orbits";
      }
      read.innerHTML = "System: dx/dt = ax + by, dy/dt = cx + dy.<br>trace = " + fmt(tr) + ", determinant = " + fmt(det) + ", eigenvalues: " + eig + ".<br>Phase portrait: <b>" + kind + "</b>.";
    }
    box.appendChild(el("p", { "class": "w-hint" }, "Change the four entries of the matrix and the starting point. Dashed lines are the eigenvector directions when the eigenvalues are real."));
    cv = canvas(box, 460, 460);
    vals = sliders(box, [
      { key: "a", label: "a (top left)", min: -3, max: 3, step: 0.1, value: -1 },
      { key: "b", label: "b (top right)", min: -3, max: 3, step: 0.1, value: 1 },
      { key: "c", label: "c (bottom left)", min: -3, max: 3, step: 0.1, value: -2 },
      { key: "d", label: "d (bottom right)", min: -3, max: 3, step: 0.1, value: -0.5 },
      { key: "x0", label: "Start x\u2080", min: -4, max: 4, step: 0.1, value: 3 },
      { key: "y0", label: "Start y\u2080", min: -4, max: 4, step: 0.1, value: 2 }
    ], draw);
    read = el("p", { "class": "w-read" }); box.appendChild(read);
    draw();
  }

  var builders = { utility: utility, concavity: concavity, cobweb: cobweb, linear: linear };
  function init() {
    var nodes = document.querySelectorAll(".widget[data-widget]");
    for (var i = 0; i < nodes.length; i++) {
      var b = builders[nodes[i].getAttribute("data-widget")];
      if (b && !nodes[i].hasChildNodes()) b(nodes[i]);
    }
  }
  // redraw when the theme is switched
  document.addEventListener("click", function (e) {
    if (e.target && e.target.id === "theme-toggle") setTimeout(function () {
      document.querySelectorAll(".widget").forEach(function (n) { var inp = n.querySelector("input"); if (inp) inp.dispatchEvent(new Event("input")); });
    }, 50);
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
