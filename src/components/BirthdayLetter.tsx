"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { BIRTHDAY_CONTENT } from "@/config/birthday-content";

/**
 * Renders inline **bold** segments cleanly without any overlapping or HTML injection.
 */
function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-bold text-rose-700">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export function BirthdayLetter() {
  const prefersReducedMotion = useReducedMotion();
  const { letter } = BIRTHDAY_CONTENT;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-2xl pb-6"
    >
      {/* Pastel Envelope + Unfolding Letter */}
      <div className="relative flex flex-col items-center">
        {/* Top pastel envelope flap */}
        <div
          aria-hidden="true"
          className="h-6 w-[88%] rounded-t-3xl border-x border-t border-pink-200/80 bg-gradient-to-b from-pink-100 to-rose-100/90 shadow-xs"
        />

        {/* Cream letter paper unfolding smoothly */}
        <motion.article
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 24, scaleY: 0.94 }
          }
          animate={{ opacity: 1, y: 0, scaleY: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "top center" }}
          className="paper-texture relative w-full rounded-[1.75rem] sm:rounded-[2rem] border border-rose-200/80 p-5 sm:p-10 shadow-[0_22px_55px_-16px_rgba(219,122,163,0.35)]"
        >
          {/* Wax seal badge */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { scale: 0.7, rotate: -12 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 260, damping: 16 }}
            className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 via-pink-500 to-rose-600 shadow-[0_6px_18px_rgba(225,75,120,0.4)] ring-4 ring-rose-100"
          >
            <Heart className="h-6 w-6 fill-white text-white" />
          </motion.div>

          {/* Heading */}
          <h2 className="text-center font-display text-2xl sm:text-3xl font-bold leading-snug text-rose-700">
            {letter.heading}
          </h2>

          {letter.subheading && (
            <p className="mt-2 text-center font-handwriting text-2xl sm:text-3xl text-pink-600">
              {letter.subheading}
            </p>
          )}

          <div className="mx-auto my-5 h-0.5 w-24 rounded-full bg-gradient-to-r from-transparent via-pink-300 to-transparent" />

          {/* Letter body — spacious, legible, zero overlapping */}
          <div className="space-y-4 sm:space-y-5 text-[#4A2839]">
            {letter.paragraphs.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + idx * 0.05, duration: 0.4 }}
                className="font-handwriting text-[1.28rem] sm:text-[1.65rem] leading-relaxed tracking-wide"
              >
                {renderFormattedText(paragraph)}
              </motion.p>
            ))}

            {/* Closing & Signature */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="pt-4 border-t border-pink-100/80"
            >
              <p className="font-handwriting text-[1.5rem] sm:text-[1.7rem] leading-relaxed text-rose-700">
                {letter.closing}
              </p>
              <p className="mt-1 font-handwriting text-2xl sm:text-3xl font-bold text-rose-600">
                {letter.signature}
              </p>
            </motion.div>

            {/* P.S. */}
            {letter.ps && (
              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.58, duration: 0.4 }}
                className="rounded-2xl bg-rose-50/80 px-4 py-3 font-handwriting text-[1.35rem] sm:text-[1.5rem] italic leading-relaxed text-rose-700 border border-pink-100"
              >
                {letter.ps}
              </motion.p>
            )}
          </div>

          {letter.footerNote && (
            <p className="mt-6 text-center text-xs text-[#9C7688]">
              {letter.footerNote}
            </p>
          )}
        </motion.article>

        {/* Bottom pastel envelope rim */}
        <div
          aria-hidden="true"
          className="h-4 w-[90%] rounded-b-3xl border-x border-b border-pink-200/80 bg-gradient-to-r from-pink-100 via-rose-100 to-purple-100 shadow-xs"
        />
      </div>
    </motion.div>
  );
}
