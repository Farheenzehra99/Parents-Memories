"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Send, MessageSquare, User, Sparkles, Check, Trash2, AlertCircle } from "lucide-react";
import { useThemeLanguage } from "@/context/ThemeLanguageContext";
import { memorialData, TributeItem } from "@/data/memorialData";
import { subscribeCloudTributes, addCloudTribute, deleteCloudTribute } from "@/lib/cloudService";

export default function TributeGuestbook() {
  const { t, language } = useThemeLanguage();
  const [tributes, setTributes] = useState<TributeItem[]>(memorialData.tributes);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeCloudTributes((cloudTributes) => {
      if (Array.isArray(cloudTributes) && cloudTributes.length > 0) {
        setTributes(cloudTributes);
      }
    });
    return () => unsubscribe();
  }, []);

  const saveTributes = (newList: TributeItem[]) => {
    setTributes(newList);
    try {
      localStorage.setItem("walidain_memorial_tributes", JSON.stringify(newList));
    } catch {
      // ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newTribute: TributeItem = {
      id: `tribute-${Date.now()}`,
      name: name.trim(),
      relation: relation.trim() || (language === "ur" ? "عزیز / رشتہ دار" : "Family / Friend"),
      date: language === "ur" ? "آج کا پیغام" : "Recent Tribute",
      message: message.trim(),
      canDelete: true,
    };

    const updated = [newTribute, ...tributes];
    saveTributes(updated);
    await addCloudTribute(newTribute);

    setName("");
    setRelation("");
    setMessage("");
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  const confirmDelete = async (id: string) => {
    const updated = tributes.filter((t) => t.id !== id);
    saveTributes(updated);
    await deleteCloudTribute(id);
    setItemToDelete(null);
  };

  return (
    <section id="tributes-section" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-500 text-xs font-semibold mb-2 border border-rose-500/30 shadow-sm">
          <Heart className="w-3.5 h-3.5 fill-rose-500" />
          <span>{t.tributes.badge}</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-memorial-textMain">
          {t.tributes.title}
        </h2>
        <p className="text-memorial-textMuted text-sm sm:text-base max-w-xl mx-auto mt-2 leading-relaxed font-serif">
          {t.tributes.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form to leave a message */}
        <div className="lg:col-span-5">
          <div className="glass-card rounded-2xl p-6 sm:p-7 border border-memorial-border shadow-soft sticky top-20">
            <h3 className="font-heading text-xl font-bold text-memorial-textMain mb-1 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-memorial-accent" />
              <span>{t.tributes.formTitle}</span>
            </h3>
            <p className="text-xs text-memorial-textMuted mb-5 leading-relaxed">
              {t.tributes.formSubtitle}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-memorial-textMain mb-1">
                  {t.tributes.nameLabel}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-memorial-textMuted absolute left-3 top-3 rtl:left-auto rtl:right-3" />
                  <input
                    type="text"
                    required
                    placeholder={t.tributes.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-3 rtl:pl-3 rtl:pr-9 py-2 text-sm rounded-xl border border-memorial-border bg-memorial-card text-memorial-textMain focus:outline-none focus:border-memorial-accent focus:ring-1 focus:ring-memorial-accent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-memorial-textMain mb-1">
                  {t.tributes.relationLabel}
                </label>
                <input
                  type="text"
                  placeholder={t.tributes.relationPlaceholder}
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-memorial-border bg-memorial-card text-memorial-textMain focus:outline-none focus:border-memorial-accent focus:ring-1 focus:ring-memorial-accent transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-memorial-textMain mb-1">
                  {t.tributes.messageLabel}
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder={t.tributes.messagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-memorial-border bg-memorial-card text-memorial-textMain focus:outline-none focus:border-memorial-accent focus:ring-1 focus:ring-memorial-accent resize-none transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-memorial-primary hover:bg-memorial-primaryLight text-white font-medium text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
              >
                <Send className="w-4 h-4 text-amber-300" />
                <span>{t.tributes.submitBtn}</span>
              </button>

              <AnimatePresence>
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2"
                  >
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>{t.tributes.successMsg}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

        {/* List of Tributes */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-memorial-textMuted font-mono">
              {t.tributes.totalLabel} {tributes.length}
            </span>
            <span className="text-xs text-memorial-accent bg-memorial-accent/10 px-2.5 py-0.5 rounded-full border border-memorial-accent/20">
              {t.tributes.deleteNote}
            </span>
          </div>

          {tributes.map((tribute) => (
            <motion.div
              key={tribute.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-memorial-card rounded-2xl p-5 border border-memorial-border shadow-soft flex flex-col justify-between relative group hover:border-memorial-accent/40 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-memorial-cardMuted border border-memorial-border flex items-center justify-center text-memorial-accent font-bold text-xs shadow-inner">
                      {tribute.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-memorial-textMain">
                        {tribute.name}
                      </h4>
                      <span className="text-[11px] text-memorial-accent font-medium">
                        {tribute.relation}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-memorial-textMuted font-mono">
                      {tribute.date}
                    </span>

                    {/* Delete Option with Confirmation Trigger */}
                    <button
                      onClick={() => setItemToDelete(tribute.id)}
                      title="Delete Tribute"
                      className="w-7 h-7 rounded-lg text-memorial-textMuted hover:text-rose-500 hover:bg-rose-500/10 flex items-center justify-center transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-memorial-textMuted leading-relaxed pl-11 rtl:pl-0 rtl:pr-11 pt-1 font-serif">
                  "{tribute.message}"
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-memorial-border flex items-center justify-end text-[11px] text-memorial-textMuted">
                <span className="flex items-center gap-1 text-rose-500 font-medium">
                  <Heart className="w-3 h-3 fill-rose-500" />
                  <span>Dua & Remembrance</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {itemToDelete && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-memorial-card rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-memorial-border text-center"
            >
              <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto mb-3">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h4 className="font-heading text-lg font-bold text-memorial-textMain">
                {t.tributes.deleteTitle}
              </h4>
              <p className="text-xs text-memorial-textMuted mt-1 mb-5 leading-relaxed">
                {t.tributes.deleteDesc}
              </p>

              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setItemToDelete(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-memorial-textMain bg-memorial-cardMuted hover:bg-memorial-border transition-all"
                >
                  {t.tributes.deleteCancel}
                </button>
                <button
                  onClick={() => confirmDelete(itemToDelete)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 transition-all shadow-sm"
                >
                  {t.tributes.deleteConfirm}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
