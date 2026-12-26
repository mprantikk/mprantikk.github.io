/* Header that steps aside while scrolling down, and the copy-email button. */
(function () {
  var top = document.querySelector(".top");
  var lastY = window.scrollY, ticking = false;

  function onScroll() {
    var y = window.scrollY;
    if (top) {
      var inNav = top.contains(document.activeElement);
      if (y > 140 && y > lastY + 4 && !inNav) top.classList.add("tuck");
      else if (y < lastY - 4 || y <= 140) top.classList.remove("tuck");
    }
    lastY = y;
    ticking = false;
  }
  addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  if (top) top.addEventListener("focusin", function () { top.classList.remove("tuck"); });

  document.querySelectorAll(".copymail").forEach(function (b) {
    var t = b.querySelector(".copymail__t"), txt = b.getAttribute("data-copy"), timer;
    b.setAttribute("aria-live", "polite");
    b.addEventListener("click", function () {
      function ok() {
        b.classList.add("done");
        t.textContent = "Copied";
        clearTimeout(timer);
        timer = setTimeout(function () { b.classList.remove("done"); t.textContent = "Copy email"; }, 2000);
      }
      function fallback() {
        var a = document.createElement("textarea");
        a.value = txt; a.setAttribute("readonly", ""); a.style.position = "fixed"; a.style.opacity = "0";
        document.body.appendChild(a); a.select();
        try { document.execCommand("copy"); ok(); } catch (e) { /* nothing to do */ }
        a.remove();
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(ok, fallback);
      else fallback();
    });
  });
})();
