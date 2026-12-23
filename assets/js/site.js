/* Theme switch, contents box for long notes, and the notes filter. No dependencies. */
(function () {
  var root = document.documentElement;

  var btn = document.getElementById("theme-toggle");
  function isDark() {
    var t = root.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function label() { if (btn) btn.textContent = isDark() ? "Light" : "Dark"; }
  if (btn) {
    label();
    btn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      label();
    });
  }

  var prose = document.querySelector(".prose.has-toc");
  if (prose) {
    var heads = prose.querySelectorAll("h2[id], h3[id]");
    var own = false;
    prose.querySelectorAll("h1, h2, h3, h4, p > strong").forEach(function (h) { if (/^contents$/i.test(h.textContent.trim())) own = true; });
    if (heads.length >= 4 && !own) {
      var box = document.createElement("details");
      box.className = "toc";
      var html = "<summary>Contents</summary><ul>";
      heads.forEach(function (h) {
        html += '<li class="' + (h.tagName === "H3" ? "l3" : "l2") + '"><a href="#' + h.id + '">' + h.textContent + "</a></li>";
      });
      box.innerHTML = html + "</ul>";
      prose.insertBefore(box, prose.firstChild);
    }
  }

  var input = document.getElementById("note-filter");
  if (input) {
    var cards = document.querySelectorAll(".note-card");
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      cards.forEach(function (card) {
        var subject = (card.getAttribute("data-subject") || "").toLowerCase(), shown = 0;
        card.querySelectorAll("li").forEach(function (li) {
          var hit = !q || li.textContent.toLowerCase().indexOf(q) !== -1 || subject.indexOf(q) !== -1;
          li.style.display = hit ? "" : "none";
          if (hit) shown++;
        });
        card.style.display = shown ? "" : "none";
        card.open = !!q && shown > 0;
      });
    });
  }
})();
