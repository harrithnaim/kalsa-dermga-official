/* Kalsa Dermaga site design layer v2: lets the floating menu sit over the
   first section of each page, adds drifting colour shapes there, and fades
   in headings and cards that have no animation of their own. */
(function () {
  "use strict";
  var RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nav = document.querySelector(".stickynav.kdh");
  var anchor = document.getElementById("main");
  /* #main is usually an empty marker before the first section; on a few
     pages it is the first section itself. */
  var first = anchor && (anchor.children.length ? anchor : anchor.nextElementSibling);
  while (first && /^(SCRIPT|STYLE|LINK|NOSCRIPT)$/.test(first.tagName)) first = first.nextElementSibling;

  /* 1. The menu floats over the first section: that section starts under
        the menu and gets extra room at the top so nothing is hidden. */
  if (nav && first) {
    var base = null;
    var fit = function () {
      if (base === null) base = parseFloat(getComputedStyle(first).paddingTop) || 0;
      var h = nav.offsetHeight;
      document.documentElement.style.setProperty("--navh", h + "px");
      /* "important" because some pages set their own phone padding with !important */
      first.style.setProperty("padding-top", (base + h + (base < 28 ? 28 : 0)) + "px", "important");
    };
    document.documentElement.classList.add("kdv2-overlay");
    fit();
    window.addEventListener("resize", fit);
  }

  /* 2. Drifting colour shapes behind the first section (the home page has its own). */
  if (first && !first.classList.contains("hero") && !RM) {
    first.classList.add("kdv2-hero");
    var orbs = document.createElement("div");
    orbs.className = "kdv2-orbs"; orbs.setAttribute("aria-hidden", "true");
    orbs.innerHTML = "<i></i><i></i><i></i>";
    first.insertBefore(orbs, first.firstChild);
  }

  /* 2b. A wave from the first section into the next, in the next section's
         colour, when the two differ. Hero photos get rounded, floating frames. */
  if (first && !first.querySelector(".hero-wave")) {
    var solid = function (el) {
      while (el && el !== document.documentElement) {
        var c = getComputedStyle(el).backgroundColor;
        if (c && c !== "transparent" && !/rgba\(.*,\s*0\)$/.test(c)) return c;
        el = el.parentElement;
      }
      return "rgb(247, 243, 236)";
    };
    var next = first.nextElementSibling;
    while (next && /^(SCRIPT|STYLE|LINK|NOSCRIPT)$/.test(next.tagName)) next = next.nextElementSibling;
    var a = solid(first), b = next ? solid(next) : a;
    /* a .hero paints its dark sky with an image, so its own colour reads as the page colour */
    if (next && (a !== b || first.classList.contains("hero")) && first.offsetWidth >= window.innerWidth - 2) {
      first.classList.add("kdv2-hero");
      var wave = document.createElement("div");
      wave.className = "kdv2-wave"; wave.setAttribute("aria-hidden", "true");
      wave.innerHTML = '<svg viewBox="0 0 1440 70" preserveAspectRatio="none"><path fill="' + b + '" d="M0 40C220 6 420 0 720 26s520 34 720 6v38H0z"/><path fill="' + b + '" opacity=".45" d="M0 22C260 60 470 58 720 36s470-38 720-18v52H0z"/></svg>';
      first.appendChild(wave);
    }
    [].slice.call(first.querySelectorAll("img")).forEach(function (im) {
      if (im.closest(".kdh,.browser,.phone,.frame") || (im.width && im.width < 220)) return;
      im.classList.add("kdv2-photo");
    });
  }

  /* 3. Gentle reveal for headings and cards without their own animation. */
  if (!RM && "IntersectionObserver" in window) {
    var skip = ".reveal,.reveal-l,.reveal-r,.reveal-s,.rise,.kdh,.kdf,.hero,.kdv2-hero";
    var els = [].slice.call(document.querySelectorAll("main h2, section h2, section .card, section .win, section .faq details"))
      .filter(function (el) { return !el.closest(skip) && el.getBoundingClientRect().top > window.innerHeight; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("kdv2-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { el.classList.add("kdv2-rv"); io.observe(el); });
  }
})();
