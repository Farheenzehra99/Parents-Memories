"use client";

import React from "react";
import { motion } from "framer-motion";
import { useThemeLanguage } from "@/context/ThemeLanguageContext";
import { Heart, BookOpen, Sparkles, Share2, HelpCircle, Flame } from "lucide-react";

interface HeroProps {
  onOpenGuide: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Hero({ onOpenGuide, activeTab, setActiveTab }: HeroProps) {
  const { t, language } = useThemeLanguage();

  const handleShare = async () => {
    if (typeof window !== "undefined") {
      if (navigator.share) {
        try {
          await navigator.share({
            title: t.hero.title,
            text: t.hero.subtitle,
            url: window.location.href,
          });
        } catch {
          // user cancelled
        }
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert(language === "ur" ? "لنک کاپی ہو گیا ہے!" : "Link copied to clipboard!");
      }
    }
  };

  return (
    <header className="relative overflow-hidden pt-10 pb-16 md:py-20 border-b border-memorial-border bg-gradient-to-b from-memorial-bgAlt via-memorial-bg to-memorial-bg transition-colors duration-300">
      {/* Ambient Diya / Celestial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[400px] bg-memorial-accent/15 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-memorial-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        {/* Bismillah Calligraphy */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-memorial-card border border-memorial-border shadow-soft mb-6"
        >
          <span className="font-arabic text-xl sm:text-2xl text-memorial-accent font-bold tracking-wide">
            {t.hero.bismillah}
          </span>
        </motion.div>

        {/* Central Diya (Chiragh of Eternal Memories) */}
        <div className="flex flex-col items-center justify-center mb-6">
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative flex items-center justify-center my-3"
          >
            {/* Glowing Diya Lamp Canvas */}
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-b from-amber-500/25 via-amber-700/15 to-transparent flex items-center justify-center border border-amber-400/30 shadow-diya-glow">
              {/* Animated Flame */}
              <div className="relative flex flex-col items-center animate-pulse">
                <Flame className="w-10 h-10 sm:w-12 sm:h-12 text-amber-400 fill-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.9)]" />
                <div className="w-14 h-4 bg-amber-800/80 rounded-full blur-[1px] -mt-1 shadow-inner border border-amber-500/40" />
              </div>
            </div>
          </motion.div>

          {/* Titles & Names for Ammi & Baba */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-3"
          >
            <h1 className="font-heading text-4xl sm:text-6xl text-memorial-textMain font-bold tracking-tight mb-2 drop-shadow-sm">
              {t.hero.title}
            </h1>
            <p className="text-base sm:text-xl text-memorial-accent font-serif font-medium tracking-wide">
              {t.hero.subtitle}
            </p>

            {/* Ammi & Baba Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
              <span className="px-4 py-1.5 rounded-full bg-memorial-card border border-memorial-border text-memorial-primary dark:text-emerald-300 text-xs sm:text-sm font-semibold shadow-sm">
                {t.hero.ammiBadge}
              </span>
              <span className="text-memorial-accent font-bold">•</span>
              <span className="px-4 py-1.5 rounded-full bg-memorial-card border border-memorial-border text-memorial-accent text-xs sm:text-sm font-semibold shadow-sm">
                {t.hero.babaBadge}
              </span>
            </div>

            <p className="max-w-2xl mx-auto text-memorial-textMuted text-sm sm:text-base mt-4 leading-relaxed px-4 font-serif">
              "{t.hero.bio}"
            </p>
          </motion.div>
        </div>

        {/* Quranic Dua Card (Rabbi irhamhuma...) for Both Parents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="max-w-2xl mx-auto glass-card rounded-2xl p-6 sm:p-7 shadow-elevated border border-memorial-border relative mb-8"
        >
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-memorial-accent text-stone-900 text-xs font-bold tracking-wide shadow-md">
            {t.hero.quranRef}
          </div>
          <p className="font-arabic text-2xl sm:text-4xl text-memorial-accent text-center font-bold leading-loose my-2 dir-rtl">
            {t.hero.quranArabic}
          </p>
          <p className="text-memorial-textMain text-sm sm:text-base text-center mt-2 italic font-serif">
            "{t.hero.quranTranslation}"
          </p>
        </motion.div>

        {/* Action Buttons: Share & Media Guide */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-memorial-primary text-white font-medium text-sm shadow-md hover:bg-memorial-primaryLight transition-all active:scale-95"
          >
            <Share2 className="w-4 h-4 text-amber-300" />
            <span>{t.hero.shareBtn}</span>
          </button>

          <button
            onClick={onOpenGuide}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-memorial-card text-memorial-textMain border border-memorial-border font-medium text-sm shadow-sm hover:border-memorial-accent/60 transition-all active:scale-95"
          >
            <HelpCircle className="w-4 h-4 text-memorial-accent" />
            <span>{t.hero.guideBtn}</span>
          </button>
        </div>

        {/* Quick Navigation Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {[
            { id: "all", label: language === "ur" ? "تمام حصے (All)" : "All Sections", icon: Sparkles },
            { id: "book", label: t.nav.album, icon: BookOpen },
            { id: "quotes", label: t.nav.wisdom, icon: Sparkles },
            { id: "prayer", label: t.nav.prayers, icon: Heart },
            { id: "tributes", label: t.nav.tributes, icon: Sparkles },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? "bg-memorial-accent text-stone-900 shadow-md scale-105 font-bold"
                    : "bg-memorial-card text-memorial-textMuted border border-memorial-border hover:text-memorial-textMain"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-stone-900" : "text-memorial-accent"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
