/* ============================================================
   صور المعمل — شبكة البوسترات + عارض الصور الكبير
   الصور: posters/<name>.webp (1080) و posters/<name>-t.webp (540)
   ============================================================ */
(function () {
  "use strict";

  var SLUGS = [
    "cbc", "esr", "iron", "b12", "vitd", "sugar", "hba1c",
    "lipids", "liver", "kidney", "thyroid", "hormones",
    "crp", "ptinr", "hepatitis", "uculture", "urine", "stool", "pregnancy"
  ];
  var DIR = "posters/";
  var ALT = "بوستر تحاليل من معمل كلينك لاب";

  var box = null, lb = null, lbImg = null, lbCount = null, cur = 0, lastFocus = null;

  function buildGrid() {
    var host = document.getElementById("galleryGrid");
    if (!host || host.dataset.built === "1") return;
    host.dataset.built = "1";

    var frag = document.createDocumentFragment();
    SLUGS.forEach(function (slug, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "g-item";
      btn.dataset.i = String(i);
      btn.setAttribute("aria-label", "تكبير صورة " + (i + 1) + " من " + SLUGS.length);

      var img = document.createElement("img");
      img.src = DIR + slug + "-t.webp";
      img.alt = ALT;
      img.width = 540;
      img.height = 540;
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", function () { btn.hidden = true; });

      btn.appendChild(img);
      frag.appendChild(btn);
    });
    host.appendChild(frag);
    host.addEventListener("click", function (e) {
      var btn = e.target.closest(".g-item");
      if (!btn) return;
      open(parseInt(btn.dataset.i, 10) || 0);
    });
  }

  function ensureLightbox() {
    if (lb) return lb;
    lb = document.createElement("div");
    lb.className = "g-lb";
    lb.id = "gLightbox";
    lb.hidden = true;
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "صور المعمل");
    lb.innerHTML =
      '<button class="g-lb-close" type="button" aria-label="إغلاق">&#10005;</button>' +
      '<button class="g-lb-nav g-lb-prev" type="button" aria-label="الصورة السابقة">&#8250;</button>' +
      '<img alt="' + ALT + '">' +
      '<button class="g-lb-nav g-lb-next" type="button" aria-label="الصورة التالية">&#8249;</button>' +
      '<span class="g-lb-count" aria-hidden="true"></span>';
    document.body.appendChild(lb);

    lbImg = lb.querySelector("img");
    lbCount = lb.querySelector(".g-lb-count");

    lb.querySelector(".g-lb-close").addEventListener("click", close);
    lb.querySelector(".g-lb-prev").addEventListener("click", function () { step(-1); });
    lb.querySelector(".g-lb-next").addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) {
      if (e.target === lb) close();
    });
    document.addEventListener("keydown", onKey);

    var sx = 0, sy = 0;
    lb.addEventListener("touchstart", function (e) {
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      var dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    }, { passive: true });

    return lb;
  }

  function show(i) {
    cur = (i + SLUGS.length) % SLUGS.length;
    lbImg.style.opacity = "0";
    lbImg.src = DIR + SLUGS[cur] + ".webp";
    lbImg.onload = function () { lbImg.style.opacity = "1"; };
    lbImg.style.transition = "opacity .18s ease";
    lbCount.textContent = "صورة " + (cur + 1) + " من " + SLUGS.length;
  }

  function open(i) {
    ensureLightbox();
    lastFocus = document.activeElement;
    show(i);
    lb.hidden = false;
    requestAnimationFrame(function () { lb.classList.add("open"); });
    document.body.classList.add("g-lb-lock");
    lb.querySelector(".g-lb-close").focus();
  }

  function close() {
    if (!lb) return;
    lb.classList.remove("open");
    lb.hidden = true;
    document.body.classList.remove("g-lb-lock");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function step(d) { show(cur + d); }

  function onKey(e) {
    if (!lb || lb.hidden) return;
    if (e.key === "Escape") { close(); }
    else if (e.key === "ArrowLeft") { step(1); e.preventDefault(); }
    else if (e.key === "ArrowRight") { step(-1); e.preventDefault(); }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildGrid);
  } else {
    buildGrid();
  }
})();
