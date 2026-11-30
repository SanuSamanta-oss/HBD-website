"use client";

import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { GiftConfig } from "@/types/birthday";

interface GiftOpeningAnimationProps {
  gift: GiftConfig;
  onComplete: () => void;
}

const BURST_PARTICLES = [
  { id: 1, x: -115, y: -135, rotate: -35, size: 22, color: "#FF6FA5", type: "heart" },
  { id: 2, x: 110, y: -145, rotate: 28, size: 20, color: "#C084FC", type: "star" },
  { id: 3, x: -70, y: -185, rotate: -15, size: 18, color: "#FBBF24", type: "star" },
  { id: 4, x: 75, y: -180, rotate: 22, size: 22, color: "#FF8FB8", type: "heart" },
  { id: 5, x: 0, y: -200, rotate: 0, size: 24, color: "#F472B6", type: "star" },
  { id: 6, x: -145, y: -85, rotate: -45, size: 16, color: "#DDD6FE", type: "star" },
  { id: 7, x: 145, y: -90, rotate: 45, size: 16, color: "#FDE68A", type: "heart" },
  { id: 8, x: -35, y: -150, rotate: -10, size: 14, color: "#FDA4AF", type: "star" },
  { id: 9, x: 40, y: -155, rotate: 18, size: 14, color: "#C4B5FD", type: "heart" },
];

/**
 * 8-Step Gift Opening Sequence:
 * 1. Selected box stops bouncing
 * 2. Moves slightly upward and scales larger
 * 3. Ribbon loosens and disappears smoothly
 * 4. Lid separates from the box
 * 5. Lid rotates and flies upward/backward
 * 6. Burst of glowing particles, stars, and confetti emerges from inside
 * 7. Bright soft glow emerges from the box
 * 8. Transitions smoothly into the revealed gift content
 */
