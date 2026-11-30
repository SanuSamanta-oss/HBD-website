"use client";

import React from "react";
import { motion } from "framer-motion";
import { GiftConfig, GiftId } from "@/types/birthday";
import { BIRTHDAY_CONTENT } from "@/config/birthday-content";
import { GIFTS } from "@/config/gifts";
import { GiftBox } from "./GiftBox";
import { Sparkles } from "lucide-react";

interface GiftSelectionScreenProps {
  openedGifts: Set<GiftId>;
  onSelectGift: (gift: GiftConfig) => void;
  onGoToFinale?: () => void;
}

export function GiftSelectionScreen({
  openedGifts,
  onSelectGift,
  onGoToFinale,
}: GiftSelectionScreenProps) {
  const allOpened = openedGifts.size >= GIFTS.length;
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-4 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-pink-200/70 bg-white/80 px-4 py-1.5 text-xs sm:text-sm font-semibold text-rose-600 shadow-xs backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5 text-pink-500" />
          <span>Pick any gift to unwrap</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#4A2839]">
          {BIRTHDAY_CONTENT.giftSelection.heading}
        </h1>
        <p className="mt-3 font-handwriting text-2xl sm:text-3xl text-pink-600">
          {BIRTHDAY_CONTENT.giftSelection.subheading}
        </p>
      </div>

      {/* Three Large Gift Boxes */}
      <div className="mt-10 sm:mt-12 grid w-full max-w-5xl grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-6 lg:gap-8 place-items-center">
        {GIFTS.map((gift, index) => (
          <GiftBox
            key={gift.id}
            gift={gift}
            index={index}
            isOpened={openedGifts.has(gift.id)}
            openedBadge={BIRTHDAY_CONTENT.giftSelection.openedBadge}
            reopenHint={BIRTHDAY_CONTENT.giftSelection.reopenHint}
            onSelect={onSelectGift}
          />
        ))}
      </div>

      {allOpened && onGoToFinale && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          onClick={onGoToFinale}
          className="mt-10 inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 px-7 py-3.5 text-base font-bold text-white shadow-[0_12px_30px_-6px_rgba(244,114,182,0.55)]"
        >
          <span>Go to Final Celebration 🎈</span>
        </motion.button>
      )}
    </motion.section>
  );
}
