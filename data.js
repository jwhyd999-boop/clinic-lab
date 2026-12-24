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
    { name: "صورة دم كاملة", code: "CBC", cat: "blood" },
    { name: "سيولة الدم", code: "PT / INR", cat: "blood" },
    { name: "سرعة الترسيب", code: "ESR", cat: "blood" },
    { name: "فصيلة الدم", code: "ABO & Rh", cat: "blood" },
    { name: "الهيموجلوبين الكهربائي", code: "Hb Electrophoresis", cat: "blood" },
    { name: "سكر صايم", code: "FBS", cat: "chem" },
    { name: "سكر فاطر", code: "RBS", cat: "chem" },
    { name: "سكر تراكمي", code: "HbA1c", cat: "chem" },
    { name: "وظائف كبد", code: "Liver", cat: "chem" },
    { name: "وظائف كلى", code: "Kidney", cat: "chem" },
    { name: "دهون كاملة", code: "Lipid", cat: "chem" },
    { name: "حمض اليوريك", code: "Uric Acid", cat: "chem" },
    { name: "الزلال الدقيق", code: "Microalbumin", cat: "chem" },
    { name: "غدة درقية", code: "TSH / T3 / T4", cat: "hormones" },
    { name: "هرمونات", code: "Hormones", cat: "hormones" },
    { name: "هرمون التستوستيرون", code: "Testosterone", cat: "hormones" },
    { name: "فيتامين د", code: "Vitamin D", cat: "vitamins" },
    { name: "فيتامين ب١٢", code: "Vitamin B12", cat: "vitamins" },
    { name: "حديد", code: "Iron", cat: "vitamins" },
    { name: "فيريتين", code: "Ferritin", cat: "vitamins" },
    { name: "الكالسيوم والماغنيسيوم", code: "Calcium & Mg", cat: "vitamins" },
    { name: "بروتين سي التفاعلي", code: "CRP", cat: "immunity" },
    { name: "فيروس كبد B", code: "HBV", cat: "immunity" },
    { name: "فيروس كبد C", code: "HCV", cat: "immunity" },
    { name: "حساسية", code: "Allergy", cat: "immunity" },
    { name: "الروماتيزم", code: "RF & ASO", cat: "immunity" },
    { name: "الحصبة الألمانية", code: "Rubella", cat: "immunity" },
    { name: "دلالات أورام", code: "Tumor Markers", cat: "tumors" },
    { name: "تحليل البروستاتا", code: "PSA", cat: "tumors" },
    { name: "تحليل بول", code: "Urine", cat: "micro" },
    { name: "تحليل براز", code: "Stool", cat: "micro" },
    { name: "مزرعة بول", code: "Urine Culture", cat: "micro" },
    { name: "مسحات", code: "Swabs", cat: "micro" },
    { name: "جرثومة المعدة", code: "H. pylori", cat: "micro" },
    { name: "تحليل حمل", code: "Pregnancy", cat: "pregnancy" },
    { name: "تحليل السائل المنوي", code: "Semen Analysis", cat: "pregnancy" }
  ]
};

/* ============================================================
   بوسترات التحاليل — كل تحليل ليه بوستر واحد، واللي ملهاش بوستر
   بيفضل نص بس. الملفات في مجلد posters/ (اسم البوستر + -t للمصغّر).
   ============================================================ */
window.LAB_POSTERS = {
  byCode: {
    "CBC": "cbc-v2",
    "PT / INR": "ptinr-v2",
    "ESR": "esr-v2",
    "ABO & RH": "bloodgroup",
    "HB ELECTROPHORESIS": "hbelectro",
    "FBS": "sugar-v2",
    "RBS": "sugar-v2",
    "HBA1C": "hba1c-v2",
    "LIVER": "liver-v2",
    "KIDNEY": "kidney-v2",
    "LIPID": "lipids-v2",
    "URIC ACID": "uricacid",
    "MICROALBUMIN": "microalbumin",
    "TSH / T3 / T4": "thyroid-v2",
    "HORMONES": "hormones-v2",
    "TESTOSTERONE": "testosterone",
    "VITAMIN D": "vitd-v2",
    "VITAMIN B12": "b12-v2",
    "IRON": "iron-v2",
    "FERRITIN": "iron-v2",
    "CALCIUM & MG": "calcium",
    "CRP": "crp-v2",
    "HBV": "hepatitis-v2",
    "HCV": "hepatitis-v2",
    "ALLERGY": "allergy-v2",
    "RF & ASO": "rheum-v2",
    "RUBELLA": "rubella",
    "TUMOR MARKERS": "tumor-markers-v2",
    "PSA": "psa-v2",
    "URINE": "urine-v2",
    "STOOL": "stool-v2",
    "URINE CULTURE": "uculture-v2",
    "SWABS": "swabs-v2",
    "H. PYLORI": "hpylori",
    "PREGNANCY": "pregnancy-v2",
    "SEMEN ANALYSIS": "semen"
  },
  byName: [
    [/يوريك|uric/i, "uricacid"],
    [/كالسيوم|ماغنيسيوم|calcium|magnesium/i, "calcium"],
    [/ألبومين|الزلال|microalbumin|albumin/i, "microalbumin"],
    [/جرثومة|بكتيريا المعدة|pylori/i, "hpylori"],
    [/روماتيزم|روماتويد|\brf\b|aso/i, "rheum-v2"],
    [/حصبة|حصبه|rubella/i, "rubella"],
    [/تستوستيرون|testosterone/i, "testosterone"],
    [/هيموجلوبين|هيموغلوبين|الکترو|الكهربائي|electrophoresis|\bhb\b/i, "hbelectro"],
    [/سائل منوي|منوي|semen/i, "semen"],
    [/فصيلة|abo|\brh\b/i, "bloodgroup"],
    [/تراكمي|hba1c/i, "hba1c-v2"],
    [/مزرعة|culture/i, "uculture-v2"],
    [/فيروس|كبد\s*[bc]|hepatitis|hbv|hcv/i, "hepatitis-v2"],
    [/فيتامين\s*د|vitamin\s*d/i, "vitd-v2"],
    [/ب\s*[١1]٢|b\s*12/i, "b12-v2"],
    [/فيريتين|ferritin|حديد|iron/i, "iron-v2"],
    [/كبد|liver/i, "liver-v2"],
    [/كل[ويى]|kidney|renal/i, "kidney-v2"],
    [/دهون|كوليسترول|lipid|cholesterol/i, "lipids-v2"],
    [/غدة|درقي|tsh|thyroid/i, "thyroid-v2"],
    [/هرمون|hormone/i, "hormones-v2"],
    [/ترسيب|esr/i, "esr-v2"],
    [/سيولة|\bpt\b|inr/i, "ptinr-v2"],
    [/crp|تفاعلي/i, "crp-v2"],
    [/براز|stool/i, "stool-v2"],
    [/بول|urine/i, "urine-v2"],
    [/مسحة|مسحات|swab/i, "swabs-v2"],
    [/psa|بروستاتا|prostate/i, "psa-v2"],
    [/أورام|اورام|دلالات|tumor|marker/i, "tumor-markers-v2"],
    [/حساسية|allerg/i, "allergy-v2"],
    [/حمل|pregnan|hcg/i, "pregnancy-v2"],
    [/سكر|sugar|fbs|rbs|glucose/i, "sugar-v2"],
    [/صورة دم|دم كاملة|cbc|complete blood/i, "cbc-v2"]
  ]
};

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
