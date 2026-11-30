"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";
import { BIRTHDAY_CONTENT } from "@/config/birthday-content";
import { TransparentVideo } from "./TransparentVideo";

interface WelcomeScreenProps {
  onAccepted: () => void;
}

const NO_OFFSETS = [
  { x: 0, y: 0, rotate: 0 },
  { x: 14, y: -6, rotate: 3 },
  { x: -16, y: 5, rotate: -3 },
  { x: 12, y: 8, rotate: 2 },
  { x: -10, y: -8, rotate: -2 },
];

export function WelcomeScreen({ onAccepted }: WelcomeScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [envelopeStage, setEnvelopeStage] = useState<"sealed" | "opening" | "open">(
    "sealed"
  );
  const [noClickCount, setNoClickCount] = useState(0);
  const [isCelebrating, setIsCelebrating] = useState(false);

  const transitionTimerRef = useRef<number | null>(null);
  const envelopeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      if (envelopeTimerRef.current !== null) {
        window.clearTimeout(envelopeTimerRef.current);
      }
    };
  }, []);

  const handleOpenEnvelope = () => {
    if (envelopeStage !== "sealed") return;
    if (prefersReducedMotion) {
      setEnvelopeStage("open");
      return;
    }
    setEnvelopeStage("opening");
    envelopeTimerRef.current = window.setTimeout(() => {
      setEnvelopeStage("open");
    }, 950);
  };

  const handleYesClick = () => {
    if (isCelebrating) return;
    setIsCelebrating(true);

    if (!prefersReducedMotion) {
      confetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.58 },
        colors: ["#FF8FB8", "#FFD1E3", "#D8B4FE", "#FDE68A", "#FF5C8A"],
      });

      window.setTimeout(() => {
        confetti({
          particleCount: 45,
          angle: 60,
          spread: 55,
          origin: { x: 0.15, y: 0.65 },
          colors: ["#FF8FB8", "#E9D5FF", "#FDE68A"],
        });
        confetti({
          particleCount: 45,
          angle: 120,
          spread: 55,
          origin: { x: 0.85, y: 0.65 },
          colors: ["#FF8FB8", "#E9D5FF", "#FDE68A"],
        });
      }, 220);
    }

    transitionTimerRef.current = window.setTimeout(() => {
      onAccepted();
    }, 2600);
  };

  const handleNoClick = () => {
    if (isCelebrating) return;
    setNoClickCount((prev) => prev + 1);
  };

  const playfulMessage =
    noClickCount > 0
      ? BIRTHDAY_CONTENT.welcome.noPlayfulMessages[
          (noClickCount - 1) % BIRTHDAY_CONTENT.welcome.noPlayfulMessages.length
        ]
      : null;

  const noOffset = NO_OFFSETS[noClickCount % NO_OFFSETS.length];

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, scale: 0.97 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-[100dvh] w-full items-center justify-center px-4 py-6 sm:py-10"
    >
      <AnimatePresence mode="wait">
        {envelopeStage !== "open" ? (
          /* === SEALED / OPENING ENVELOPE === */
          <motion.div
            key="envelope-stage"
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full max-w-md flex-col items-center"
          >
            <motion.button
              type="button"
              onClick={handleOpenEnvelope}
              whileHover={
                envelopeStage === "sealed" && !prefersReducedMotion
                  ? { scale: 1.03, y: -4 }
                  : undefined
              }
              whileTap={
                envelopeStage === "sealed" && !prefersReducedMotion
                  ? { scale: 0.98 }
                  : undefined
              }
              aria-label="Open birthday envelope"
              className="group relative w-full cursor-pointer focus:outline-none"
            >
              {/* Soft glow behind envelope */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-pink-200/45 via-rose-100/40 to-purple-200/45 blur-2xl"
              />

              <div
                className="relative mx-auto h-56 sm:h-72 w-full"
                style={{ perspective: "1100px" }}
              >
                {/* Envelope Back Body */}
                <div className="absolute inset-0 rounded-[2rem] border border-pink-200/90 bg-gradient-to-b from-[#FFE6F0] to-[#FFD5E5] shadow-[0_22px_55px_-14px_rgba(235,120,175,0.45)]" />

                {/* Card peeking & sliding smoothly out when opening */}
                <motion.div
                  initial={{ y: 16, scale: 0.92, opacity: 0.95 }}
                  animate={
                    envelopeStage === "opening"
                      ? { y: -84, scale: 1, opacity: 1 }
                      : { y: 16, scale: 0.92, opacity: 0.95 }
                  }
                  transition={{
                    duration: 0.72,
                    delay: envelopeStage === "opening" ? 0.22 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-x-5 top-4 bottom-6 z-10 flex flex-col items-center justify-start rounded-3xl border border-rose-100 bg-white/95 px-6 pt-6 shadow-md"
                >
                  <span className="rounded-full bg-gradient-to-r from-pink-100 via-rose-50 to-purple-100 px-4 py-1 text-[11px] font-semibold text-rose-700 border border-pink-200/60">
                    A Special Message
                  </span>
                  <p className="mt-3 font-display text-lg sm:text-xl font-semibold text-[#4A2839]">
                    Heyyy! Someone has a little surprise waiting for you...
                  </p>
                </motion.div>

                {/* Envelope Front Pocket (left/right/bottom folds) */}
                <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[2rem]">
                  <svg
                    viewBox="0 0 400 260"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                  >
                    <defs>
                      <linearGradient id="envLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFE9F2" />
                        <stop offset="100%" stopColor="#FFD2E4" />
                      </linearGradient>
                      <linearGradient id="envBottom" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FFDCEB" />
                        <stop offset="100%" stopColor="#FFC8DE" />
                      </linearGradient>
                    </defs>
                    {/* Left fold */}
                    <path d="M0 0 L205 145 L0 260 Z" fill="url(#envLeft)" />
                    {/* Right fold */}
                    <path d="M400 0 L195 145 L400 260 Z" fill="url(#envLeft)" />
                    {/* Bottom fold */}
                    <path
                      d="M0 260 L200 124 L400 260 Z"
                      fill="url(#envBottom)"
                      stroke="#F9B8D2"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                {/* Top Envelope Flap — smoothly rotates open */}
                <motion.div
                  initial={{ rotateX: 0 }}
                  animate={
                    envelopeStage === "opening"
                      ? { rotateX: -175 }
                      : { rotateX: 0 }
                  }
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    transformOrigin: "top center",
                    transformStyle: "preserve-3d",
                    zIndex: envelopeStage === "opening" ? 5 : 30,
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-[56%]"
                >
                  <svg
                    viewBox="0 0 400 150"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[0_6px_12px_rgba(219,122,163,0.22)]"
                  >
                    <path
                      d="M12 0 L388 0 Q400 0 392 12 L212 140 Q200 148 188 140 L8 12 Q0 0 12 0 Z"
                      fill="#FFEAF2"
                      stroke="#F9B8D2"
                      strokeWidth="1.8"
                    />
                  </svg>
                </motion.div>

                {/* Heart Wax Seal */}
                <motion.div
                  initial={{ scale: 1, opacity: 1 }}
                  animate={
                    envelopeStage === "opening"
                      ? { scale: 0.6, opacity: 0, y: -18 }
                      : prefersReducedMotion
                      ? undefined
                      : { scale: [1, 1.07, 1] }
                  }
                  transition={
                    envelopeStage === "opening"
                      ? { duration: 0.3, ease: "easeOut" }
                      : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
                  }
                  className="pointer-events-none absolute top-[46%] left-1/2 z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 via-pink-500 to-rose-600 shadow-[0_8px_22px_rgba(225,75,120,0.45)] ring-4 ring-white/85"
                >
                  <Heart className="h-6 w-6 fill-white text-white" />
                </motion.div>
              </div>

              <motion.p
                animate={
                  envelopeStage === "opening"
                    ? { opacity: 0 }
                    : { opacity: [0.7, 1, 0.7] }
                }
                transition={{ duration: 2, repeat: Infinity }}
                className="mt-6 text-center font-handwriting text-2xl sm:text-3xl font-semibold text-rose-600"
              >
                Tap to open
              </motion.p>
            </motion.button>
          </motion.div>
        ) : (
          /* === OPENED WELCOME CARD === */
          <motion.div
            key="welcome-card"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 28, scale: 0.94 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl rounded-[2rem] sm:rounded-[2.25rem] border border-pink-100/90 bg-white/80 p-5 sm:p-11 text-center shadow-[0_20px_60px_-15px_rgba(244,143,184,0.32)] backdrop-blur-md"
          >
            {/* Cute top badge */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto mb-6 inline-flex items-center rounded-full bg-gradient-to-r from-pink-100 via-rose-50 to-purple-100 px-5 py-1.5 text-xs sm:text-sm font-semibold text-rose-700 shadow-sm border border-pink-200/60"
            >
              <span>A Special Message</span>
            </motion.div>

            {/* Main heading */}
            <h1 className="font-display text-2xl sm:text-4xl font-semibold leading-snug text-[#4A2839] tracking-tight">
              {BIRTHDAY_CONTENT.welcome.heading}
            </h1>

            <AnimatePresence mode="wait">
              {!isCelebrating ? (
                <motion.div
                  key="question-state"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="mt-5 font-handwriting text-3xl sm:text-4xl font-semibold text-pink-600">
                    {BIRTHDAY_CONTENT.welcome.question}
                  </p>

                  {/* Cute kitten photo below "Are you excited?" */}
                  <motion.div
                    initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    className="mx-auto mt-4 flex justify-center"
                  >
                    <div className="overflow-hidden rounded-3xl border-4 border-pink-100 bg-rose-50/60 shadow-[0_12px_30px_-10px_rgba(244,143,184,0.45)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/welcome-kitten.jpg"
                        alt="Cute shy kitten"
                        className="h-44 w-36 sm:h-48 sm:w-40 object-cover"
                      />
                    </div>
                  </motion.div>

                  {/* Playful NO response area */}
                  <div className="min-h-[3.25rem] mt-4 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      {playfulMessage && (
                        <motion.p
                          key={`${noClickCount}-${playfulMessage}`}
                          initial={{ opacity: 0, y: 6, scale: 0.94 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.94 }}
                          transition={{ duration: 0.28 }}
                          className="inline-block rounded-2xl bg-purple-50/90 px-4 py-2 text-sm sm:text-base font-medium text-purple-800 border border-purple-200/70 shadow-sm"
                        >
                          {playfulMessage}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <motion.button
                      type="button"
                      onClick={handleYesClick}
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.06, y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                      animate={
                        noClickCount > 0 && !prefersReducedMotion
                          ? {
                              scale: [1, 1.05, 1],
                              boxShadow: [
                                "0 10px 25px -5px rgba(244,114,182,0.45)",
                                "0 14px 32px -4px rgba(244,114,182,0.65)",
                                "0 10px 25px -5px rgba(244,114,182,0.45)",
                              ],
                            }
                          : undefined
                      }
                      transition={{ duration: 1.4, repeat: noClickCount > 0 ? Infinity : 0 }}
                      className="w-full sm:w-auto min-w-[175px] cursor-pointer rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 px-8 py-4 text-base sm:text-lg font-bold text-white shadow-[0_10px_28px_-6px_rgba(244,114,182,0.55)] transition-shadow hover:shadow-[0_14px_34px_-6px_rgba(244,114,182,0.75)] focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300"
                    >
                      {BIRTHDAY_CONTENT.welcome.yesButton}
                    </motion.button>

                    <motion.button
                      type="button"
                      onClick={handleNoClick}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                              x: noOffset.x,
                              y: noOffset.y,
                              rotate: noOffset.rotate,
                            }
                      }
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      className="w-full sm:w-auto min-w-[155px] cursor-pointer rounded-full border border-purple-200/80 bg-gradient-to-r from-purple-100/90 via-pink-50 to-lavender-100 px-7 py-3.5 text-base font-semibold text-purple-900 shadow-[0_8px_20px_-6px_rgba(167,139,250,0.35)] hover:from-purple-100 hover:to-pink-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-200"
                    >
                      {BIRTHDAY_CONTENT.welcome.noButton}
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="celebration-state"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="mt-7 flex flex-col items-center gap-4"
                >
                  <p className="font-handwriting text-3xl sm:text-4xl font-bold text-rose-600">
                    {BIRTHDAY_CONTENT.welcome.yesCelebrationMessage}
                  </p>

                  <TransparentVideo
                    src="/videos/welcome-celebration.mp4"
                    ariaLabel="Cute bunny celebrating with confetti"
                    className="h-44 w-56 sm:h-48 sm:w-64"
                  />

                  <p className="text-sm text-[#7E576B]">
                    Unwrapping your surprises...
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
