/* ============================================================
   Clinic Lab — سلوك الموقع
   ============================================================ */
(function () {
  "use strict";

  var CFG = window.LAB_CONFIG || {};
  var DATA = window.LAB_DATA || { categories: [], tests: [] };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- أدوات ---------- */
  function digits(n) { return String(n || "").replace(/\D/g, ""); }

  function waNumber(which) {
    if (which === "secondary") return digits(CFG.whatsappSecondary || CFG.whatsappPrimary);
    return digits(CFG.whatsappPrimary);
  }

  function waLink(text, which) {
    return "https://wa.me/" + waNumber(which) + "?text=" + encodeURIComponent(text || CFG.whatsappDefaultText || "");
  }

  function openWa(text, which) {
    var url = waLink(text, which);
    var w = window.open(url, "_blank", "noopener");
    if (!w) window.location.href = url;
  }

  function catName(id) {
    for (var i = 0; i < DATA.categories.length; i++) if (DATA.categories[i].id === id) return DATA.categories[i].name;
    return "";
  }

  function icon(id) {
    return '<svg class="ico" aria-hidden="true"><use href="#i-' + id + '"></use></svg>';
  }

  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function niceDate(v) {
    if (!v) return "";
    var parts = String(v).split("-");
    if (parts.length !== 3) return v;
    return parts[2] + "/" + parts[1] + "/" + parts[0];
  }

  /* ---------- تطبيق الإعدادات على الصفحة ---------- */
  function applyConfig() {
    document.title = (CFG.name || "Clinic Lab") + " | " + (CFG.nameAr || "") + " — " + (CFG.tagline || "");
    $$("[data-cfg]").forEach(function (el) {
      var key = el.getAttribute("data-cfg");
      if (CFG[key]) el.textContent = CFG[key];
    });

    // كل روابط الواتساب
    $$("[data-wa]").forEach(function (a) {
      var which = a.getAttribute("data-wa") || "primary";
      var kind = a.getAttribute("data-wa-text") || "default";
      var text = CFG.whatsappDefaultText;
      if (kind === "home") text = CFG.homeVisitText || text;
      if (kind === "price") text = (CFG.priceAskText || "السلام عليكم، عايز أعرف سعر تحليل") + ".";
      if (kind === "package") text = "السلام عليكم، عايز أعرف الباقة المناسبة لاحتياجي في معمل كلينك لاب.";
      a.setAttribute("href", waLink(text, which));
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    });

    // الخريطة
    var mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CFG.mapQuery || CFG.address || "Clinic Lab");
    ["mapLink", "mapBtn"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.setAttribute("href", mapUrl);
    });

    // المواعيد (تظهر بس لو متوفرة في الإعدادات)
    if (CFG.hours && CFG.hours.length) {
      var line = document.getElementById("hoursLine");
      var txt = document.getElementById("hoursText");
      if (line && txt) {
        txt.textContent = CFG.hours.map(function (h) { return h.days + ": " + h.time; }).join(" · ");
        line.hidden = false;
      }
    }

    // ملاحظة البيانات الناقصة
    if (CFG.notice) {
      var note = document.getElementById("footerNotice");
      if (note) { note.textContent = CFG.notice; note.hidden = false; }
    }

    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ---------- قسم التحاليل ---------- */
  var state = { cat: "all", q: "" };

  function renderChips() {
    var wrap = document.getElementById("catChips");
    if (!wrap) return;
    var all = '<button class="chip-btn" role="tab" data-cat="all" aria-selected="true">كل التحاليل</button>';
    wrap.innerHTML = all + DATA.categories.map(function (c) {
      return '<button class="chip-btn" role="tab" data-cat="' + c.id + '" aria-selected="false">' + c.name + "</button>";
    }).join("");
  }

  function renderStrip() {
    var wrap = document.getElementById("catStrip");
    if (!wrap) return;
    wrap.innerHTML = DATA.categories.map(function (c) {
      var n = DATA.tests.filter(function (t) { return t.cat === c.id; }).length;
      return '<button class="cat-card" type="button" data-cat="' + c.id + '"><span class="cc-ico">' + icon(c.icon) +
        "</span><div><strong>" + c.name + "</strong><span>" + n + " تحليل</span></div></button>";
    }).join("");
  }

  function matches(t) {
    if (state.cat !== "all" && t.cat !== state.cat) return false;
    if (!state.q) return true;
    var hay = (t.name + " " + (t.code || "") + " " + catName(t.cat)).toLowerCase();
    return hay.indexOf(state.q.toLowerCase()) !== -1;
  }

  function renderTests() {
    var grid = document.getElementById("testsGrid");
    var empty = document.getElementById("testsEmpty");
    if (!grid) return;
    var list = DATA.tests.filter(matches);
    grid.innerHTML = list.map(function (t) {
      var msg = (CFG.priceAskText || "السلام عليكم، عايز أعرف سعر تحليل") + ": " + t.name + (t.code ? " (" + t.code + ")" : "") + ".";
      var poster = (window.posterFor ? window.posterFor(t) : null);
      var shot = poster
        ? '<div class="tc-shot"><img src="posters/' + poster + '-t.webp" alt="بوستر ' + esc(t.name) + '" loading="lazy" decoding="async" width="540" height="540"><span class="tc-shot-tag">' + icon("search") + " شوف البوستر</span></div>"
        : "";
      return '<article class="test-card' + (poster ? " has-poster" : "") + '"' +
        (poster
          ? ' data-poster="' + poster + '" data-name="' + esc(t.name) + '" data-code="' + esc(t.code || "") + '" data-cat="' + esc(catName(t.cat)) + '" tabindex="0" role="button" aria-label="' + esc(t.name) + ' — شوف البوستر والتفاصيل"'
          : "") + ">" +
        shot +
        '<div class="tc-top"><span class="tc-ico">' + icon(catIcon(t.cat)) + "</span><div>" +
        '<div class="tc-name">' + t.name + "</div>" +
        (t.code ? '<span class="tc-code">' + t.code + "</span>" : "") +
        "</div></div>" +
        '<div class="tc-meta"><span class="tc-cat">' + catName(t.cat) + "</span>" +
        '<a class="tc-ask" href="' + waLink(msg) + '" target="_blank" rel="noopener">' + icon("wa") + " اسأل عن السعر</a>" +
        "</div></article>";
    }).join("");
    if (empty) empty.hidden = list.length > 0;
    revealNow(grid);
  }

  function catIcon(id) {
    for (var i = 0; i < DATA.categories.length; i++) if (DATA.categories[i].id === id) return DATA.categories[i].icon;
    return "flask";
  }

  function bindTests() {
    var chips = document.getElementById("catChips");
    if (chips) chips.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]");
      if (!b) return;
      state.cat = b.getAttribute("data-cat");
      $$("[data-cat]", chips).forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
      renderTests();
    });

    var strip = document.getElementById("catStrip");
    if (strip) strip.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]");
      if (!b) return;
      state.cat = b.getAttribute("data-cat");
      var chips = document.getElementById("catChips");
      if (chips) $$("[data-cat]", chips).forEach(function (x) {
        x.setAttribute("aria-selected", x.getAttribute("data-cat") === state.cat ? "true" : "false");
      });
      renderTests();
      var t = document.getElementById("tests");
      if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    var search = document.getElementById("testSearch");
    if (search) search.addEventListener("input", function () {
      state.q = this.value.trim();
      renderTests();
    });
  }

  /* ---------- نموذج الحجز ---------- */
  function fillTestOptions() {
    var sel = document.getElementById("bookTest");
    if (!sel) return;
    var groups = DATA.categories.map(function (c) {
      var opts = DATA.tests.filter(function (t) { return t.cat === c.id; })
        .map(function (t) { return '<option value="' + t.name + (t.code ? " (" + t.code + ")" : "") + '">' + t.name + "</option>"; }).join("");
      return opts ? '<optgroup label="' + c.name + '">' + opts + "</optgroup>" : "";
    }).join("");
    sel.innerHTML = '<option value="استشارة / مش متأكد">مش متأكد — رشحولي</option>' +
      '<option value="باقة فحص">باقة فحص</option>' + groups;
  }

  function validPhone(v) {
    var d = digits(v);
    if (d.indexOf("20") === 0) d = "0" + d.slice(2);
    return /^01[0125]\d{8}$/.test(d);
  }

  function showError(id, msg) {
    var el = document.getElementById(id);
    if (!el) return;
    if (!msg) { el.hidden = true; el.textContent = ""; return; }
    el.hidden = false; el.textContent = msg;
  }

  function bindBooking() {
    var form = document.getElementById("bookingForm");
    if (!form) return;
    var mode = document.getElementById("bookMode");
    var addr = document.getElementById("addressField");
    if (mode && addr) {
      var sync = function () { addr.hidden = mode.value !== "سحب من المنزل"; };
      mode.addEventListener("change", sync); sync();
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var name = (f.name.value || "").trim();
      var phone = (f.phone.value || "").trim();
      if (name.length < 3) return showError("bookError", "اكتب اسمك بالكامل من فضلك.");
      if (!validPhone(phone)) return showError("bookError", "رقم الموبايل مش مظبوط. اكتبه بالشكل: 01xxxxxxxxx");
      if (!f.date.value) return showError("bookError", "اختار اليوم اللي يناسبك.");
      if (f.mode.value === "سحب من المنزل" && (f.address.value || "").trim().length < 6)
        return showError("bookError", "اكتب عنوان واضح لسحب العينة من المنزل.");
      showError("bookError", "");

      var lines = [
        "السلام عليكم، عايز أحجز في معمل كلينك لاب.",
        "الاسم: " + name,
        "الموبايل: " + phone,
        "نوع الحجز: " + f.mode.value,
        "التحليل / القسم: " + f.test.value,
        "اليوم: " + niceDate(f.date.value),
        "الفترة: " + f.slot.value
      ];
      if (f.mode.value === "سحب من المنزل") lines.push("العنوان: " + f.address.value.trim());
      if ((f.notes.value || "").trim()) lines.push("ملاحظات: " + f.notes.value.trim());
      lines.push("(الحجز من موقع Clinic Lab)");
      openWa(lines.join("\n"));
    });
  }

  function bindResult() {
    var form = document.getElementById("resultForm");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var name = (f.name.value || "").trim();
      var phone = (f.phone.value || "").trim();
      if (name.length < 3) return showError("resultError", "اكتب الاسم اللي حجزت بيه.");
      if (!validPhone(phone)) return showError("resultError", "رقم الموبايل مش مظبوط. اكتبه بالشكل: 01xxxxxxxxx");
      showError("resultError", "");
      var lines = [
        "السلام عليكم، عايز أستعلم عن نتيجة تحاليل.",
        "الاسم: " + name,
        "الموبايل: " + phone
      ];
      if (f.date.value) lines.push("تاريخ الزيارة: " + niceDate(f.date.value));
      lines.push("(استعلام من موقع Clinic Lab)");
      openWa(lines.join("\n"));
    });
  }

  /* ---------- الهيدر والقائمة ---------- */
  function bindNav() {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("primaryNav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.addEventListener("click", function (e) {
        if (e.target.closest("a")) {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    var header = document.querySelector(".site-header");
    var onScroll = function () {
      if (!header) return;
      header.classList.toggle("is-stuck", window.scrollY > 8);
      var links = $$("#primaryNav a");
      var y = window.scrollY + 120;
      var current = null;
      links.forEach(function (a) {
        var target = document.querySelector(a.getAttribute("href"));
        if (target && target.offsetTop <= y) current = a;
      });
      links.forEach(function (a) { a.classList.toggle("active", a === current); });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    $$("[data-scroll]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var t = document.querySelector(a.getAttribute("href"));
        if (!t) return;
        e.preventDefault();
        t.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* ---------- الظهور بالتمرير ---------- */
  var io = null;
  function revealNow(scope) {
    var els = $$("[data-reveal], .test-card", scope || document);
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    els.forEach(function (el, i) {
      if (el.classList.contains("in")) return;
      el.style.transitionDelay = Math.min(i * 45, 260) + "ms";
      io.observe(el);
    });
  }

  /* ---------- تشغيل ---------- */
  function init() {
    applyConfig();
    renderChips();
    renderStrip();
    fillTestOptions();
    renderTests();
    bindTests();
    bindBooking();
    bindResult();
    bindNav();
    revealNow(document);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
