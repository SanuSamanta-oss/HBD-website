"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { GiftConfig } from "@/types/birthday";
import { Check, Sparkles } from "lucide-react";

interface GiftBoxProps {
  gift: GiftConfig;
  index: number;
  isOpened: boolean;
  openedBadge: string;
  reopenHint: string;
  onSelect: (gift: GiftConfig) => void;
}

export function GiftBox({
  gift,
  index,
  isOpened,
  openedBadge,
  reopenHint,
  onSelect,
}: GiftBoxProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const bounceDelay = index * 0.35;
  const { palette } = gift;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center"
    >
      <motion.button
        type="button"
        onClick={() => onSelect(gift)}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
        aria-label={`${gift.numberLabel}: ${gift.title}. ${
          isOpened ? reopenHint : gift.ctaLabel
        }`}
        className="group relative flex w-full max-w-[260px] sm:max-w-[270px] cursor-pointer flex-col items-center rounded-[2rem] border border-white/80 bg-white/65 px-5 pt-7 pb-6 shadow-[0_14px_40px_-14px_rgba(224,140,180,0.32)] backdrop-blur-md transition-shadow hover:shadow-[0_22px_50px_-12px_rgba(235,120,175,0.45)] focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300"
      >
        {/* Soft hover glow behind gift */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: isHovered ? 0.9 : 0.25, scale: isHovered ? 1.08 : 0.95 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute top-10 h-36 w-36 rounded-full blur-2xl"
          style={{ background: palette.glowColor }}
        />

        {/* Top badge: Gift Number + Opened indicator */}
        <div className="relative z-10 mb-3 flex items-center gap-2">
          <span
            className="rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wider shadow-xs"
            style={{ backgroundColor: palette.badgeBg, color: palette.badgeText }}
          >
            {gift.numberLabel}
          </span>
          {isOpened && (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-1 text-[11px] font-bold text-rose-700">
              <Check className="h-3 w-3" />
              {openedBadge}
            </span>
          )}
        </div>

        {/* Hover floating tooltip label */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? -4 : 4,
            scale: isHovered ? 1 : 0.92,
          }}
          transition={{ duration: 0.22 }}
          className="pointer-events-none relative z-20 mb-1 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-rose-600 shadow-md border border-pink-100"
        >
          <Sparkles className="h-3 w-3 text-pink-500" />
          <span>{isOpened ? "Surprise inside!" : "Open me!"}</span>
        </motion.div>

        {/* Bouncing 3D Cartoon Gift Box */}
        <div className="relative z-10 flex h-44 w-44 sm:h-48 sm:w-48 items-center justify-center">
          {/* Ground shadow */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    scaleX: [1, 0.78, 1.08, 1],
                    scaleY: [1, 0.85, 1.05, 1],
                    opacity: [0.35, 0.18, 0.42, 0.35],
                  }
            }
            transition={{
              duration: 1.9,
              delay: bounceDelay,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.45, 0.82, 1],
            }}
            className="absolute bottom-2 h-6 w-28 rounded-full bg-rose-900/20 blur-md"
          />

          {/* Bouncing box wrapper with squash-and-stretch */}
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -20, 2, 0],
                    scaleX: [1, 0.96, 1.07, 1],
                    scaleY: [1, 1.05, 0.92, 1],
                    rotate: [0, index % 2 === 0 ? -2.2 : 2.2, index % 2 === 0 ? 1.4 : -1.4, 0],
                  }
            }
            transition={{
              duration: 1.9,
              delay: bounceDelay,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.45, 0.82, 1],
            }}
            style={{ transformOrigin: "center bottom" }}
            className="h-full w-full"
          >
            <GiftBoxSVG
              palette={palette}
              wiggleBow={isHovered && !prefersReducedMotion}
              uniqueId={gift.id}
            />
          </motion.div>
        </div>

        {/* Gift Title & CTA */}
        <div className="relative z-10 mt-2 text-center">
          <h3 className="font-display text-lg sm:text-xl font-semibold text-[#4A2839]">
            {gift.title}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#7E576B]">{gift.subtitle}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 px-4 py-1.5 text-xs font-bold text-rose-700 transition-transform group-hover:scale-105">
            {isOpened ? reopenHint : gift.ctaLabel}
          </span>
        </div>
      </motion.button>
    </motion.div>
  );
}

interface GiftBoxSVGProps {
  palette: GiftConfig["palette"];
  wiggleBow?: boolean;
  uniqueId: string;
}

/**
 * 3D Isometric Cartoon-style Gift Box SVG with prominent glossy red ribbon & bow.
 * Inspired by the reference video's proportions, soft shading, and expressive bow.
 */
