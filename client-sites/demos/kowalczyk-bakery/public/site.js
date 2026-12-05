// Small progressive extras. Every page works without this file.
// 1. Highlighter: marks below the first screen wait, then draw once when they scroll into view.
// 2. Image reveal list (menu): with a mouse, the row's photo floats near the pointer.
//    On touch, and without this script, tapping a row opens the photo inline (native <details>).
// Last changed: 2026-12-05
(function () {
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var marks = document.querySelectorAll(".mark");
  if (marks.length && !reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.remove("mark-wait");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 1 });
    marks.forEach(function (m) {
      if (m.getBoundingClientRect().top > innerHeight) {
        m.classList.add("mark-wait");
        io.observe(m);
      }
    });
  }

  var list = document.querySelector("[data-reveal]");
  if (list && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var float = document.createElement("div");
    float.className = "reveal-float";
    float.setAttribute("aria-hidden", "true");
    document.body.appendChild(float);
    list.querySelectorAll("[data-reveal-item]").forEach(function (item) {
      var photo = item.querySelector(".photo");
      if (!photo) return;
      item.addEventListener("pointerenter", function () {
        float.replaceChildren(photo.cloneNode(true));
        float.classList.add("on");
      });
      item.addEventListener("pointerleave", function () {
        float.classList.remove("on");
      });
    });
    list.addEventListener("pointermove", function (e) {
      var x = Math.min(e.clientX + 28, innerWidth - float.offsetWidth - 12);
      var y = Math.max(12, Math.min(e.clientY - float.offsetHeight / 2, innerHeight - float.offsetHeight - 12));
      float.style.transform = "translate(" + x + "px," + y + "px)";
    });
  }
})();
