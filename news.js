// 2026-12-03 (owner): news / event slider - turns every 5 s, swipe or tap the arrows and dots to move it.
(function () {
  var box = document.getElementById("newsSlider"); if (!box) return;
  var track = document.getElementById("newsTrack"), dots = document.getElementById("newsDots");
  var n = track.children.length, i = 0, timer = null, x0 = 0, dx = 0, down = false, moved = false;
  for (var k = 0; k < n; k++) { var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "slide " + (k + 1)); b.setAttribute("data-k", k); dots.appendChild(b); }
  function go(k) { i = (k + n) % n; track.style.transform = "translateX(" + (-100 * i) + "%)"; [].forEach.call(dots.children, function (d, j) { d.setAttribute("aria-current", j === i); }); }
  function auto() { clearInterval(timer); timer = setInterval(function () { go(i + 1); }, 5000); }
  dots.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { go(+b.getAttribute("data-k")); auto(); } });
  box.querySelector(".prev").addEventListener("click", function () { go(i - 1); auto(); });
  box.querySelector(".next").addEventListener("click", function () { go(i + 1); auto(); });
  box.addEventListener("pointerdown", function (e) { if (e.target.closest(".news-arrow,.news-dots")) return; down = true; moved = false; x0 = e.clientX; dx = 0; track.classList.add("dragging"); });
  window.addEventListener("pointermove", function (e) { if (!down) return; dx = e.clientX - x0; if (Math.abs(dx) > 6) moved = true; track.style.transform = "translateX(calc(" + (-100 * i) + "% + " + dx + "px))"; });
  window.addEventListener("pointerup", function () { if (!down) return; down = false; track.classList.remove("dragging"); if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1); else go(i); auto(); });
  track.addEventListener("click", function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
  box.addEventListener("mouseenter", function () { clearInterval(timer); }); box.addEventListener("mouseleave", auto);
  go(0); auto();
})();
