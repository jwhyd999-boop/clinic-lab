/* ============================================================
   قائمة التحاليل — زي ما وصلت من المعمل
   مفيش أسعار: كل تحليل جنبه «اسأل عن السعر» بيفتح واتساب
   برسالة فيها اسم التحليل.
   لإضافة تحليل: زوّد سطر { name: "اسم التحليل", code: "EN", cat: "blood" }
   ============================================================ */
window.LAB_DATA = {
  categories: [
    { id: "blood",     name: "الدم",                 icon: "drop",   desc: "صورة دم كاملة، سيولة، ترسيب" },
    { id: "chem",      name: "الكيمياء والسكر",       icon: "flask",  desc: "سكر، وظائف كبد وكلى، دهون" },
    { id: "hormones",  name: "الهرمونات والغدة",      icon: "pulse",  desc: "غدة درقية وهرمونات" },
    { id: "vitamins",  name: "الفيتامينات والمعادن",  icon: "sun",    desc: "فيتامين د، ب١٢، حديد، فيريتين" },
    { id: "immunity",  name: "المناعة والفيروسات",    icon: "shield", desc: "CRP، فيروسات كبد، حساسية" },
    { id: "tumors",    name: "الأورام",               icon: "ribbon", desc: "PSA ودلالات الأورام" },
    { id: "micro",     name: "الميكروبيولوجي",        icon: "micro",  desc: "بول، براز، مزارع، مسحات" },
    { id: "pregnancy", name: "الحمل والخصوبة",        icon: "heart",  desc: "تحليل حمل" }
  ],

  tests: [
    { name: "صورة دم كاملة",        code: "CBC",        cat: "blood" },
    { name: "سيولة الدم",           code: "PT / INR",   cat: "blood" },
    { name: "سرعة الترسيب",         code: "ESR",        cat: "blood" },

    { name: "سكر صايم",             code: "FBS",        cat: "chem" },
    { name: "سكر فاطر",             code: "RBS",        cat: "chem" },
    { name: "سكر تراكمي",           code: "HbA1c",      cat: "chem" },
    { name: "وظائف كبد",            code: "Liver",      cat: "chem" },
    { name: "وظائف كلى",            code: "Kidney",     cat: "chem" },
    { name: "دهون كاملة",           code: "Lipid",      cat: "chem" },

    { name: "غدة درقية",            code: "TSH / T3 / T4", cat: "hormones" },
    { name: "هرمونات",              code: "Hormones",   cat: "hormones" },

    { name: "فيتامين د",            code: "Vitamin D",  cat: "vitamins" },
    { name: "فيتامين ب١٢",          code: "Vitamin B12", cat: "vitamins" },
    { name: "حديد",                 code: "Iron",       cat: "vitamins" },
    { name: "فيريتين",              code: "Ferritin",   cat: "vitamins" },

    { name: "بروتين سي التفاعلي",   code: "CRP",        cat: "immunity" },
    { name: "فيروس كبد B",          code: "HBV",        cat: "immunity" },
    { name: "فيروس كبد C",          code: "HCV",        cat: "immunity" },
    { name: "حساسية",               code: "Allergy",    cat: "immunity" },

    { name: "دلالات أورام",         code: "Tumor Markers", cat: "tumors" },
    { name: "تحليل البروستاتا",     code: "PSA",        cat: "tumors" },

    { name: "تحليل بول",            code: "Urine",      cat: "micro" },
    { name: "تحليل براز",           code: "Stool",      cat: "micro" },
    { name: "مزرعة بول",            code: "Urine Culture", cat: "micro" },
    { name: "مسحات",                code: "Swabs",      cat: "micro" },

    { name: "تحليل حمل",            code: "Pregnancy",  cat: "pregnancy" }
  ]
};

/* ============================================================
   بوسترات التحاليل — كل تحليل ليه بوستر واحد، واللي ملهاش بوستر
   بيفضل نص بس. الملفات في مجلد posters/ (اسم البوستر + -t للمصغّر).
   ============================================================ */
window.LAB_POSTERS = {
  byCode: {
    "CBC": "cbc",
    "PT / INR": "ptinr",
    "ESR": "esr",
    "FBS": "sugar",
    "RBS": "sugar",
    "HBA1C": "hba1c",
    "LIVER": "liver",
    "KIDNEY": "kidney",
    "LIPID": "lipids",
    "TSH / T3 / T4": "thyroid",
    "HORMONES": "hormones",
    "VITAMIN D": "vitd",
    "VITAMIN B12": "b12",
    "IRON": "iron",
    "FERRITIN": "iron",
    "CRP": "crp",
    "HBV": "hepatitis",
    "HCV": "hepatitis",
    "URINE": "urine",
    "STOOL": "stool",
    "URINE CULTURE": "uculture",
    "SWABS": "swabs",
    "PREGNANCY": "pregnancy"
  },
  // لو التحليل اتضاف من لوحة التحكم من غير كود، بنطابقه بالاسم
  byName: [
    [/تراكمي|hba1c/i, "hba1c"],
    [/مزرعة|culture/i, "uculture"],
    [/فيروس|كبد\s*[bc]|hepatitis|hbv|hcv/i, "hepatitis"],
    [/فيتامين\s*د|vitamin\s*d/i, "vitd"],
    [/ب\s*[١1]٢|b\s*12/i, "b12"],
    [/فيريتين|ferritin|حديد|iron/i, "iron"],
    [/كبد|liver/i, "liver"],
    [/كل[ويى]|kidney|renal/i, "kidney"],
    [/دهون|كوليسترول|lipid|cholesterol/i, "lipids"],
    [/غدة|درقي|tsh|thyroid/i, "thyroid"],
    [/هرمون|hormone/i, "hormones"],
    [/ترسيب|esr/i, "esr"],
    [/سيولة|\bpt\b|inr/i, "ptinr"],
    [/crp|تفاعلي/i, "crp"],
    [/براز|stool/i, "stool"],
    [/بول|urine/i, "urine"],
    [/مسحة|مسحات|swab/i, "swabs"],
    [/حمل|pregnan|hcg/i, "pregnancy"],
    [/سكر|sugar|fbs|rbs|glucose/i, "sugar"],
    [/صورة دم|دم كاملة|cbc|complete blood/i, "cbc"]
  ]
};

// بيرجّع اسم ملف البوستر للتحليل، أو null لو ملهوش بوستر
window.posterFor = function (test) {
  var map = window.LAB_POSTERS;
  if (!map || !test) return null;
  var code = String(test.code || "").toUpperCase().replace(/\s*\/\s*/g, " / ").replace(/\s+/g, " ").trim();
  if (code && map.byCode[code]) return map.byCode[code];
  var name = String(test.name || "");
  for (var i = 0; i < map.byName.length; i++) {
    if (map.byName[i][0].test(name)) return map.byName[i][1];
  }
  return null;
};
