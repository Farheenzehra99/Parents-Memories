"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, Heart, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";
import { useThemeLanguage } from "@/context/ThemeLanguageContext";
import { memorialData, PrayerItem } from "@/data/memorialData";
import { subscribeCloudPrayers, incrementCloudPrayer } from "@/lib/cloudService";

type PrayerItemWithTransliteration = PrayerItem & {
  transliteration?: string;
};

export default function PrayerCounter() {
  const { prayers } = memorialData;
  const { t, language } = useThemeLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const [counts, setCounts] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    const unsubscribe = subscribeCloudPrayers((cloudCounts) => {
      setCounts(cloudCounts || {});
    });
    return () => unsubscribe();
  }, []);

  const handleIncrement = async (id: string) => {
    const updated = await incrementCloudPrayer(id, counts);
    setCounts(updated);

    const nextCount = updated[id] || 0;
    // Celebratory confetti every 10 recitations
    if (nextCount % 10 === 0) {
      try {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.8 },
          colors: ["#C59B27", "#2C4A3E", "#DFB847", "#10B981"],
        });
      } catch {
        // ignore
      }
    }
  };

  const totalPrayers = Object.values(counts).reduce((a, b) => a + b, 0);

  const categories = [
    { id: "All", label: t.prayers.allTab },
    { id: "4 Qul", label: t.prayers.qulTab },
    { id: "Surah", label: t.prayers.surahTab },
    { id: "Durood & Dua", label: t.prayers.duroodTab },
  ];

  const filteredPrayers = activeCategory === "All"
    ? prayers
    : prayers.filter((p) => p.category === activeCategory);

  return (
    <section id="prayer-section" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-memorial-primary/15 text-memorial-primary dark:text-emerald-300 text-xs font-semibold mb-2 border border-memorial-primary/30 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-memorial-accent" />
          <span>{t.prayers.badge}</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-memorial-textMain">
          {t.prayers.title}
        </h2>
        <p className="text-memorial-textMuted text-sm sm:text-base max-w-2xl mx-auto mt-2 leading-relaxed font-serif">
          {t.prayers.subtitle}
        </p>

        {/* Total Recitations Counter Badge */}
        <div className="mt-6 inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-memorial-card border border-memorial-accent/50 shadow-soft">
          <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" />
          <span className="text-xs sm:text-sm font-medium text-memorial-textMain">
            {t.prayers.totalLabel}
          </span>
          <span className="text-xl font-bold text-memorial-accent">
            {totalPrayers} {t.prayers.timesLabel}
          </span>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? "bg-memorial-primary text-white shadow-sm"
                  : "bg-memorial-card text-memorial-textMuted border border-memorial-border hover:text-memorial-textMain"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Prayer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPrayers.map((item) => (
          <div
            key={item.id}
            className="glass-card rounded-2xl p-6 border border-memorial-border shadow-soft flex flex-col justify-between hover:border-memorial-accent/40 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-memorial-textMain">
                  {item.name}
                </h3>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-memorial-cardMuted text-memorial-accent font-semibold border border-memorial-border">
                  {item.category}
                </span>
              </div>

              {/* Fazeelat Badge */}
              <div className="mb-4 text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-memorial-accent flex-shrink-0" />
                <span>{item.reward}</span>
              </div>

              {/* Arabic Text in Calligraphic Box */}
              <div className="p-4 rounded-xl bg-memorial-bgAlt border border-memorial-border/80 mb-3">
                <p className="font-arabic text-xl sm:text-2xl text-memorial-accent font-bold leading-loose dir-rtl text-right">
                  {item.arabic}
                </p>
              </div>

              {/* Transliteration if provided */}
              {(item as PrayerItemWithTransliteration).transliteration && (
                <p className="text-xs sm:text-sm text-memorial-accent/90 italic font-sans mb-2.5">
                  {(item as PrayerItemWithTransliteration).transliteration}
                </p>
              )}

              {/* Translation handling based on selected language */}
              {language === "ur" ? (
                <>
                  <p className="text-xs sm:text-sm text-memorial-textMain font-arabic text-right dir-rtl leading-relaxed mb-2">
                    <strong>ترجمہ: </strong> {item.urdu}
                  </p>
                  <p className="text-xs text-memorial-textMuted italic font-serif leading-relaxed pt-2 border-t border-memorial-border/50">
                    "{item.english}"
                  </p>
                </>
              ) : (
                <>
                  <p className="text-xs sm:text-sm text-memorial-textMain font-serif leading-relaxed mb-2">
                    <strong className="text-memorial-accent font-sans">Translation: </strong> "{item.english}"
                  </p>
                  <p className="text-xs text-memorial-textMuted font-arabic text-right dir-rtl leading-relaxed pt-2 border-t border-memorial-border/50">
                    {item.urdu}
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-memorial-border flex items-center justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-memorial-textMuted block font-mono">
                  {t.prayers.recitedCountLabel}
                </span>
                <span className="text-2xl font-bold text-memorial-accent font-mono">
                  {counts[item.id] || 0}
                </span>
              </div>

              <motion.button
                whileTap={{ scale: 0.93 }}
                onClick={() => handleIncrement(item.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-memorial-primary hover:bg-memorial-primaryLight text-white font-medium text-xs sm:text-sm shadow-md transition-all active:scale-95"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <span>{t.prayers.reciteBtn}</span>
              </motion.button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
