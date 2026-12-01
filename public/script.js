// ── theme toggle ──────────────────────────────────────────
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  }

  apply(root.getAttribute("data-theme") || "light");

  btn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // Follow the OS setting unless the visitor picked a theme themselves
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  var onChange = function (e) {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) {}
    if (!saved) apply(e.matches ? "dark" : "light");
  };
  if (mq.addEventListener) mq.addEventListener("change", onChange);
})();

// ── header border once you scroll ────────────────────────
(function () {
  var header = document.querySelector(".site-header");
  var update = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
  update();
  window.addEventListener("scroll", update, { passive: true });
})();

// ── footer year ───────────────────────────────────────────
document.getElementById("year").textContent = new Date().getFullYear();

// ── jump shot: projectile motion along the arc ───────────
(function () {
  var ball = document.getElementById("ball");
  if (!ball) return;

  // Same points as the dashed path in index.html (quadratic Bézier).
  var P0 = [40, 150], C = [289, -60], P1 = [538, 90];

  function point(t) {
    var a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t;
    return [a * P0[0] + b * C[0] + c * P1[0], a * P0[1] + b * C[1] + c * P1[1]];
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches) {
    var p = point(0.58); // rest the ball at the apex
    ball.setAttribute("cx", p[0]);
    ball.setAttribute("cy", p[1]);
    return;
  }

  var FLIGHT = 1600; // ms from release to rim
  var PAUSE = 1200;  // ms before the next shot
  var start = null;

  function frame(now) {
    if (start === null) start = now;
    var el = (now - start) % (FLIGHT * 1.15 + PAUSE);
    var t = el / FLIGHT;

    if (t <= 1.15) {
      // Bézier parameter == time, so x moves at constant speed
      // and y follows gravity. Past t = 1 it drops through the net.
      var pt = point(t);
      if (t > 1) pt[0] = P1[0] + (t - 1) * 30; // swish: fall straight-ish down
      ball.setAttribute("cx", pt[0]);
      ball.setAttribute("cy", pt[1]);
      ball.style.opacity = t < 1 ? 1 : Math.max(0, 1 - (t - 1) / 0.15);
    } else {
      ball.style.opacity = 0;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
