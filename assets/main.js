/* WE'VE — weve.us: light page motion. The phone loop lives in assets/phone/phone.js. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero entrance
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.body.classList.add("is-loaded"); }); });

  // Reveal on scroll, with a short stagger between siblings that enter together
  var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    var batch = entries.filter(function (e) { return e.isIntersecting; });
    batch.forEach(function (e, i) {
      e.target.style.setProperty("--d", (i * 0.09).toFixed(2) + "s");
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });

  // FPO links: keep them from jumping to the top of the page
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-fpo]");
    if (a && a.getAttribute("href") === "#") e.preventDefault();
  });
  root.classList.add("js");
})();
