/* ============================================================
   Clinic Lab — إعدادات الموقع + الاتصال بلوحة التحكم
   عدّل القيم الافتراضية هنا، وأي تغيير من لوحة التحكم بياخد الأولوية.
   ============================================================ */
window.LAB_BACKEND = {
  url: "https://hebarrpzfgisholrropa.supabase.co",
  key: "sb_publishable_zs0HBejlcdOvXVu9WU_fbA_4MPKqXyA",
  domain: "cliniclab.app"
};

window.LAB_CONFIG = {
  name: "Clinic Lab",
  nameAr: "معمل كلينك لاب",
  subline: "للتحاليل الطبية وأبحاث الدم والمناعة",
  slogan: "صحة أفضل… لحياة أجمل",
  tagline: "الصف — أمام صيدلية د خيري",
  description: "معمل كلينك لاب للتحاليل الطبية في الصف: تحاليل الدم والكيمياء والهرمونات والفيتامينات والمناعة والفيروسات، مع سحب عينات من المنزل وحجز على واتساب.",
  logoMark: "logo-mark.webp",
  logoFull: "logo-full.webp",
  whatsappPrimary: "201152777410",
  whatsappSecondary: "201141327446",
  phonePrimary: "01152777410",
  phoneSecondary: "01141327446",
  address: "الصف، محافظة الجيزة — أمام صيدلية د خيري",
  mapQuery: "Clinic Lab معمل كلينك لاب الصف أمام صيدلية د خيري",
  hours: [],
  heroTitle: "اطمن على صحتك بنتيجة دقيقة وسريعة.",
  heroSub: "تحاليل الدم والكيمياء والهرمونات والفيتامينات والمناعة والفيروسات، بأجهزة حديثة وفريق متخصص. احجز في دقيقة على واتساب، أو اطلب سحب العينة من البيت.",
  aboutText: "في قلب الصف، أمام صيدلية د خيري، معمل كلينك لاب بيقدم تحاليل الدم والكيمياء والهرمونات والفيتامينات والمناعة والفيروسات، وتحاليل الحمل والأورام والميكروبيولوجي. من أول سحب العينة لحد تسليم النتيجة، كل خطوة معمولة بهدوء ودقة.",
  notice: { active: false, type: "discount", text: "" },
  whatsappDefaultText: "السلام عليكم، عايز أستفسر عن التحاليل والحجز في معمل كلينك لاب.",
  homeVisitText: "السلام عليكم، عايز أطلب سحب عينة من البيت من معمل كلينك لاب.",
  priceAskText: "السلام عليكم، عايز أعرف سعر تحليل",
  noticeFooter: "الأسعار والمواعيد وصور المعمل هتُضاف قريبًا. للاستفسار: واتساب."
};

/* أقسام التحاليل — متاحة للوحة التحكم حتى لو data.js مش محمّل */
window.LAB_DATA = window.LAB_DATA || { categories: [
  { id: "blood", name: "الدم", icon: "drop" },
  { id: "chem", name: "الكيمياء والسكر", icon: "flask" },
  { id: "hormones", name: "الهرمونات والغدة", icon: "pulse" },
  { id: "vitamins", name: "الفيتامينات والمعادن", icon: "sun" },
  { id: "immunity", name: "المناعة والفيروسات", icon: "shield" },
  { id: "tumors", name: "الأورام", icon: "ribbon" },
  { id: "micro", name: "الميكروبيولوجي", icon: "micro" },
  { id: "pregnancy", name: "الحمل والخصوبة", icon: "heart" }
], tests: [] };

