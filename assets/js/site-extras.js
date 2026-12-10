/* Reading-progress bar, back-to-top button and notes filter. No dependencies. */
(function () {
  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }
  ready(function () {
    var bar = document.createElement("div"); bar.id = "read-progress"; document.body.appendChild(bar);
    var top = document.createElement("button"); top.id = "to-top"; top.type = "button";
    top.setAttribute("aria-label", "Back to top"); top.textContent = "↑"; document.body.appendChild(top);
    top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    function update() {
      var h = document.documentElement, max = h.scrollHeight - h.clientHeight, y = window.pageYOffset || h.scrollTop;
      bar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + "%";
      top.classList.toggle("show", y > 600);
    }
    window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update); update();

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
