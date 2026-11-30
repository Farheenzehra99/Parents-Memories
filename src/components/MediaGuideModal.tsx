"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Image, BookOpen, Globe, Copy, Check } from "lucide-react";
import { useThemeLanguage } from "@/context/ThemeLanguageContext";

interface MediaGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MediaGuideModal({ isOpen, onClose }: MediaGuideModalProps) {
  const { t } = useThemeLanguage();
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPath(text);
    setTimeout(() => setCopiedPath(null), 2500);
  };

  const photosFolderPath = "C:\\Users\\farhe\\OneDrive\\Desktop\\ammi-memorial\\public\\photos";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-memorial-card rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-memorial-border relative"
        >
          {/* Header */}
          <div className="sticky top-0 bg-memorial-card/95 backdrop-blur-md px-6 py-4 border-b border-memorial-border flex items-center justify-between z-10">
            <div>
              <h3 className="font-heading text-xl font-bold text-memorial-textMain">
                {t.guide.title}
              </h3>
              <p className="text-xs text-memorial-textMuted">
                {t.guide.subtitle}
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-memorial-cardMuted text-memorial-textMuted hover:text-memorial-textMain flex items-center justify-center transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Quick Folder Path Card */}
            <div className="p-4 rounded-2xl bg-memorial-cardMuted border border-memorial-border">
              <span className="text-xs font-bold text-memorial-accent block mb-1">
                📂 {t.guide.folderLabel}
              </span>
              <div className="flex items-center gap-2 bg-memorial-card px-3 py-2 rounded-xl border border-memorial-border">
                <code className="text-xs text-memorial-textMain font-mono flex-1 overflow-x-auto">
                  {photosFolderPath}
                </code>
                <button
                  onClick={() => copyToClipboard(photosFolderPath)}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-memorial-primary text-white font-medium hover:bg-memorial-primaryLight transition-all"
                >
                  {copiedPath === photosFolderPath ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPath === photosFolderPath ? t.guide.copied : t.guide.copy}</span>
                </button>
              </div>
            </div>

            {/* Step 1: Direct Upload */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center flex-shrink-0 mt-0.5 border border-emerald-500/20">
                <Image className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-memorial-textMain">
                  {t.guide.step1Title}
                </h4>
                <p className="text-xs text-memorial-textMuted mt-1 leading-relaxed">
                  {t.guide.step1Desc}
                </p>
              </div>
            </div>

            {/* Step 2: Independent Pages */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-300 flex items-center justify-center flex-shrink-0 mt-0.5 border border-amber-500/20">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-memorial-textMain">
                  {t.guide.step2Title}
                </h4>
                <p className="text-xs text-memorial-textMuted mt-1 leading-relaxed">
                  {t.guide.step2Desc}
                </p>
              </div>
            </div>

            {/* Step 3: Unlimited Spreads */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 flex items-center justify-center flex-shrink-0 mt-0.5 border border-indigo-500/20">
                <Globe className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-memorial-textMain">
                  {t.guide.step3Title}
                </h4>
                <p className="text-xs text-memorial-textMuted mt-1 leading-relaxed">
                  {t.guide.step3Desc}
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-memorial-cardMuted border-t border-memorial-border text-center">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-memorial-primary text-white font-medium text-sm hover:bg-memorial-primaryLight transition-all active:scale-95"
            >
              {t.guide.closeBtn}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