/* ---------- تحميل المحتوى من لوحة التحكم ---------- */
(function () {
  "use strict";
  var B = window.LAB_BACKEND, C = window.LAB_CONFIG;
  if (!B || !B.url) return;
  var H = { apikey: B.key, Authorization: "Bearer " + B.key };

  function digits(n) { return String(n || "").replace(/\D/g, ""); }
  function waLink(text, which) {
    var num = digits(which === "secondary" ? C.whatsappSecondary : C.whatsappPrimary);
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(text || C.whatsappDefaultText);
  }

  function paint() {
    document.title = C.name + " | " + C.nameAr + " — " + C.tagline;
    var map = { name: C.name, nameAr: C.nameAr, tagline: C.tagline, slogan: C.slogan, address: C.address, subline: C.subline };
    document.querySelectorAll("[data-cfg]").forEach(function (el) {
      var k = el.getAttribute("data-cfg");
      if (map[k]) el.textContent = map[k];
    });
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      var kind = a.getAttribute("data-wa-text") || "default";
      var text = C.whatsappDefaultText;
      if (kind === "home") text = C.homeVisitText;
      if (kind === "price") text = C.priceAskText + ".";
      if (kind === "package") text = "السلام عليكم، عايز أعرف الباقة المناسبة لاحتياجي في معمل كلينك لاب.";
      a.setAttribute("href", waLink(text, a.getAttribute("data-wa") || "primary"));
      a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener");
    });
    var h1 = document.getElementById("heroTitle");
    if (h1 && C.heroTitle) {
      var ht = C.heroTitle;
      if (ht.indexOf("|") > -1) {
        var pp = ht.split("|");
        h1.innerHTML = pp[0] + "<br><span class=\"grad\">" + pp[1] + "</span>";
      } else {
        h1.innerHTML = ht.replace(/(بنتيجة دقيقة)/, '<span class="grad">$1</span>');
      }
    }
    var lede = document.querySelector(".hero .lede");
    if (lede && C.heroSub) lede.textContent = C.heroSub;
    var about = document.querySelector(".about-copy > p");
    if (about && C.aboutText) about.textContent = C.aboutText;
    if (C.logoData) {
      document.querySelectorAll(".brand-tile img, .result-mark").forEach(function (i) { i.src = C.logoData; });
    }
    var nums = document.querySelectorAll(".contact-line .cl-body strong");
    if (nums[0] && C.phonePrimary) nums[0].textContent = C.phonePrimary;
    if (nums[1] && C.phoneSecondary) nums[1].textContent = C.phoneSecondary;
    var fnums = document.querySelectorAll(".footer-contact a");
    if (fnums[0] && C.phonePrimary) fnums[0].textContent = C.phonePrimary;
    if (fnums[1] && C.phoneSecondary) fnums[1].textContent = C.phoneSecondary;
    var mapQ = document.getElementById("mapLink"), mapB = document.getElementById("mapBtn");
    var mUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.mapQuery || C.address);
    if (mapQ) mapQ.href = mUrl; if (mapB) mapB.href = mUrl;
    paintNotice();
  }

  function paintNotice() {
    var n = C.notice || {};
    if (!document.getElementById("cl-notice-css")) {
      var st = document.createElement("style");
      st.id = "cl-notice-css";
      st.textContent = ".cl-notice{position:relative;z-index:120;display:flex;align-items:center;gap:10px;justify-content:center;padding:11px 44px;font-family:Almarai,system-ui,sans-serif;font-weight:800;font-size:.9rem;line-height:1.5;text-align:center}" +
        ".cl-notice.is-discount{background:linear-gradient(135deg,#0FB5AE,#0B7C86);color:#fff}" +
        ".cl-notice.is-closed{background:linear-gradient(135deg,#D8323C,#9E1F28);color:#fff}" +
        ".cln-dot{width:9px;height:9px;border-radius:50%;background:currentColor;opacity:.85;flex:none;box-shadow:0 0 0 4px rgba(255,255,255,.18)}" +
        ".cln-x{position:absolute;inset-inline-start:12px;background:transparent;border:0;color:inherit;font-size:1.4rem;line-height:1;cursor:pointer;opacity:.8;padding:0}" +
        "@media(max-width:640px){.cl-notice{font-size:.82rem;padding:10px 40px}}";
      document.head.appendChild(st);
    }
    var bar = document.getElementById("cl-notice");
    if (!n.active || !n.text) { if (bar) bar.remove(); return; }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "cl-notice";
      bar.className = "cl-notice";
      document.body.insertBefore(bar, document.body.firstChild);
    }
    bar.className = "cl-notice " + (n.type === "closed" ? "is-closed" : "is-discount");
    bar.innerHTML = '<span class="cln-dot"></span><span class="cln-txt"></span>' +
      '<button class="cln-x" aria-label="إغلاق التنبيه">×</button>';
    bar.querySelector(".cln-txt").textContent = n.text;
    bar.querySelector(".cln-x").addEventListener("click", function () { bar.remove(); });
  }

  function escAttr(v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function paintTests(tests) {
    var grid = document.getElementById("testsGrid");
    if (!grid || !tests.length) return;
    var cats = {};
    (window.LAB_DATA && window.LAB_DATA.categories || []).forEach(function (c) { cats[c.id] = c; });
    grid.innerHTML = tests.map(function (t) {
      var cat = cats[t.cat] || { name: "", icon: "flask" };
      var msg = C.priceAskText + ": " + t.name + (t.code ? " (" + t.code + ")" : "") + ".";
      var poster = (window.posterFor ? window.posterFor(t) : null);
      var shot = poster
        ? '<div class="tc-shot"><img src="posters/' + poster + '-t.webp" alt="بوستر ' + escAttr(t.name) + '" loading="lazy" decoding="async" width="540" height="540"><span class="tc-shot-tag"><svg class="ico" aria-hidden="true"><use href="#i-search"></use></svg> شوف البوستر</span></div>'
        : "";
      return '<article class="test-card in' + (poster ? " has-poster" : "") + '"' +
        (poster
          ? ' data-poster="' + poster + '" data-name="' + escAttr(t.name) + '" data-code="' + escAttr(t.code || "") + '" data-cat="' + escAttr(cat.name) + '" tabindex="0" role="button" aria-label="' + escAttr(t.name) + ' — شوف البوستر والتفاصيل"'
          : "") + ">" +
        shot +
        '<div class="tc-top"><span class="tc-ico"><svg class="ico" aria-hidden="true"><use href="#i-' + cat.icon + '"></use></svg></span><div>' +
        '<div class="tc-name">' + t.name + "</div>" +
        (t.code ? '<span class="tc-code">' + t.code + "</span>" : "") +
        '</div></div><div class="tc-meta"><span class="tc-cat">' + cat.name + "</span>" +
        '<a class="tc-ask" href="' + waLink(msg) + '" target="_blank" rel="noopener">اسأل عن السعر</a></div></article>';
    }).join("");
    if (window.LAB_DATA) window.LAB_DATA.tests = tests;
    var empty = document.getElementById("testsEmpty");
    if (empty) empty.hidden = tests.length > 0;
  }

  function apply(data) {
    if (!data) return;
    Object.keys(data).forEach(function (k) {
      if (data[k] !== undefined && data[k] !== null && data[k] !== "") C[k] = data[k];
    });
  }

  function load() {
    fetch(B.url + "/rest/v1/cliniclab_settings?select=data&id=eq.1", { headers: H })
      .then(function (r) { return r.json(); })
      .then(function (rows) { if (rows && rows[0] && rows[0].data) apply(rows[0].data); })
      .catch(function () {})
      .then(function () {
        paint();
        return fetch(B.url + "/rest/v1/cliniclab_tests?select=name,code,cat&order=sort.asc", { headers: H });
      })
      .then(function (r) { return r.json(); })
      .then(function (rows) { if (Array.isArray(rows) && rows.length) paintTests(rows); })
      .catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(load, 60); });
  else setTimeout(load, 60);
})();