export function GiftOpeningAnimation({ gift, onComplete }: GiftOpeningAnimationProps) {
  const prefersReducedMotion = useReducedMotion();
  const { palette } = gift;
  const uid = `opening-${gift.id}`;

  useEffect(() => {
    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(onComplete, 450);
      return () => window.clearTimeout(quickTimer);
    }

    const confettiTimer = window.setTimeout(() => {
      confetti({
        particleCount: 75,
        spread: 80,
        startVelocity: 38,
        origin: { y: 0.56 },
        colors: ["#FF8FB8", "#FFD1E3", "#D8B4FE", "#FDE68A", "#FF4D79"],
      });
    }, 820);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 1780);

    return () => {
      window.clearTimeout(confettiTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center px-4"
    >
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, -8] }}
        transition={{ duration: 1.7, times: [0, 0.2, 0.75, 1] }}
        className="mb-8 font-handwriting text-3xl sm:text-4xl font-semibold text-rose-600"
      >
        Unwrapping {gift.title}...
      </motion.p>

      {/* Step 2: Gift moves slightly upward and becomes larger */}
      <motion.div
        initial={{ y: 12, scale: 0.92 }}
        animate={{ y: -16, scale: 1.15 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center"
      >
        {/* Step 7: Bright soft glow emerging from inside the box */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: [0, 0, 0.95, 1], scale: [0.3, 0.4, 1.35, 1.85] }}
          transition={{ duration: 1.6, times: [0, 0.45, 0.75, 1], ease: "easeOut" }}
          className="pointer-events-none absolute top-14 h-44 w-44 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255,245,215,0.95) 0%, rgba(255,165,205,0.75) 55%, transparent 75%)",
          }}
        />

        {/* Step 6: Burst of glowing particles and stars from inside the box */}
        {!prefersReducedMotion &&
          BURST_PARTICLES.map((p) => (
            <motion.div
              key={p.id}
              aria-hidden="true"
              initial={{ opacity: 0, x: 0, y: 10, scale: 0.2, rotate: 0 }}
              animate={{
                opacity: [0, 0, 1, 0],
                x: [0, 0, p.x * 0.75, p.x],
                y: [10, 10, p.y * 0.75, p.y],
                scale: [0.2, 0.2, 1.15, 0.5],
                rotate: [0, 0, p.rotate, p.rotate * 1.4],
              }}
              transition={{
                duration: 1.55,
                times: [0, 0.48, 0.78, 1],
                ease: "easeOut",
              }}
              className="pointer-events-none absolute z-30"
            >
              {p.type === "heart" ? (
                <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              ) : (
                <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
                  <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
                </svg>
              )}
            </motion.div>
          ))}

        {/* Box SVG with separately animated Ribbon and Lid */}
        <svg
          viewBox="0 0 220 220"
          className="relative z-20 h-full w-full overflow-visible drop-shadow-[0_14px_24px_rgba(140,60,90,0.2)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={`${uid}-ribbon`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF526B" />
              <stop offset="50%" stopColor="#E62445" />
              <stop offset="100%" stopColor="#B81230" />
            </linearGradient>
          </defs>

          {/* Inner box glow cavity (visible once lid lifts) */}
          <motion.path
            d="M110 68 L175 96 L110 124 L45 96 Z"
            fill="#FFF7D6"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1] }}
            transition={{ duration: 1.2, times: [0, 0.5, 0.8] }}
          />

          {/* Box Body */}
          <path
            d="M42 96 L110 124 L110 192 Q110 196 106 194 L46 168 Q42 166 42 161 Z"
            fill={palette.boxMid}
            stroke="#C97A98"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M178 96 L110 124 L110 192 Q110 196 114 194 L174 168 Q178 166 178 161 Z"
            fill={palette.boxDark}
            stroke="#C97A98"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Step 3: Body ribbons loosen and fade away */}
          <motion.g
            initial={{ opacity: 1, scaleY: 1 }}
            animate={{ opacity: [1, 1, 0], scaleY: [1, 1.05, 0.85] }}
            transition={{ duration: 0.75, times: [0, 0.35, 1], ease: "easeOut" }}
            style={{ transformOrigin: "110px 145px" }}
          >
            <path d="M68 107 L85 114 L85 185 L68 178 Z" fill={`url(#${uid}-ribbon)`} />
            <path d="M135 114 L152 107 L152 178 L135 185 Z" fill={`url(#${uid}-ribbon)`} />
          </motion.g>

          {/* Step 4 & 5: Lid separates, rotates, and flies upward/backward */}
          <motion.g
            initial={{ y: 0, x: 0, rotate: 0, opacity: 1 }}
            animate={{
              y: [0, 0, -28, -110],
              x: [0, 0, -8, -32],
              rotate: [0, 0, -8, -24],
              opacity: [1, 1, 1, 0],
            }}
            transition={{
              duration: 1.45,
              times: [0, 0.38, 0.58, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: "110px 90px" }}
          >
            {/* Lid rims & top */}
            <path
              d="M34 78 L110 109 L110 128 Q110 131 107 129 L37 100 Q34 98 34 94 Z"
              fill={palette.lidSide}
              stroke="#C97A98"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M186 78 L110 109 L110 128 Q110 131 113 129 L183 100 Q186 98 186 94 Z"
              fill={palette.lidRim}
              stroke="#C97A98"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M110 48 L184 77 Q187 78 184 80 L110 110 L36 80 Q33 78 36 77 Z"
              fill={palette.lidTop}
              stroke="#C97A98"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Lid Ribbon & Bow untying slightly earlier */}
            <motion.g
              initial={{ opacity: 1, scale: 1, y: 0 }}
              animate={{ opacity: [1, 0.9, 0], scale: [1, 1.12, 1.25], y: [0, -10, -24] }}
              transition={{ duration: 0.72, times: [0, 0.45, 1], ease: "easeOut" }}
              style={{ transformOrigin: "110px 68px" }}
            >
              <path d="M62 67 L81 59 L157 90 L139 98 Z" fill={`url(#${uid}-ribbon)`} />
              <path d="M139 59 L158 67 L82 98 L63 90 Z" fill={`url(#${uid}-ribbon)`} />
              <path
                d="M107 68 C88 42, 46 34, 48 60 C50 82, 86 78, 107 72 Z"
                fill={`url(#${uid}-ribbon)`}
                stroke="#A8102C"
                strokeWidth="1.8"
              />
              <path
                d="M113 68 C132 42, 174 34, 172 60 C170 82, 134 78, 113 72 Z"
                fill={`url(#${uid}-ribbon)`}
                stroke="#A8102C"
                strokeWidth="1.8"
              />
              <rect
                x="100"
                y="58"
                width="20"
                height="18"
                rx="8"
                fill="#E82042"
                stroke="#A8102C"
                strokeWidth="1.8"
              />
            </motion.g>
          </motion.g>
        </svg>
      </motion.div>
    </motion.div>
  );
}
