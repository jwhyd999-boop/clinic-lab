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
