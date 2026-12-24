/* ============================================================
   نافذة تفاصيل التحليل + البوستر
   بتشتغل بالتفويض على أي كارت فيه data-poster، فبتفضل شغالة
   حتى بعد البحث والفلترة.
   ============================================================ */
(function () {
  "use strict";

  var pm = null, img = null, title = null, code = null, kicker = null, waBtn = null, bookBtn = null;
  var lastFocus = null;

  function cfg() { return window.LAB_CONFIG || {}; }
  function digits(s) { return String(s || "").replace(/\D/g, ""); }

  function waHref(name, testCode) {
    var c = cfg();
    var num = digits(c.whatsappPrimary) || "201152777410";
    var text = (c.priceAskText || "السلام عليكم، عايز أعرف سعر تحليل") + ": " + name + (testCode ? " (" + testCode + ")" : "") + ".";
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(text);
  }

  function ensure() {
    if (pm) return pm;
    pm = document.createElement("div");
    pm.className = "pm";
    pm.id = "posterModal";
    pm.hidden = true;
    pm.setAttribute("role", "dialog");
    pm.setAttribute("aria-modal", "true");
    pm.setAttribute("aria-label", "تفاصيل التحليل");
    pm.innerHTML =
      '<div class="pm-card">' +
        '<button class="pm-close" type="button" aria-label="إغلاق">&#10005;</button>' +
        '<div class="pm-shot"><img alt=""></div>' +
        '<div class="pm-body">' +
          '<span class="pm-kicker"></span>' +
          '<h3 class="pm-title"></h3>' +
          '<span class="pm-code"></span>' +
          '<p class="pm-note">السعر بيتحدد على واتساب حسب التحليل، وبنرد عليك فورًا. تحب نحجزلك ميعاد؟</p>' +
          '<div class="pm-actions">' +
            '<a class="pm-btn pm-wa" target="_blank" rel="noopener" href="#">اسأل عن السعر على واتساب</a>' +
            '<a class="pm-btn pm-book" href="#booking">احجز ميعاد</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(pm);

    img = pm.querySelector(".pm-shot img");
    title = pm.querySelector(".pm-title");
    code = pm.querySelector(".pm-code");
    kicker = pm.querySelector(".pm-kicker");
    waBtn = pm.querySelector(".pm-wa");
    bookBtn = pm.querySelector(".pm-book");

    pm.querySelector(".pm-close").addEventListener("click", close);
    pm.addEventListener("click", function (e) { if (e.target === pm) close(); });
    bookBtn.addEventListener("click", function () { close(); });
    document.addEventListener("keydown", function (e) {
      if (!pm || pm.hidden) return;
      if (e.key === "Escape") close();
    });
    return pm;
  }

  function open(card) {
    ensure();
    var slug = card.getAttribute("data-poster");
    var name = card.getAttribute("data-name") || "";
    var tcode = card.getAttribute("data-code") || "";
    var cat = card.getAttribute("data-cat") || "";

    lastFocus = document.activeElement;
    img.src = "posters/" + slug + ".webp";
    img.alt = name ? "بوستر " + name : "بوستر تحليل";
    title.textContent = name;
    code.textContent = tcode;
    code.hidden = !tcode;
    kicker.textContent = cat || "تحاليل";
    kicker.hidden = !cat;
    waBtn.setAttribute("href", waHref(name, tcode));

    pm.hidden = false;
    requestAnimationFrame(function () { pm.classList.add("open"); });
    document.body.classList.add("pm-lock");
    pm.querySelector(".pm-close").focus();
  }

  function close() {
    if (!pm) return;
    pm.classList.remove("open");
    pm.hidden = true;
    document.body.classList.remove("pm-lock");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener("click", function (e) {
    var card = e.target.closest && e.target.closest(".test-card[data-poster]");
    if (!card) return;
    if (e.target.closest("a")) return; // سيبل زر واتساب الداخلي شغال
    open(card);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var card = document.activeElement;
    if (!card || !card.classList || !card.classList.contains("has-poster")) return;
    e.preventDefault();
    open(card);
  });
})();
