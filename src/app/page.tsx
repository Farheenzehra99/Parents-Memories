"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import YaadonKiKitaab from "@/components/YaadonKiKitaab";
import WisdomQuotes from "@/components/WisdomQuotes";
import TributeGuestbook from "@/components/TributeGuestbook";
import PrayerCounter from "@/components/PrayerCounter";
import MediaGuideModal from "@/components/MediaGuideModal";
import { useThemeLanguage } from "@/context/ThemeLanguageContext";
import { Heart, ArrowUp, HelpCircle, Sun, Moon } from "lucide-react";

export default function Home() {
  const { t, theme, toggleTheme } = useThemeLanguage();
  const [activeTab, setActiveTab] = useState<string>("all");
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-memorial-bg text-memorial-textMain flex flex-col transition-colors duration-300">
      {/* Global Top Navbar with Brand, Links, Language & Theme Switcher */}
      <Navbar />

      {/* Hero Section */}
      <Hero
        onOpenGuide={() => setIsGuideOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Area based on Tab Selection */}
      <div className="flex-1">
        {/* 1. Picture Diary – Two-Sided Photo Album */}
        {(activeTab === "all" || activeTab === "book") && (
          <div className="border-b border-memorial-border bg-memorial-bgAlt/40 transition-colors duration-300">
            <YaadonKiKitaab />
          </div>
        )}

        {/* 2. Parental Advice / Wisdom */}
        {(activeTab === "all" || activeTab === "quotes") && (
          <div className="bg-memorial-card/50 border-b border-memorial-border transition-colors duration-300">
            <WisdomQuotes />
          </div>
        )}

        {/* 3. Esal-e-Sawab & Prayers Counter */}
        {(activeTab === "all" || activeTab === "prayer") && (
          <div className="border-b border-memorial-border bg-memorial-bgAlt/20 transition-colors duration-300">
            <PrayerCounter />
          </div>
        )}

        {/* 4. Tributes & Condolences Guestbook */}
        {(activeTab === "all" || activeTab === "tributes") && (
          <div className="bg-memorial-card/40 transition-colors duration-300">
            <TributeGuestbook />
          </div>
        )}
      </div>

      {/* Floating Action Menu for Quick Accessibility */}
      <div className="fixed bottom-6 right-6 rtl:right-auto rtl:left-6 z-40 flex flex-col gap-2.5">
        <button
          onClick={scrollToTop}
          title={t.footer.backToTop}
          className="w-11 h-11 rounded-full bg-memorial-card text-memorial-textMain border border-memorial-border shadow-elevated flex items-center justify-center hover:bg-memorial-cardMuted hover:text-memorial-accent transition-all active:scale-95"
        >
          <ArrowUp className="w-5 h-5" />
        </button>

        <button
          onClick={toggleTheme}
          title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className="w-11 h-11 rounded-full bg-memorial-card text-memorial-textMain border border-memorial-border shadow-elevated flex items-center justify-center hover:bg-memorial-cardMuted transition-all active:scale-95"
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5 text-amber-400" />
          ) : (
            <Moon className="w-5 h-5 text-stone-700" />
          )}
        </button>

        <button
          onClick={() => setIsGuideOpen(true)}
          title={t.hero.guideBtn}
          className="w-11 h-11 rounded-full bg-memorial-accent text-stone-900 font-bold shadow-elevated flex items-center justify-center hover:bg-memorial-accentLight transition-all active:scale-95"
        >
          <HelpCircle className="w-5 h-5" />
        </button>
      </div>

      {/* Peaceful Islamic Footer (Consistently matches Light or Dark theme) */}
      <footer className="bg-memorial-bgAlt text-memorial-textMain py-16 px-4 sm:px-6 border-t border-memorial-border transition-colors duration-300">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="w-12 h-12 rounded-full bg-memorial-card border border-memorial-border mx-auto flex items-center justify-center shadow-soft">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
          </div>

          <h3 className="font-arabic text-2xl sm:text-3xl text-memorial-accent font-bold tracking-wide leading-loose">
            {t.footer.quranDua}
          </h3>

          <p className="text-sm sm:text-base text-memorial-textMuted font-serif max-w-xl mx-auto leading-relaxed">
            "{t.footer.duaTranslation}"
          </p>

          {/* Prominent Daughter's Tribute */}
          <div className="py-5 px-6 sm:px-8 rounded-2xl bg-memorial-card border border-memorial-accent/40 max-w-lg mx-auto shadow-soft">
            <p className="font-heading text-lg sm:text-xl text-memorial-accent font-bold">
              {t.footer.daughterTribute}
            </p>
            <p className="text-xs text-memorial-textMuted mt-1.5 font-serif italic">
              "{t.footer.daughterSub}"
            </p>
          </div>

          <div className="pt-6 border-t border-memorial-border flex flex-wrap items-center justify-between text-xs text-memorial-textMuted gap-3">
            <span>© {new Date().getFullYear()} {t.footer.copyright}</span>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsGuideOpen(true)}
                className="hover:text-memorial-accent underline underline-offset-4"
              >
                {t.hero.guideBtn}
              </button>
              <button
                onClick={scrollToTop}
                className="hover:text-memorial-accent underline underline-offset-4"
              >
                {t.footer.backToTop}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Media Guide Modal */}
      <MediaGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />
    </main>
  );
}
