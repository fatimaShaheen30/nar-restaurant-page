/* NAR — progressive enhancement only. The page is complete without JavaScript. */
(function () {
  "use strict";
  var header = document.getElementById("site-header");
  var toggle = document.getElementById("nav-toggle");
  var body = document.body;

  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function closeNav() {
    body.classList.remove("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll("#primary-nav a"), function (link) {
    link.addEventListener("click", closeNav);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeNav();
  });
})();
