// Scroll reveal
(function () {
  var els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(function (el) { io.observe(el); });
})();

// Parallax hero art
(function () {
  var art = document.getElementById("heroArt");
  if (!art) return;
  var ticking = false;
  function update() {
    art.style.transform = "translateY(" + (window.scrollY * -0.08) + "px)";
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
})();

// Year
document.getElementById("year").textContent = new Date().getFullYear();
