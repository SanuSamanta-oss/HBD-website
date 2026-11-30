"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Heart, Camera, Sparkles } from "lucide-react";
import { BIRTHDAY_CONTENT } from "@/config/birthday-content";
import { PhotoMemory } from "@/types/birthday";

const TAPE_CLASSES: Record<NonNullable<PhotoMemory["tapeColor"]>, string> = {
  pink: "bg-pink-200/80 border-pink-300/50",
  lavender: "bg-purple-200/80 border-purple-300/50",
  peach: "bg-amber-200/75 border-amber-300/50",
  mint: "bg-emerald-200/75 border-emerald-300/50",
};

const ORIENTATION_ASPECT: Record<PhotoMemory["orientation"], string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export function PhotoAlbum() {
  const prefersReducedMotion = useReducedMotion();
  const { album } = BIRTHDAY_CONTENT;
  const photos = album.photos;
  const perPage = Math.max(1, album.photosPerPage);
  const totalPages = Math.max(1, Math.ceil(photos.length / perPage));

  const [currentPage, setCurrentPage] = useState(0);
  const [pageDirection, setPageDirection] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const visiblePhotos = photos.slice(
    currentPage * perPage,
    currentPage * perPage + perPage
  );

  const goToPage = (nextPage: number) => {
    if (nextPage < 0 || nextPage >= totalPages) return;
    setPageDirection(nextPage > currentPage ? 1 : -1);
    setCurrentPage(nextPage);
  };

  const openLightbox = (globalIndex: number) => {
    setLightboxIndex(globalIndex);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrevPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNextPhoto = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrevPhoto();
      if (e.key === "ArrowRight") showNextPhoto();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrevPhoto, showNextPhoto]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) showNextPhoto();
      else showPrevPhoto();
    }
    touchStartX.current = null;
  };

  const activeLightboxPhoto =
    lightboxIndex !== null ? photos[lightboxIndex] ?? null : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-5xl"
    >
      {/* Scrapbook Container */}
      <div className="paper-texture relative rounded-[2.25rem] border border-pink-200/80 p-5 sm:p-9 shadow-[0_22px_60px_-16px_rgba(198,136,216,0.35)]">
        {/* Heading */}
        <div className="text-center">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-purple-100/80 px-3.5 py-1 text-xs font-bold text-purple-700">
            <Camera className="h-3.5 w-3.5" />
            <span>Scrapbook Album</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A2839]">
            {album.heading}
          </h2>
          <p className="mt-1.5 font-handwriting text-2xl sm:text-3xl text-pink-600">
            {album.subheading}
          </p>
        </div>

        {/* Scrapbook Page Content with Smooth Page Turn/Slide */}
        <div className="mt-7 overflow-hidden">
          <AnimatePresence mode="wait" custom={pageDirection}>
            <motion.div
              key={currentPage}
              custom={pageDirection}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: pageDirection * 40 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: pageDirection * -40 }
              }
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="columns-1 sm:columns-2 gap-7 space-y-7 py-3 px-2"
            >
              {visiblePhotos.map((photo, idx) => {
                const globalIndex = currentPage * perPage + idx;
                const hasValidSrc = Boolean(photo.src) && !brokenImages[photo.id];
                const tapeStyle = TAPE_CLASSES[photo.tapeColor ?? "pink"];

                return (
                  <motion.button
                    key={photo.id}
                    type="button"
                    onClick={() => openLightbox(globalIndex)}
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : { scale: 1.03, rotate: 0, y: -4 }
                    }
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    style={{ rotate: prefersReducedMotion ? 0 : photo.rotation ?? 0 }}
                    className="group relative flex w-full break-inside-avoid cursor-pointer flex-col rounded-3xl border border-rose-100 bg-white p-3.5 pb-5 text-left shadow-[0_12px_30px_-10px_rgba(120,70,95,0.22)] transition-shadow hover:shadow-[0_18px_38px_-10px_rgba(235,120,175,0.35)] focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300"
                  >
                    {/* Washi Tape */}
                    <span
                      aria-hidden="true"
                      className={`absolute -top-2.5 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-2 rounded-md border shadow-xs backdrop-blur-xs ${tapeStyle}`}
                    />

                    {/* Polaroid Image Frame (adapts to the photo's exact natural aspect ratio) */}
                    <div className="relative w-full overflow-hidden rounded-2xl bg-rose-50/40">
                      {hasValidSrc ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [photo.id]: true }))
                          }
                          className="block h-auto w-full rounded-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div
                          className={`flex w-full flex-col items-center justify-center p-5 text-center ${
                            ORIENTATION_ASPECT[photo.orientation]
                          }`}
                          style={{
                            background:
                              photo.placeholderTheme?.gradient ??
                              "linear-gradient(135deg, #FFE2EC 0%, #EAD9FF 100%)",
                          }}
                        >
                          <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-rose-700 shadow-xs">
                            {photo.placeholderTheme?.label ?? "Photo Placeholder"}
                          </span>
                          <span className="mt-2 text-[11px] font-medium text-[#6A3B52]/80">
                            Tap to preview lightbox
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Handwritten Caption & Optional Date */}
                    <div className="mt-3.5 px-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-handwriting text-2xl font-semibold leading-snug text-[#4A2839]">
                          {photo.caption}
                        </p>
                        <Heart className="mt-1 h-4 w-4 shrink-0 fill-pink-300 text-pink-400" />
                      </div>
                      {photo.date && (
                        <p className="mt-0.5 text-xs font-semibold text-purple-500">
                          {photo.date}
                        </p>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Album Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 0}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-pink-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#5E3549] shadow-xs transition hover:bg-pink-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Prev Page</span>
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goToPage(idx)}
                  aria-label={`Go to album page ${idx + 1}`}
                  className={`h-2.5 cursor-pointer rounded-full transition-all ${
                    idx === currentPage
                      ? "w-7 bg-pink-400"
                      : "w-2.5 bg-pink-200 hover:bg-pink-300"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages - 1}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-pink-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#5E3549] shadow-xs transition hover:bg-pink-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Next Page</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeLightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex items-center justify-center bg-rose-950/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-2xl flex-col items-center rounded-[2rem] bg-white p-4 sm:p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo"
                className="absolute top-3 right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-pink-100 text-rose-700 transition hover:bg-pink-200"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex max-h-[60vh] w-full items-center justify-center overflow-hidden rounded-2xl bg-rose-50/60">
                {activeLightboxPhoto.src && !brokenImages[activeLightboxPhoto.id] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeLightboxPhoto.src}
                    alt={activeLightboxPhoto.alt}
                    className="max-h-[58vh] w-auto max-w-full object-contain rounded-xl"
                  />
                ) : (
                  <div
                    className="flex h-72 sm:h-80 w-full flex-col items-center justify-center p-6 text-center"
                    style={{
                      background:
                        activeLightboxPhoto.placeholderTheme?.gradient ??
                        "linear-gradient(135deg, #FFE2EC 0%, #EAD9FF 100%)",
                    }}
                  >
                    <Sparkles className="h-8 w-8 text-pink-500 mb-2" />
                    <p className="text-sm font-bold text-rose-800">
                      {activeLightboxPhoto.placeholderTheme?.label ??
                        "Photo Placeholder"}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 w-full text-center px-2">
                <p className="font-handwriting text-3xl font-bold text-[#4A2839]">
                  {activeLightboxPhoto.caption}
                </p>
                {activeLightboxPhoto.date && (
                  <p className="mt-0.5 text-xs font-semibold text-purple-600">
                    {activeLightboxPhoto.date}
                  </p>
                )}
                {activeLightboxPhoto.description && (
                  <p className="mt-2 text-sm text-[#7E576B]">
                    {activeLightboxPhoto.description}
                  </p>
                )}
              </div>

              {/* Lightbox Navigation */}
              <div className="mt-5 flex w-full items-center justify-between">
                <button
                  type="button"
                  onClick={showPrevPhoto}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-pink-50 px-4 py-2 text-xs sm:text-sm font-semibold text-rose-700 hover:bg-pink-100"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <span className="text-xs font-semibold text-[#7E576B]">
                  {(lightboxIndex ?? 0) + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={showNextPhoto}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-pink-50 px-4 py-2 text-xs sm:text-sm font-semibold text-rose-700 hover:bg-pink-100"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
