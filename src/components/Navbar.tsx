"use client";

import React, { useState } from "react";
import { useThemeLanguage } from "@/context/ThemeLanguageContext";
import { Sun, Moon, Globe, Heart, Menu, X, Share2 } from "lucide-react";

export default function Navbar() {
  const { theme, toggleTheme, language, setLanguage, t } = useThemeLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <nav className="sticky top-0 z-50 w-full bg-memorial-card/85 backdrop-blur-md border-b border-memorial-border transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#"
          className="flex items-center gap-2 group transition-transform active:scale-95"
        >
          <div className="w-9 h-9 rounded-full bg-memorial-primary/10 dark:bg-memorial-accent/15 border border-memorial-border flex items-center justify-center text-memorial-accent group-hover:scale-105 transition-all">
            <Heart className="w-4 h-4 fill-current" />
          </div>
          <span className="font-heading text-lg sm:text-xl font-bold text-memorial-textMain tracking-wide">
            {t.nav.brand}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-memorial-textMuted">
          <a
            href="#album-section"
            className="hover:text-memorial-accent transition-colors py-1"
          >
            {t.nav.album}
          </a>
          <a
            href="#wisdom-section"
            className="hover:text-memorial-accent transition-colors py-1"
          >
            {t.nav.wisdom}
          </a>
          <a
            href="#prayer-section"
            className="hover:text-memorial-accent transition-colors py-1"
          >
            {t.nav.prayers}
          </a>
          <a
            href="#tributes-section"
            className="hover:text-memorial-accent transition-colors py-1"
          >
            {t.nav.tributes}
          </a>
        </div>

        {/* Global Controls: Language Switcher, Theme Toggle, Share */}
        <div className="flex items-center gap-2.5">
          {/* Visible Language Switcher (English / اردو) */}
          <div className="flex items-center p-0.5 rounded-full bg-memorial-cardMuted border border-memorial-border text-xs font-semibold">
            <button
              onClick={() => setLanguage("en")}
              className={`px-2.5 py-1 rounded-full transition-all ${
                language === "en"
                  ? "bg-memorial-primary text-white shadow-sm"
                  : "text-memorial-textMuted hover:text-memorial-textMain"
              }`}
              title="Switch to English"
            >
              EN
            </button>
            <button
              onClick={() => setLanguage("ur")}
              className={`px-2.5 py-1 rounded-full transition-all font-arabic ${
                language === "ur"
                  ? "bg-memorial-accent text-stone-900 font-bold shadow-sm"
                  : "text-memorial-textMuted hover:text-memorial-textMain"
              }`}
              title="اردو زبان منتخب کریں"
            >
              اردو
            </button>
          </div>

          {/* Theme Toggle Button (Light / Dark) */}
          <button
            onClick={toggleTheme}
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="w-9 h-9 rounded-full bg-memorial-cardMuted border border-memorial-border flex items-center justify-center text-memorial-textMain hover:text-memorial-accent hover:border-memorial-accent/50 transition-all active:scale-95"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-stone-700" />
            )}
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            title={t.nav.share}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-memorial-primary/10 text-memorial-primary dark:text-emerald-300 border border-memorial-border text-xs font-semibold hover:bg-memorial-primary hover:text-white transition-all active:scale-95"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{t.nav.share}</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 rounded-full bg-memorial-cardMuted border border-memorial-border flex items-center justify-center text-memorial-textMain"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-memorial-border bg-memorial-card px-4 py-4 space-y-3">
          <a
            href="#album-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-memorial-textMain hover:text-memorial-accent py-1"
          >
            {t.nav.album}
          </a>
          <a
            href="#wisdom-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-memorial-textMain hover:text-memorial-accent py-1"
          >
            {t.nav.wisdom}
          </a>
          <a
            href="#prayer-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-memorial-textMain hover:text-memorial-accent py-1"
          >
            {t.nav.prayers}
          </a>
          <a
            href="#tributes-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-memorial-textMain hover:text-memorial-accent py-1"
          >
            {t.nav.tributes}
          </a>
          <button
            onClick={() => {
              handleShare();
              setMobileMenuOpen(false);
            }}
            className="w-full text-center py-2 rounded-xl bg-memorial-primary text-white text-xs font-semibold mt-2"
          >
            {t.nav.share}
          </button>
        </div>
      )}
    </nav>
  );
}
