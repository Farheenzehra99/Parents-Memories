"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Quote, Heart } from "lucide-react";
import { useThemeLanguage } from "@/context/ThemeLanguageContext";
import { memorialData } from "@/data/memorialData";

export default function WisdomQuotes() {
  const { quotes } = memorialData;
  const { t, language } = useThemeLanguage();
  const [filter, setFilter] = useState<"All" | "Ammi" | "Baba">("All");

  const filteredQuotes = filter === "All"
    ? quotes
    : quotes.filter((q) => q.author === filter);

  return (
    <section id="wisdom-section" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-memorial-accent/15 text-memorial-accent text-xs font-semibold mb-2 border border-memorial-accent/30 shadow-sm">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{t.wisdom.badge}</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-memorial-textMain">
          {t.wisdom.title}
        </h2>
        <p className="text-memorial-textMuted text-sm sm:text-base max-w-xl mx-auto mt-2 leading-relaxed font-serif">
          {t.wisdom.subtitle}
        </p>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {[
            { id: "All", label: t.wisdom.allTab },
            { id: "Ammi", label: t.wisdom.ammiTab },
            { id: "Baba", label: t.wisdom.babaTab },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as "All" | "Ammi" | "Baba")}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                filter === tab.id
                  ? "bg-memorial-primary text-white shadow-sm"
                  : "bg-memorial-card text-memorial-textMuted border border-memorial-border hover:text-memorial-textMain"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredQuotes.map((quote, idx) => (
          <motion.div
            key={quote.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.5 }}
            whileHover={{ y: -3 }}
            className="glass-card rounded-2xl p-6 sm:p-7 border border-memorial-border relative flex flex-col justify-between shadow-soft hover:shadow-elevated transition-all"
          >
            <div className="absolute top-4 right-4 text-memorial-accent/20">
              <Quote className="w-10 h-10 rotate-180" />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                    quote.author === "Ammi"
                      ? "bg-rose-500/10 text-rose-600 dark:text-rose-300 border-rose-300/40"
                      : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-300/40"
                  }`}
                >
                  {quote.author === "Ammi" ? t.wisdom.motherTitle : t.wisdom.fatherTitle}
                </span>
                <span className="text-xs text-memorial-textMuted font-medium">
                  {quote.context}
                </span>
              </div>

              {/* In Urdu mode: Urdu on top in prominent size. In English mode: English first, then Urdu. */}
              {language === "ur" ? (
                <>
                  <p className="font-arabic text-xl sm:text-2xl text-memorial-primary dark:text-amber-200 font-bold leading-relaxed dir-rtl text-right my-2">
                    "{quote.textUrdu}"
                  </p>
                  <p className="text-xs sm:text-sm text-memorial-textMuted italic mt-3 pt-3 border-t border-memorial-border/60 font-serif">
                    "{quote.textEnglish}"
                  </p>
                </>
              ) : (
                <>
                  <p className="font-serif text-lg sm:text-xl text-memorial-textMain font-semibold leading-relaxed my-2">
                    "{quote.textEnglish}"
                  </p>
                  <p className="font-arabic text-base sm:text-lg text-memorial-accent leading-relaxed dir-rtl text-right mt-3 pt-3 border-t border-memorial-border/60">
                    "{quote.textUrdu}"
                  </p>
                </>
              )}
            </div>

            <div className="mt-5 flex items-center justify-end text-xs text-memorial-accent font-semibold gap-1">
              <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
              <span>{t.wisdom.footerNote}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
