/* Reading-progress bar, back-to-top button and notes filter. No dependencies. */
(function () {
  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }
  ready(function () {
    var bar = document.createElement("div"); bar.id = "read-progress"; document.body.appendChild(bar);
    function update() {
      var h = document.documentElement, max = h.scrollHeight - h.clientHeight, y = window.pageYOffset || h.scrollTop;
      bar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + "%";
    }
    window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update); update();

    var root = document.documentElement, sb = document.querySelector(".sidebar");
    var th = document.createElement("button"); th.id = "theme-toggle"; th.type = "button";
    var syncTheme = function () {
      var light = root.getAttribute("data-theme") === "light";
      th.textContent = light ? "\u263E" : "\u2600";
      th.title = light ? "Switch to dark theme" : "Switch to light theme";
      th.setAttribute("aria-label", th.title);
    };
    th.addEventListener("click", function () {
      var light = root.getAttribute("data-theme") === "light";
      if (light) root.removeAttribute("data-theme"); else root.setAttribute("data-theme", "light");
      try { localStorage.setItem("theme", light ? "dark" : "light"); } catch (e) {}
      syncTheme();
    });
    syncTheme(); document.body.appendChild(th);
    if (!sb) { root.classList.add("no-sb"); }
    else {
      var tg = document.createElement("button"); tg.id = "sidebar-toggle"; tg.type = "button";
      var sync = function () {
        var off = root.classList.contains("sb-off");
        tg.innerHTML = off ? "&rsaquo;" : "&lsaquo;";
        tg.setAttribute("aria-label", off ? "Show profile sidebar" : "Hide profile sidebar");
        tg.title = off ? "Show profile" : "Hide profile";
        tg.setAttribute("aria-expanded", off ? "false" : "true");
      };
      tg.addEventListener("click", function () {
        root.classList.toggle("sb-off");
        try { localStorage.setItem("sidebar", root.classList.contains("sb-off") ? "off" : "on"); } catch (e) {}
        sync();
      });
      sync(); document.body.appendChild(tg);
    }

    var here = location.pathname.replace(/index\.html$/, "");
    document.querySelectorAll(".greedy-nav .visible-links a").forEach(function (a) {
      var path = a.pathname.replace(/index\.html$/, "");
      if (path.length > 1 && (here === path || here.indexOf(path) === 0)) a.classList.add("is-active");
    });

    var box = document.getElementById("note-filter");
    if (box) {
      var cards = function () { return document.querySelectorAll(".note-card"); };
      box.addEventListener("input", function () {
        var q = box.value.trim().toLowerCase();
        cards().forEach(function (card) {
          var shown = 0, subj = card.getAttribute("data-subject").toLowerCase();
          card.querySelectorAll("li").forEach(function (li) {
            var hit = !q || li.textContent.toLowerCase().indexOf(q) !== -1 || subj.indexOf(q) !== -1;
            li.style.display = hit ? "" : "none"; if (hit) shown++;
          });
          card.style.display = shown ? "" : "none";
          card.open = !!q && shown > 0;
        });
      });
      var oa = document.getElementById("note-open-all"), ca = document.getElementById("note-close-all");
      if (oa) oa.addEventListener("click", function () { cards().forEach(function (c) { if (c.style.display !== "none") c.open = true; }); });
      if (ca) ca.addEventListener("click", function () { cards().forEach(function (c) { c.open = false; }); });
    }
  });
})();
