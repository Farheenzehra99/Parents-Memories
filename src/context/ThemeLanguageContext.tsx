"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Theme = "light" | "dark";
export type Language = "en" | "ur";

export interface Translations {
  nav: {
    brand: string;
    album: string;
    wisdom: string;
    prayers: string;
    tributes: string;
    guide: string;
    share: string;
  };
  hero: {
    bismillah: string;
    title: string;
    subtitle: string;
    ammiBadge: string;
    babaBadge: string;
    bio: string;
    quranArabic: string;
    quranTranslation: string;
    quranRef: string;
    shareBtn: string;
    guideBtn: string;
  };
  album: {
    badge: string;
    title: string;
    subtitle: string;
    leftPage: string;
    rightPage: string;
    uploadTitle: string;
    uploadSubtitle: string;
    replaceBtn: string;
    removeBtn: string;
    prevSpread: string;
    nextSpread: string;
    spreadLabel: string;
    ofLabel: string;
    addSpreadBtn: string;
    deleteSpreadBtn: string;
  };
  wisdom: {
    badge: string;
    title: string;
    subtitle: string;
    allTab: string;
    ammiTab: string;
    babaTab: string;
    motherTitle: string;
    fatherTitle: string;
    footerNote: string;
  };
  prayers: {
    badge: string;
    title: string;
    subtitle: string;
    totalLabel: string;
    timesLabel: string;
    allTab: string;
    qulTab: string;
    surahTab: string;
    duroodTab: string;
    recitedCountLabel: string;
    reciteBtn: string;
    translationLabel: string;
  };
  tributes: {
    badge: string;
    title: string;
    subtitle: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    relationLabel: string;
    relationPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    successMsg: string;
    totalLabel: string;
    deleteNote: string;
    deleteTitle: string;
    deleteDesc: string;
    deleteCancel: string;
    deleteConfirm: string;
  };
  footer: {
    quranDua: string;
    duaTranslation: string;
    daughterTribute: string;
    daughterSub: string;
    copyright: string;
    backToTop: string;
  };
  guide: {
    title: string;
    subtitle: string;
    folderLabel: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    closeBtn: string;
    copied: string;
    copy: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    nav: {
      brand: "A Meeting of Memories",
      album: "Photo Album",
      wisdom: "Life Lessons",
      prayers: "Esal-e-Sawab",
      tributes: "Tributes",
      guide: "Photo Guide",
      share: "Share",
    },
    hero: {
      bismillah: "In the name of Allah, the Most Gracious, the Most Merciful",
      title: "A Meeting of Memories",
      subtitle: "Dedicated to Our Beloved Parents — Ammi & Baba",
      ammiBadge: "🌸 Beloved Mother",
      babaBadge: "🌿 Beloved Father",
      bio: "Our parents — whose love, sacrifices and prayers built our home, and whose noble guidance taught us how to live with grace and faith. Their cherished memories will eternally illuminate our hearts.",
      quranArabic: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
      quranTranslation: "My Lord, have mercy upon them both as they raised me when I was small.",
      quranRef: "Surah Al-Isra (17:24)",
      shareBtn: "Share with Family",
      guideBtn: "How to Add Photos?",
    },
    album: {
      badge: "The Memory Album • Protected Two-Sided Diary",
      title: "Our Parents' Photo Album",
      subtitle: "A two-sided 3D leather keepsake album. Relatives may add cherished family photos to empty pages; saved photos are locked against deletion or downloading.",
      leftPage: "Left Page",
      rightPage: "Right Page",
      uploadTitle: "Click to Add Photo",
      uploadSubtitle: "Supports JPG, JPEG, PNG, WEBP",
      replaceBtn: "Replace",
      removeBtn: "Remove",
      prevSpread: "Previous Spread",
      nextSpread: "Next Spread",
      spreadLabel: "Spread",
      ofLabel: "of",
      addSpreadBtn: "+ Add New Spread",
      deleteSpreadBtn: "Remove Spread",
    },
    wisdom: {
      badge: "Timeless Guidance",
      title: "Parental Wisdom & Teachings",
      subtitle: "The golden lessons of character, perseverance, kindness, and devotion taught by our parents that will forever guide our path.",
      allTab: "All Teachings",
      ammiTab: "🌸 Mother's Advice",
      babaTab: "🌿 Father's Principles",
      motherTitle: "Beloved Mother",
      fatherTitle: "Beloved Father",
      footerNote: "Upbringing & Values",
    },
    prayers: {
      badge: "Esal-e-Sawab & Sacred Prayers",
      title: "Esal-e-Sawab for Our Parents",
      subtitle: "Relatives, friends, and family are requested to recite these holy Surahs and prayers for our parents' elevated ranks in Jannah.",
      totalLabel: "Total Recitations Offered:",
      timesLabel: "times",
      allTab: "All Prayers",
      qulTab: "The 4 Qul",
      surahTab: "Surahs",
      duroodTab: "Durood & Duas",
      recitedCountLabel: "Times Recited",
      reciteBtn: "I Recited This (+1)",
      translationLabel: "Translation:",
    },
    tributes: {
      badge: "Messages of Condolence & Love",
      title: "Tributes & Condolence Book",
      subtitle: "Family members and relatives can share their prayers, memories, and heartfelt messages for Ammi and Baba.",
      formTitle: "Leave a Tribute or Prayer",
      formSubtitle: "Your message will appear on this memorial page. You can edit or delete it anytime.",
      nameLabel: "Your Name *",
      namePlaceholder: "e.g., Sarah, Farhan, Ayesha...",
      relationLabel: "Relationship to Parents (Optional)",
      relationPlaceholder: "e.g., Daughter, Son, Niece, Relative...",
      messageLabel: "Your Prayer or Memory *",
      messagePlaceholder: "Write a special prayer or a cherished memory...",
      submitBtn: "Send Tribute",
      successMsg: "JazakAllah! Your tribute has been added.",
      totalLabel: "Total Messages:",
      deleteNote: "Delete option available for any typo or mistake",
      deleteTitle: "Delete this message?",
      deleteDesc: "If there was any typo or mistake, you can remove this tribute and write a fresh one.",
      deleteCancel: "Keep Message",
      deleteConfirm: "Yes, Delete",
    },
    footer: {
      quranDua: "اللَّهُمَّ اغْفِرْ لَهُمَا وَارْحَمْهُمَا وَعَافِهِمَا وَاعْفُ عَنْهُمَا",
      duaTranslation: "O Allah! Forgive them both, bestow Your limitless mercy upon them, pardon their shortcomings, illuminate their resting place, and grant them the highest stations in Jannat-ul-Firdous. Ameen.",
      daughterTribute: "A tribute of eternal love, gratitude, and perpetual prayers from a daughter (Farheen) for her beloved parents",
      daughterSub: "You will forever reside in our hearts, our daily prayers, and our fondest memories.",
      copyright: "Yaadon Ki Baithak • All rights reserved",
      backToTop: "Back to Top",
    },
    guide: {
      title: "How to Add Your Photos",
      subtitle: "Simple guide to adding family pictures to the Photo Album",
      folderLabel: "Photos Folder on your Laptop:",
      step1Title: "1. Direct Upload on Any Page",
      step1Desc: "You can click on any page in the album to upload photos directly from your phone or laptop. Uploads are securely saved in your browser.",
      step2Title: "2. Independent & Protected Pages",
      step2Desc: "Each page (left and right) accepts different photos. For family privacy, once added, photos cannot be deleted or downloaded by visitors.",
      step3Title: "3. Adding Unlimited Spreads",
      step3Desc: "Click '+ Add New Spread' anytime to add two more pages to your photo album as your photo collection grows.",
      closeBtn: "Understood, Thank You!",
      copied: "Copied!",
      copy: "Copy Path",
    },
  },
  ur: {
    nav: {
      brand: "یادوں کی بیٹھک",
      album: "تصویری البم",
      wisdom: "والدین کی نصیحتیں",
      prayers: "ایصالِ ثواب",
      tributes: "پیغامات",
      guide: "تصاویر گائیڈ",
      share: "شیئر کریں",
    },
    hero: {
      bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      title: "یادوں کی بیٹھک",
      subtitle: "ہمارے پیارے امی اور بابا جان کی یادوں کا گھر",
      ammiBadge: "🌸 محترمہ امی جان",
      babaBadge: "🌿 محترم بابا جان",
      bio: "ہمارے والدین—جن کی ممتا اور شفقت نے ہمارے آشیانے کو سجایا، اور جن کی محنت اور تربیت نے ہمیں جینا سکھایا۔ ان کی یادیں اور ان کے سکھائے ہوئے اصول ہمارے دلوں میں چراغ بن کر ہمیشہ روشن رہیں گے۔",
      quranArabic: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
      quranTranslation: "اے میرے رب! تو ان دونوں پر رحم فرما جیسا کہ انہوں نے بچپن میں میری پرورش کی تھی۔",
      quranRef: "سورۃ الاسراء (17:24)",
      shareBtn: "رشتہ داروں سے شیئر کریں",
      guideBtn: "تصویریں کیسے شامل کریں؟",
    },
    album: {
      badge: "یادوں کی بیٹھک • محفوظ دو رخی البم",
      title: "والدین کی تصویری ڈائری",
      subtitle: "ایک خوبصورت تھری ڈی چمڑے کی فوٹو ڈائری۔ رشتہ دار خالی صفحات پر نئی تصاویر شامل کر سکتے ہیں، لیکن محفوظ کی گئی تصاویر کو حذف یا ڈاؤن لوڈ نہیں کیا جا سکتا۔",
      leftPage: "بایاں صفحہ",
      rightPage: "دایاں صفحہ",
      uploadTitle: "تصویر شامل کرنے کے لیے کلک کریں",
      uploadSubtitle: "JPG, PNG, WEBP سپورٹڈ ہیں",
      replaceBtn: "تبدیل کریں",
      removeBtn: "حذف کریں",
      prevSpread: "پچھلا ورق",
      nextSpread: "اگلا ورق",
      spreadLabel: "ورق",
      ofLabel: "از",
      addSpreadBtn: "+ نیا ورق شامل کریں",
      deleteSpreadBtn: "ورق ختم کریں",
    },
    wisdom: {
      badge: "والدین کے زریں اقوال",
      title: "امی اور بابا کی نصیحتیں",
      subtitle: "وہ سنہری باتیں، تربیت اور سبق جو انہوں نے ہمیں زندگی بھر سکھائے اور جو ہمیشہ ہمارے لیے مشعلِ راہ رہیں گے۔",
      allTab: "تمام اقوال",
      ammiTab: "🌸 امی جان کی نصیحتیں",
      babaTab: "🌿 بابا جان کی سیکھ",
      motherTitle: "امی جان",
      fatherTitle: "بابا جان",
      footerNote: "والدین کی تربیت",
    },
    prayers: {
      badge: "ایصالِ ثواب و مسنون دعائیں",
      title: "امی اور بابا کے لیے ایصالِ ثواب",
      subtitle: "تمام رشتہ دار اور عزیز و اقارب ان سورتوں اور کلمات کو پڑھ کر کاؤنٹر کے بٹن پر کلک کریں تاکہ والدین کی روح کو ہدیہ پہنچے۔",
      totalLabel: "مجموعی ہدیہ جو پڑھا جا چکا ہے:",
      timesLabel: "مرتبہ",
      allTab: "تمام کلمات و سورتیں",
      qulTab: "چاروں قُل",
      surahTab: "سورتیں",
      duroodTab: "درود و استغفار",
      recitedCountLabel: "پڑھا جا چکا ہے",
      reciteBtn: "میں نے 1 بار پڑھا (+1)",
      translationLabel: "ترجمہ:",
    },
    tributes: {
      badge: "رشتہ داروں کے پیغامات و تعزیت",
      title: "دعائیں و پیغامات (یادوں کی بیٹھک)",
      subtitle: "عزیز و اقارب اور دوست احباب امی اور بابا کے لیے اپنی یادیں، تعزیتی کلمات اور دعائیں یہاں درج کر سکتے ہیں۔",
      formTitle: "اپنا پیغام یا دعا لکھیں",
      formSubtitle: "آپ کا پیغام والدین کے یادگاری صفحے پر شامل ہو جائے گا، اور غلطی ہونے پر ڈیلیٹ بھی کیا جا سکتا ہے۔",
      nameLabel: "آپ کا نام *",
      namePlaceholder: "مثلاً: سارہ، فاریہ، احمد...",
      relationLabel: "والدین سے رشتہ (اختیاری)",
      relationPlaceholder: "مثلاً: بیٹی، بیٹا، بہن، بھانجی، دوست...",
      messageLabel: "آپ کی دعا یا کوئی پیاری یاد *",
      messagePlaceholder: "امی اور بابا کے لیے کوئی خاص دعا یا گزری ہوئی یاد...",
      submitBtn: "پیغام بھیجیں",
      successMsg: "جزاک اللہ! آپ کا پیغام یادوں کی بیٹھک میں شامل ہو گیا۔",
      totalLabel: "کل پیغامات:",
      deleteNote: "غلطی کی صورت میں ڈیلیٹ بٹن موجود ہے",
      deleteTitle: "کیا آپ یہ پیغام ڈیلیٹ کرنا چاہتے ہیں؟",
      deleteDesc: "اگر کوئی غلطی ہو گئی ہے تو آپ اسے ہٹا کر نیا پیغام لکھ سکتے ہیں۔",
      deleteCancel: "نہیں، رہنے دیں",
      deleteConfirm: "ہاں، ڈیلیٹ کریں",
    },
    footer: {
      quranDua: "اللَّهُمَّ اغْفِرْ لَهُمَا وَارْحَمْهُمَا وَعَافِهِمَا وَاعْفُ عَنْهُمَا",
      duaTranslation: "اے اللہ! ہمارے پیارے امی اور بابا جان کی کامل مغفرت فرما، ان پر اپنی بے پایاں رحمتیں نازل فرما، ان کی قبروں کو جنت کے باغوں میں سے ایک باغ بنا اور انہیں جنت الفردوس میں اعلیٰ مقام عطا فرما۔ آمین یا رب العالمین۔",
      daughterTribute: "ایک بیٹی (فرحین) کی طرف سے اپنے پیارے والدین کے لیے خراجِ عقیدت و محبت",
      daughterSub: "آپ دونوں ہمیشہ ہمارے دلوں کی دعاؤں اور یادوں میں زندہ رہیں گے۔",
      copyright: "یادوں کی بیٹھک • تمام حقوق محفوظ ہیں",
      backToTop: "اوپر جائیں",
    },
    guide: {
      title: "تصویریں شامل کرنے کا آسان طریقہ",
      subtitle: "یادوں کی بیٹھک کی کتاب میں تصویریں شامل کرنے کی رہنمائی",
      folderLabel: "آپ کے لیپ ٹاپ پر فوٹوز کا فولڈر:",
      step1Title: "1. براہِ راست تصویر اپلوڈ کریں",
      step1Desc: "آپ البم کے کسی بھی صفحے پر کلک کر کے اپنے فون یا لیپ ٹاپ سے براہِ راست تصویر اپلوڈ کر سکتی ہیں۔",
      step2Title: "2. بایاں اور دایاں صفحہ مکمل آزاد اور محفوظ ہیں",
      step2Desc: "کتاب کے دونوں صفحات پر الگ الگ نئی تصاویر شامل کی جا سکتی ہیں۔ پرائیویسی کے لیے ایک بار لگائی گئی تصویر کو حذف یا ڈاؤن لوڈ نہیں کیا جا سکتا۔",
      step3Title: "3. جتنا چاہیں صفحات کا اضافہ کریں",
      step3Desc: "نیا ورق شامل کریں کے بٹن پر کلک کر کے آپ جب چاہیں مزید دو صفحات کا اضافہ کر سکتی ہیں۔",
      closeBtn: "سمجھ آ گئی، شکریہ!",
      copied: "کاپی ہو گیا!",
      copy: "پاتھ کاپی کریں",
    },
  },
};

