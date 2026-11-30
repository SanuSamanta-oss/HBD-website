"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GiftConfig, GiftId, ScreenState } from "@/types/birthday";
import { useGiftSession } from "@/hooks/useGiftSession";
import { FloatingDecorations } from "@/components/FloatingDecorations";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { GiftSelectionScreen } from "@/components/GiftSelectionScreen";
import { GiftOpeningAnimation } from "@/components/GiftOpeningAnimation";
import { GiftCountdown } from "@/components/GiftCountdown";
import { BirthdayLetter } from "@/components/BirthdayLetter";
import { PhotoAlbum } from "@/components/PhotoAlbum";
import { VideoSurprise } from "@/components/VideoSurprise";
import { FinaleCelebration } from "@/components/FinaleCelebration";
import { GIFTS } from "@/config/gifts";

export default function HomePage() {
  const [screen, setScreen] = useState<ScreenState>("welcome");
  const [activeGift, setActiveGift] = useState<GiftConfig | null>(null);
  const [openedGifts, setOpenedGifts] = useState<Set<GiftId>>(() => new Set());
  const [sessionCounter, setSessionCounter] = useState(0);

  const handleReturnToGifts = useCallback(() => {
    setActiveGift(null);
    if (openedGifts.size >= GIFTS.length) {
      setScreen("finale");
    } else {
      setScreen("gifts");
    }
  }, [openedGifts.size]);

  const handleSelectGift = useCallback((gift: GiftConfig) => {
    setActiveGift(gift);
    setScreen("opening");
  }, []);

  const handleOpeningComplete = useCallback(() => {
    if (!activeGift) return;
    setOpenedGifts((prev) => {
      const next = new Set(prev);
      next.add(activeGift.id);
      return next;
    });
    setSessionCounter((c) => c + 1);
    setScreen("viewing");
  }, [activeGift]);

  const sessionKey =
    screen === "viewing" && activeGift
      ? `${activeGift.id}-${sessionCounter}`
      : null;

  const { remainingSeconds, progress } = useGiftSession({
    sessionKey,
    durationSeconds: activeGift?.durationSeconds ?? 12,
    isActive: screen === "viewing" && activeGift !== null,
    onExpire: handleReturnToGifts,
  });

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      <FloatingDecorations />

      <AnimatePresence mode="wait">
        {screen === "welcome" && (
          <WelcomeScreen
            key="welcome-screen"
            onAccepted={() => setScreen("gifts")}
          />
        )}

        {screen === "gifts" && (
          <GiftSelectionScreen
            key="gifts-screen"
            openedGifts={openedGifts}
            onSelectGift={handleSelectGift}
            onGoToFinale={() => setScreen("finale")}
          />
        )}

        {screen === "opening" && activeGift && (
          <GiftOpeningAnimation
            key={`opening-${activeGift.id}`}
            gift={activeGift}
            onComplete={handleOpeningComplete}
          />
        )}

        {screen === "viewing" && activeGift && (
          <motion.section
            key={`viewing-${sessionKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="relative z-10 flex min-h-screen w-full flex-col items-center px-4 py-6 sm:py-10"
          >
            <div className="mb-6 w-full max-w-5xl">
              <GiftCountdown
                remainingSeconds={remainingSeconds}
                progress={progress}
                hasTimer={activeGift.durationSeconds > 0}
                onReturnEarly={handleReturnToGifts}
              />
            </div>

            <div className="w-full flex-1 flex items-center justify-center pb-8">
              {activeGift.id === "letter" && <BirthdayLetter />}
              {activeGift.id === "album" && <PhotoAlbum />}
              {activeGift.id === "movie" && <VideoSurprise />}
            </div>
          </motion.section>
        )}

        {screen === "finale" && (
          <FinaleCelebration
            key="finale-screen"
            onBackToGifts={() => setScreen("gifts")}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
