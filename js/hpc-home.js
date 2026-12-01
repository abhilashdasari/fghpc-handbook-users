/* FGL HPC — landing-page marker (v4, 2026-12-01)
   Marks <body class="hpc-home"> on the landing route so extra.css can give
   the home page its landing treatment, and hides the docs "Table of
   contents" rail on the landing route only (Material natively does this via
   the [hidden] attribute when a page has no TOC headings; we reproduce the
   same state). Toggled on hashchange so instant navigation keeps it right.
*/
(function () {
  "use strict";
  function isHome() {
    try {
      var base = location.origin;
      var path = location.pathname.replace(/\/+$/, "");
      return path === base || path === base + "/index.html";
    } catch (e) {
      return false;
    }
  }
  function apply() {
    if (!document.body) return;
    var onHome = isHome();
    document.body.classList.toggle("hpc-home", onHome);
    var sb = document.querySelector(".md-sidebar--secondary");
    if (sb) {
      if (onHome) {
        sb.setAttribute("hidden", "");
      } else {
        sb.removeAttribute("hidden");
      }
    }
  }
  function onReady() {
    apply();
    window.addEventListener("hashchange", apply);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady);
  } else {
    onReady();
  }
})();
