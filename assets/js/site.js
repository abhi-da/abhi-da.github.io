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

  var prose = document.querySelector(".prose");
  if (prose) {
    /* Label the blockquotes that notes use as definition, theorem and aside boxes. */
    var kinds = { definition: "formal", theorem: "formal", lemma: "formal", proposition: "formal", corollary: "formal", result: "formal", axiom: "formal", claim: "formal",
                  intuition: "aside", remark: "aside", example: "aside", why: "aside", note: "aside", warning: "aside",
                  question: "question", answer: "answer" };
    prose.querySelectorAll("blockquote").forEach(function (q) {
      var first = q.querySelector("p > strong");
      if (!first || first.parentNode !== q.firstElementChild) return;
      var word = first.textContent.trim().toLowerCase().split(/[\s.:(]/)[0];
      if (kinds[word]) q.setAttribute("data-kind", kinds[word]);
    });
    /* Notes that carry their own "Contents" list: fold it into one closed box. */
    var own = null;
    prose.querySelectorAll("p > strong, h2, h3, h4").forEach(function (h) {
      if (!own && /^(table of )?contents$/i.test(h.textContent.trim())) own = h.tagName === "STRONG" ? h.parentNode : h;
    });
    if (own && own.nextElementSibling && /^(UL|OL)$/.test(own.nextElementSibling.tagName)) {
      var list = own.nextElementSibling, d = document.createElement("details");
      d.className = "toc";
      d.innerHTML = "<summary>Contents</summary>";
      own.parentNode.insertBefore(d, own);
      d.appendChild(list);
      own.parentNode.removeChild(own);
    } else if (!own && prose.classList.contains("has-toc")) {
      var heads = prose.querySelectorAll("h2[id], h3[id]");
      if (heads.length >= 4) {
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