interface ThemeLanguageContextType {
  theme: Theme;
  language: Language;
  toggleTheme: () => void;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const ThemeLanguageContext = createContext<ThemeLanguageContextType | undefined>(undefined);

export function ThemeLanguageProvider({ children }: { children: ReactNode }) {
  // English is default language per requirement
  const [language, setLangState] = useState<Language>("en");
  // Default theme is dark for spiritual serene night ambiance, easily toggled
  const [theme, setThemeState] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read from localStorage
    const savedTheme = localStorage.getItem("memorial_theme") as Theme | null;
    const savedLang = localStorage.getItem("memorial_lang") as Language | null;

    if (savedTheme === "light" || savedTheme === "dark") {
      setThemeState(savedTheme);
      applyTheme(savedTheme);
    } else {
      applyTheme("dark");
    }

    if (savedLang === "en" || savedLang === "ur") {
      setLangState(savedLang);
      applyLanguage(savedLang);
    } else {
      applyLanguage("en");
    }

    setMounted(true);
  }, []);

  const applyTheme = (th: Theme) => {
    const root = document.documentElement;
    if (th === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  };

  const applyLanguage = (lang: Language) => {
    const root = document.documentElement;
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ur" ? "rtl" : "ltr");
  };

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setThemeState(nextTheme);
    localStorage.setItem("memorial_theme", nextTheme);
    applyTheme(nextTheme);
  };

  const setLanguage = (lang: Language) => {
    setLangState(lang);
    localStorage.setItem("memorial_lang", lang);
    applyLanguage(lang);
  };

  return (
    <ThemeLanguageContext.Provider
      value={{
        theme,
        language,
        toggleTheme,
        setLanguage,
        t: translations[language],
      }}
    >
      {children}
    </ThemeLanguageContext.Provider>
  );
}

export function useThemeLanguage() {
  const context = useContext(ThemeLanguageContext);
  if (!context) {
    throw new Error("useThemeLanguage must be used within ThemeLanguageProvider");
  }
  return context;
}