export function GiftBoxSVG({ palette, wiggleBow = false, uniqueId }: GiftBoxSVGProps) {
  return (
    <svg
      viewBox="0 0 220 220"
      className="h-full w-full drop-shadow-[0_10px_18px_rgba(140,60,90,0.16)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`redRibbon-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF526B" />
          <stop offset="50%" stopColor="#E62445" />
          <stop offset="100%" stopColor="#B81230" />
        </linearGradient>
        <linearGradient id={`redBowLight-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF758C" />
          <stop offset="60%" stopColor="#EC2B4C" />
          <stop offset="100%" stopColor="#C11634" />
        </linearGradient>
      </defs>

      {/* === BOX BODY === */}
      {/* Left face */}
      <path
        d="M42 96 L110 124 L110 192 Q110 196 106 194 L46 168 Q42 166 42 161 Z"
        fill={palette.boxMid}
        stroke="#C97A98"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Right face */}
      <path
        d="M178 96 L110 124 L110 192 Q110 196 114 194 L174 168 Q178 166 178 161 Z"
        fill={palette.boxDark}
        stroke="#C97A98"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Subtle vertical highlight on left face */}
      <path
        d="M48 104 L62 110 L62 170 L48 164 Z"
        fill={palette.boxLight}
        opacity="0.55"
      />

      {/* === BODY RIBBONS (RED) === */}
      {/* Left vertical red ribbon */}
      <path
        d="M68 107 L85 114 L85 185 L68 178 Z"
        fill={`url(#redRibbon-${uniqueId})`}
      />
      {/* Right vertical red ribbon */}
      <path
        d="M135 114 L152 107 L152 178 L135 185 Z"
        fill={`url(#redRibbon-${uniqueId})`}
      />

      {/* === BOX LID === */}
      {/* Lid underside shadow */}
      <path
        d="M36 96 L110 127 L184 96 L184 102 L110 134 L36 102 Z"
        fill="#A44D6E"
        opacity="0.22"
      />
      {/* Lid left rim */}
      <path
        d="M34 78 L110 109 L110 128 Q110 131 107 129 L37 100 Q34 98 34 94 Z"
        fill={palette.lidSide}
        stroke="#C97A98"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Lid right rim */}
      <path
        d="M186 78 L110 109 L110 128 Q110 131 113 129 L183 100 Q186 98 186 94 Z"
        fill={palette.lidRim}
        stroke="#C97A98"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Lid top surface */}
      <path
        d="M110 48 L184 77 Q187 78 184 80 L110 110 L36 80 Q33 78 36 77 Z"
        fill={palette.lidTop}
        stroke="#C97A98"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* === LID RIBBONS (RED) === */}
      {/* Ribbon across lid left-to-right */}
      <path
        d="M62 67 L81 59 L157 90 L139 98 Z"
        fill={`url(#redRibbon-${uniqueId})`}
      />
      {/* Ribbon across lid right-to-left */}
      <path
        d="M139 59 L158 67 L82 98 L63 90 Z"
        fill={`url(#redRibbon-${uniqueId})`}
      />
      {/* Lid rim ribbon accents */}
      <path d="M64 90 L83 98 L83 118 L64 110 Z" fill="#D91B3C" />
      <path d="M138 98 L156 90 L156 110 L138 118 Z" fill="#C41434" />

      {/* === BIG LUSH RED BOW ON TOP === */}
      <motion.g
        animate={
          wiggleBow
            ? { rotate: [0, -5, 5, -3, 0], scale: [1, 1.06, 1.04, 1] }
            : { rotate: 0, scale: 1 }
        }
        transition={{ duration: 0.55, ease: "easeInOut" }}
        style={{ transformOrigin: "110px 68px" }}
      >
        {/* Ribbon tails */}
        <path
          d="M104 72 C90 82, 76 92, 69 102 L82 99 L88 107 C94 96, 102 84, 109 75 Z"
          fill="#C91636"
          stroke="#9E0D28"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M116 72 C130 82, 144 92, 151 102 L138 99 L132 107 C126 96, 118 84, 111 75 Z"
          fill="#C91636"
          stroke="#9E0D28"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Left bow loop */}
        <path
          d="M107 68 C88 42, 46 34, 48 60 C50 82, 86 78, 107 72 Z"
          fill={`url(#redBowLight-${uniqueId})`}
          stroke="#A8102C"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Left bow inner fold */}
        <path
          d="M103 68 C87 56, 62 54, 62 64 C62 72, 85 72, 103 70 Z"
          fill="#B0112D"
          opacity="0.55"
        />
        {/* Left bow highlight */}
        <path
          d="M62 49 C74 46, 88 50, 98 60"
          stroke="#FFB3C1"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Right bow loop */}
        <path
          d="M113 68 C132 42, 174 34, 172 60 C170 82, 134 78, 113 72 Z"
          fill={`url(#redBowLight-${uniqueId})`}
          stroke="#A8102C"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Right bow inner fold */}
        <path
          d="M117 68 C133 56, 158 54, 158 64 C158 72, 135 72, 117 70 Z"
          fill="#B0112D"
          opacity="0.55"
        />
        {/* Right bow highlight */}
        <path
          d="M158 49 C146 46, 132 50, 122 60"
          stroke="#FFB3C1"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Center bow knot */}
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
        <ellipse cx="107" cy="64" rx="4" ry="2.5" fill="#FF9EB0" opacity="0.65" />
      </motion.g>
    </svg>
  );
}
