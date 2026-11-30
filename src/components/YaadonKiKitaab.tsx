"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useThemeLanguage } from "@/context/ThemeLanguageContext";
import { subscribeCloudAlbum, saveCloudAlbum } from "@/lib/cloudService";
import {
  ChevronRight,
  ChevronLeft,
  PlusCircle,
  Camera,
  BookOpen,
  ShieldCheck,
  Lock,
  Unlock,
  Trash2,
  RefreshCw,
  X,
  KeyRound,
  AlertCircle,
  Download,
  CheckCircle2
} from "lucide-react";

export interface PhotoSpread {
  id: string;
  leftPhoto: string | null;
  rightPhoto: string | null;
}

// 20 Default Spreads = 40 Pages dedicated to photos
const DEFAULT_40_PAGE_SPREADS: PhotoSpread[] = Array.from({ length: 20 }, (_, i) => {
  const leftNum = i * 2 + 1;
  const rightNum = i * 2 + 2;
  return {
    id: `spread-${i + 1}`,
    leftPhoto: `/photos/photo-${leftNum}.jpg`,
    rightPhoto: `/photos/photo-${rightNum}.jpg`,
  };
});

export default function YaadonKiKitaab() {
  const { t, language } = useThemeLanguage();
  const [spreads, setSpreads] = useState<PhotoSpread[]>(DEFAULT_40_PAGE_SPREADS);
  const [currentSpreadIndex, setCurrentSpreadIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [syncStatus, setSyncStatus] = useState<string | null>(null);

  // Secret Owner Lock state (PIN: 7860)
  const [isOwnerUnlocked, setIsOwnerUnlocked] = useState<boolean>(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>("");
  const [pinError, setPinError] = useState<boolean>(false);

  const leftInputRef = useRef<HTMLInputElement | null>(null);
  const rightInputRef = useRef<HTMLInputElement | null>(null);

  // Sync any base64 images from localStorage to public/photos files on disk
  const syncSpreadsToDisk = async (spreadsToSync: PhotoSpread[]) => {
    try {
      const res = await fetch("/api/sync-album", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ spreads: spreadsToSync }),
      });
      const data = await res.json();
      if (data.success && data.updatedSpreads) {
        if (data.savedCount > 0) {
          setSyncStatus(`${data.savedCount} photos saved directly into public/photos!`);
          setTimeout(() => setSyncStatus(null), 4000);
        }
        setSpreads(data.updatedSpreads);
        saveCloudAlbum(data.updatedSpreads);
      }
    } catch (e) {
      // ignore
    }
  };

  // Load from Cloud Database / Local Cache and ensure at least 40 pages (20 spreads)
  useEffect(() => {
    let initialSpreads = DEFAULT_40_PAGE_SPREADS;
    try {
      const saved = localStorage.getItem("walidain_album_spreads");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // If fewer than 20 spreads (40 pages), expand to 20 spreads
          if (parsed.length < 20) {
            const padded = [...parsed];
            for (let i = parsed.length; i < 20; i++) {
              padded.push(DEFAULT_40_PAGE_SPREADS[i]);
            }
            initialSpreads = padded;
          } else {
            initialSpreads = parsed;
          }
        }
      }
    } catch {
      // ignore
    }

    setSpreads(initialSpreads);
    // Auto-sync any base64 photos to public/photos on disk
    syncSpreadsToDisk(initialSpreads);

    const unsubscribe = subscribeCloudAlbum((cloudSpreads) => {
      if (Array.isArray(cloudSpreads) && cloudSpreads.length > 0) {
        setSpreads((prev) => (cloudSpreads.length >= prev.length ? cloudSpreads : prev));
      }
    });
    return () => unsubscribe();
  }, []);

  const saveSpreads = (newSpreads: PhotoSpread[]) => {
    setSpreads(newSpreads);
    saveCloudAlbum(newSpreads);
  };

  const currentSpread = spreads[currentSpreadIndex] || spreads[0];
  const totalSpreads = spreads.length;
  const totalPages = totalSpreads * 2;
  const leftPageNum = currentSpreadIndex * 2 + 1;
  const rightPageNum = currentSpreadIndex * 2 + 2;

  const handleNext = () => {
    if (currentSpreadIndex < totalSpreads - 1) {
      setDirection(1);
      setCurrentSpreadIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentSpreadIndex > 0) {
      setDirection(-1);
      setCurrentSpreadIndex((prev) => prev - 1);
    }
  };

  const handleAddSpread = () => {
    const newLeft = spreads.length * 2 + 1;
    const newRight = spreads.length * 2 + 2;
    const newSpread: PhotoSpread = {
      id: `spread-${spreads.length + 1}`,
      leftPhoto: `/photos/photo-${newLeft}.jpg`,
      rightPhoto: `/photos/photo-${newRight}.jpg`,
    };
    const updated = [...spreads, newSpread];
    saveSpreads(updated);
    setDirection(1);
    setCurrentSpreadIndex(updated.length - 1);
  };

  const handleDeleteCurrentSpread = () => {
    if (spreads.length <= 1) {
      const reset = [{ id: "spread-1", leftPhoto: null, rightPhoto: null }];
      saveSpreads(reset);
      return;
    }
    const updated = spreads.filter((_, idx) => idx !== currentSpreadIndex);
    saveSpreads(updated);
    setCurrentSpreadIndex((prev) => Math.max(0, prev - 1));
  };

  const handleRemovePhoto = (side: "left" | "right") => {
    const updated = spreads.map((sp, idx) => {
      if (idx === currentSpreadIndex) {
        return {
          ...sp,
          [side === "left" ? "leftPhoto" : "rightPhoto"]: null,
        };
      }
      return sp;
    });
    saveSpreads(updated);
  };

  const handleFileUpload = (side: "left" | "right", file: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const result = e.target?.result as string;
      if (result) {
        const pageNum = side === "left" ? leftPageNum : rightPageNum;
        const filename = `photo-${pageNum}.jpg`;
        const imageKey = `${currentSpread.id}-${side}`;
        setFailedImages((prev) => ({ ...prev, [imageKey]: false }));

        let finalUrl = result;

        // Save file directly to public/photos/ via API so it exists on disk for GitHub & Vercel
        try {
          const res = await fetch("/api/upload-photo", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ dataUrl: result, filename }),
          });
          const data = await res.json();
          if (data.success && data.url) {
            finalUrl = data.url;
            setSyncStatus(`Saved to public/photos/${filename}! Ready for Vercel.`);
            setTimeout(() => setSyncStatus(null), 3500);
          }
        } catch (err) {
          console.warn("Local API upload fallback:", err);
        }

        const updated = spreads.map((sp, idx) => {
          if (idx === currentSpreadIndex) {
            return {
              ...sp,
              [side === "left" ? "leftPhoto" : "rightPhoto"]: finalUrl,
            };
          }
          return sp;
        });
        saveSpreads(updated);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === "7860") {
      setIsOwnerUnlocked(true);
      setIsPinModalOpen(false);
      setPinInput("");
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  // 3D Flip Animation variants
  const spreadVariants = {
    enter: (dir: number) => ({
      rotateY: dir > 0 ? 30 : -30,
      opacity: 0,
      scale: 0.97,
    }),
    center: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.45,
        ease: [0.25, 1, 0.5, 1],
      },
    },
    exit: (dir: number) => ({
      rotateY: dir > 0 ? -30 : 30,
      opacity: 0,
      scale: 0.97,
      transition: {
        duration: 0.35,
        ease: [0.25, 1, 0.5, 1],
      },
    }),
  };

  const renderAlbumPage = (
    side: "left" | "right",
    photo: string | null,
    pageNum: number,
    inputRef: React.RefObject<HTMLInputElement>
  ) => {
    const imageKey = `${currentSpread.id}-${side}`;
    const showUploadPlaceholder = !photo || failedImages[imageKey];

    return (
      <div
        onContextMenu={(e) => e.preventDefault()}
        className={`p-5 sm:p-7 md:p-9 flex flex-col items-center justify-center bg-memorial-bg/50 relative select-none ${
          side === "left" ? "border-b md:border-b-0 md:border-r border-memorial-border" : ""
        }`}
      >
        {/* Page Stamp & Number */}
        <div
          className={`absolute top-3 ${
            side === "left" ? "left-4" : "right-4"
          } text-xs text-memorial-accent tracking-wider uppercase font-semibold font-mono flex items-center gap-1.5`}
        >
          <span>{language === "ur" ? `صفحہ ${pageNum}` : `Page ${pageNum}`}</span>
          <span className="text-[10px] text-memorial-textMuted">({side === "left" ? t.album.leftPage : t.album.rightPage})</span>
        </div>

        {/* Photo Frame */}
        <div className="w-full max-w-[380px] aspect-[4/3] sm:aspect-[1.15/1] rounded-2xl p-2.5 sm:p-3 bg-gradient-to-br from-memorial-card via-memorial-bg to-memorial-cardMuted border-2 border-memorial-border shadow-elevated relative group">
          {/* Inner Vintage Gold Matte Border */}
          <div className="w-full h-full rounded-xl overflow-hidden relative bg-black/5 dark:bg-black/30 border border-memorial-accent/30 flex items-center justify-center">
            {!showUploadPlaceholder && photo ? (
              <>
                <img
                  src={photo}
                  alt={`Album Page ${pageNum}`}
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                  className="w-full h-full object-cover photo-protected"
                  onError={() => {
                    setFailedImages((prev) => ({ ...prev, [imageKey]: true }));
                  }}
                />

                {/* If Owner Mode is Unlocked: Show Delete & Replace controls */}
                {isOwnerUnlocked ? (
                  <div className="absolute top-2 right-2 z-30 flex items-center gap-1.5 bg-black/75 backdrop-blur-md p-1 rounded-xl shadow-lg border border-amber-400/40">
                    <button
                      onClick={() => inputRef.current?.click()}
                      title="Replace photo for Page"
                      className="p-1.5 rounded-lg bg-white/20 hover:bg-white text-white hover:text-stone-900 transition-all text-xs flex items-center gap-1 font-semibold"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-amber-300" />
                      <span className="hidden sm:inline">Replace</span>
                    </button>
                    <button
                      onClick={() => handleRemovePhoto(side)}
                      title="Delete / Remove photo from Page"
                      className="p-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white transition-all text-xs flex items-center gap-1 font-semibold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                ) : (
                  /* Invisible Protective Shield: blocks right-click, drag, and mobile long-press save for relatives */
                  <div
                    className="absolute inset-0 z-10 select-none"
                    style={{ WebkitTouchCallout: "none", WebkitUserSelect: "none" }}
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                  />
                )}
              </>
            ) : (
              /* Empty Photo Mount Placeholder (Click to Add Photo) */
              <div
                onClick={() => inputRef.current?.click()}
                className="w-full h-full border-2 border-dashed border-memorial-accent/50 rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-memorial-accent/10 transition-all group/mount"
              >
                <div className="w-14 h-14 rounded-full bg-memorial-card border border-memorial-border shadow-sm flex items-center justify-center mb-3 text-memorial-accent group-hover/mount:scale-110 transition-transform">
                  <Camera className="w-7 h-7" />
                </div>
                <h4 className="font-heading text-base font-bold text-memorial-textMain">
                  {language === "ur" ? `صفحہ ${pageNum} پر تصویر لگائیں` : `Add Photo to Page ${pageNum}`}
                </h4>
                <p className="text-[11px] text-memorial-textMuted mt-1">
                  {t.album.uploadSubtitle}
                </p>
                <span className="mt-2 text-[10px] px-2 py-0.5 rounded bg-memorial-accent/15 text-memorial-accent font-mono font-medium">
                  photo-{pageNum}.jpg
                </span>
              </div>
            )}

            {/* Vintage Corner Brackets */}
            <div className="absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-memorial-accent pointer-events-none z-20" />
            <div className="absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-memorial-accent pointer-events-none z-20" />
            <div className="absolute bottom-1.5 left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 border-memorial-accent pointer-events-none z-20" />
            <div className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-memorial-accent pointer-events-none z-20" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="album-section"
      className="py-16 px-4 sm:px-6 max-w-6xl mx-auto"
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* Section Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-memorial-accent/15 text-memorial-accent text-xs font-semibold mb-3 border border-memorial-accent/30 shadow-sm">
          <BookOpen className="w-4 h-4" />
          <span>{language === "ur" ? "یادوں کی بیٹھک • ۴۰ صفحات (۲۰ پھیلاؤ)" : "40-Page Dedicated Photo Album"}</span>
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-memorial-textMain">
          {t.album.title}
        </h2>
        <p className="text-memorial-textMuted text-sm sm:text-base max-w-2xl mx-auto mt-2 leading-relaxed font-serif">
          {language === "ur"
            ? "۴۰ خوبصورت صفحات (۲۰ پھیلاؤ) پر مشتمل تصویری البم۔ آپ تصاویر یہاں کلک کر کے یا public/photos فولڈر میں photo-1.jpg سے photo-40.jpg تک رکھ سکتی ہیں۔"
            : "A 40-page dedicated family photo album (20 spreads). Photos are saved directly into your project's public/photos folder, fully ready for GitHub and Vercel deployment."}
        </p>

        {/* Sync Status Banner */}
        {syncStatus && (
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-600 dark:text-emerald-300 text-xs font-semibold shadow-sm animate-pulse">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>{syncStatus}</span>
          </div>
        )}

        {/* Owner Mode Status Banner when unlocked */}
        {isOwnerUnlocked && (
          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-amber-500/15 border border-amber-500/40 text-amber-700 dark:text-amber-300 text-xs font-semibold shadow-sm">
            <Unlock className="w-4 h-4 text-amber-500" />
            <span>Owner Mode Active: Delete duplicate photos, replace images, or sync to disk for Vercel.</span>
            <button
              onClick={() => syncSpreadsToDisk(spreads)}
              className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold hover:bg-emerald-700 transition-all flex items-center gap-1"
            >
              <Download className="w-3 h-3" />
              <span>Sync All to Folder</span>
            </button>
            <button
              onClick={() => setIsOwnerUnlocked(false)}
              className="px-2.5 py-1 rounded-lg bg-amber-500 text-stone-900 text-[11px] font-bold hover:bg-amber-400 transition-all"
            >
              Lock Now
            </button>
          </div>
        )}
      </div>

      {/* Hidden File Inputs */}
      <input
        type="file"
        ref={leftInputRef}
        accept="image/png, image/jpeg, image/jpg, image/webp"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.[0]) {
            handleFileUpload("left", e.target.files[0]);
            e.target.value = "";
          }
        }}
      />
      <input
        type="file"
        ref={rightInputRef}
        accept="image/png, image/jpeg, image/jpg, image/webp"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.[0]) {
            handleFileUpload("right", e.target.files[0]);
            e.target.value = "";
          }
        }}
      />

      {/* Realistic 3D Leather Photo Album Container */}
      <div className="relative mx-auto max-w-5xl" style={{ perspective: 2000 }}>
        {/* Outer 3D Leather Cover with Gold Stitching & Bevel */}
        <div className="relative rounded-3xl p-3.5 sm:p-7 md:p-8 bg-gradient-to-b from-[#38271C] via-[#2A1D15] to-[#1C130D] dark:from-[#241A12] dark:via-[#1A120D] dark:to-[#120B07] shadow-album-depth border-4 border-[#4E3727] dark:border-[#382619] transition-all">
          {/* Subtle Gilded Corner Brackets on the Leather Cover */}
          <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-amber-400/60 pointer-events-none rounded-tl-sm" />
          <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-amber-400/60 pointer-events-none rounded-tr-sm" />
          <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-amber-400/60 pointer-events-none rounded-bl-sm" />
          <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-amber-400/60 pointer-events-none rounded-br-sm" />

          {/* Golden Embossed Stitch Line */}
          <div className="absolute inset-2 sm:inset-3 border border-dashed border-amber-500/30 rounded-2xl pointer-events-none" />

          {/* Book Spine Bookmark Ribbon */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 w-7 h-10 bg-gradient-to-b from-rose-800 to-rose-950 rounded-b shadow-md flex items-end justify-center pb-1 border-x border-b border-rose-600/40">
            <span className="w-2 h-2 bg-amber-400 rounded-full inline-block shadow-sm" />
          </div>

          {/* Inside Album Spread: Two Clean Protected Photo Pages */}
          <div className="relative bg-memorial-card rounded-2xl overflow-hidden shadow-2xl border-2 border-memorial-border min-h-[460px] md:min-h-[520px] flex flex-col justify-between">
            {/* Center Book Crease / Spine Shadow for realistic 3D depth */}
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-12 bg-gradient-to-r from-transparent via-black/20 dark:via-black/50 to-transparent pointer-events-none z-20" />

            {/* Page Spread Animated Content */}
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={currentSpread.id}
                custom={direction}
                variants={spreadVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="grid grid-cols-1 md:grid-cols-2 flex-1 relative"
              >
                {renderAlbumPage("left", currentSpread.leftPhoto, leftPageNum, leftInputRef)}
                {renderAlbumPage("right", currentSpread.rightPhoto, rightPageNum, rightInputRef)}
              </motion.div>
            </AnimatePresence>

            {/* Navigation & Controls Bar */}
            <div className="p-4 bg-memorial-cardMuted border-t border-memorial-border flex flex-wrap items-center justify-between gap-3 z-30">
              {/* Previous Spread Button */}
              <button
                onClick={handlePrev}
                disabled={currentSpreadIndex === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-memorial-card text-memorial-textMain border border-memorial-border hover:bg-memorial-cardMuted shadow-sm active:scale-95"
              >
                <ChevronLeft className="w-4 h-4 text-memorial-accent" />
                <span>{t.album.prevSpread}</span>
              </button>

              {/* Spread & Page Counter */}
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <span className="text-xs font-mono font-medium text-memorial-accent">
                  {language === "ur"
                    ? `ورق ${currentSpreadIndex + 1} از ${totalSpreads} (صفحات ${leftPageNum} اور ${rightPageNum} از ${totalPages})`
                    : `Spread ${currentSpreadIndex + 1} of ${totalSpreads} (Pages ${leftPageNum} & ${rightPageNum} of ${totalPages})`}
                </span>
                <div className="flex items-center gap-1">
                  {spreads.map((sp, idx) => (
                    <button
                      key={sp.id}
                      onClick={() => {
                        setDirection(idx > currentSpreadIndex ? 1 : -1);
                        setCurrentSpreadIndex(idx);
                      }}
                      title={`Spread ${idx + 1} (Pages ${idx * 2 + 1} & ${idx * 2 + 2})`}
                      className={`h-2 rounded-full transition-all ${
                        idx === currentSpreadIndex
                          ? "w-6 bg-memorial-accent shadow-sm"
                          : "w-2 bg-memorial-border hover:bg-memorial-textMuted"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Action Buttons: Add Spread, Delete Spread (if owner), Next Spread, Secret Lock */}
              <div className="flex items-center gap-2">
                {/* Delete Entire Spread Button (Owner Only) */}
                {isOwnerUnlocked && spreads.length > 1 && (
                  <button
                    onClick={handleDeleteCurrentSpread}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-rose-600/15 text-rose-500 hover:bg-rose-600 hover:text-white border border-rose-500/30 transition-all active:scale-95"
                    title="Delete this entire page spread"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Delete Spread</span>
                  </button>
                )}

                <button
                  onClick={handleAddSpread}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-memorial-accent/15 text-memorial-accent hover:bg-memorial-accent hover:text-stone-900 border border-memorial-accent/30 transition-all active:scale-95"
                  title="Add two more pages to your photo album"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>{t.album.addSpreadBtn}</span>
                </button>

                <button
                  onClick={handleNext}
                  disabled={currentSpreadIndex === totalSpreads - 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-memorial-primary text-white hover:bg-memorial-primaryLight shadow-sm active:scale-95"
                >
                  <span>{t.album.nextSpread}</span>
                  <ChevronRight className="w-4 h-4 text-amber-300" />
                </button>

                {/* Secret Owner Lock Button */}
                {isOwnerUnlocked ? (
                  <button
                    onClick={() => setIsOwnerUnlocked(false)}
                    className="p-2 rounded-xl bg-amber-500 text-stone-900 hover:bg-amber-400 shadow-sm transition-all"
                    title="Owner Mode Unlocked (Click to lock)"
                  >
                    <Unlock className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setIsPinModalOpen(true)}
                    className="p-2 rounded-xl bg-memorial-card text-memorial-textMuted hover:text-memorial-accent border border-memorial-border transition-all"
                    title="Owner Lock (Enter PIN to delete/replace photos)"
                  >
                    <Lock className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Secret Owner Lock PIN Dialog Modal */}
      <AnimatePresence>
        {isPinModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-memorial-card rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-memorial-border text-center relative"
            >
              <button
                onClick={() => {
                  setIsPinModalOpen(false);
                  setPinInput("");
                  setPinError(false);
                }}
                className="absolute top-4 right-4 text-memorial-textMuted hover:text-memorial-textMain"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 rounded-full bg-memorial-accent/15 text-memorial-accent flex items-center justify-center mx-auto mb-3 border border-memorial-accent/30 shadow-sm">
                <KeyRound className="w-6 h-6" />
              </div>

              <h3 className="font-heading text-xl font-bold text-memorial-textMain">
                Owner Access (ایڈمن لاک)
              </h3>
              <p className="text-xs text-memorial-textMuted mt-1 mb-4 leading-relaxed">
                Enter your secret 4-digit PIN to unlock photo delete & replace controls. (Default PIN: <strong>7860</strong>)
              </p>

              <form onSubmit={handleVerifyPin} className="space-y-3">
                <input
                  type="password"
                  autoFocus
                  maxLength={6}
                  placeholder="Enter PIN (7860)"
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    setPinError(false);
                  }}
                  className="w-full text-center tracking-widest text-lg font-mono px-4 py-2.5 rounded-xl border border-memorial-border bg-memorial-cardMuted text-memorial-textMain focus:outline-none focus:border-memorial-accent"
                />

                {pinError && (
                  <div className="text-xs text-rose-500 flex items-center justify-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Incorrect PIN. Please try again.</span>
                  </div>
                )}

                <div className="flex items-center justify-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPinModalOpen(false);
                      setPinInput("");
                      setPinError(false);
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-memorial-textMuted bg-memorial-cardMuted hover:bg-memorial-border transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-memorial-primary hover:bg-memorial-primaryLight transition-all shadow-md"
                  >
                    Unlock Owner Mode
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
