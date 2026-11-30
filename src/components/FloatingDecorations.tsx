"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

const FLOATING_ITEMS = [
  { id: 1, type: "heart", left: "6%", top: "14%", size: 18, delay: 0, duration: 7.5, color: "#FF9EC4" },
  { id: 2, type: "star", left: "14%", top: "68%", size: 14, delay: 1.2, duration: 8.5, color: "#D6B4FF" },
  { id: 3, type: "heart", left: "84%", top: "18%", size: 20, delay: 0.6, duration: 8.0, color: "#FFB6D2" },
  { id: 4, type: "star", left: "90%", top: "62%", size: 16, delay: 2.0, duration: 7.0, color: "#FFD59E" },
  { id: 5, type: "heart", left: "26%", top: "86%", size: 15, delay: 1.8, duration: 9.0, color: "#E2C2FF" },
  { id: 6, type: "star", left: "74%", top: "82%", size: 14, delay: 0.4, duration: 8.2, color: "#FFADCE" },
  { id: 7, type: "heart", left: "48%", top: "10%", size: 14, delay: 2.4, duration: 8.8, color: "#FFC7DF" },
  { id: 8, type: "star", left: "34%", top: "28%", size: 12, delay: 1.5, duration: 7.8, color: "#E7CCFF" },
  { id: 9, type: "heart", left: "66%", top: "32%", size: 16, delay: 0.9, duration: 9.2, color: "#FFB8D5" },
];

const SPARKLE_COLORS = ["#FF8FB8", "#C9A7FF", "#FFD28F", "#FF6FA5"];

export function FloatingDecorations() {
  const prefersReducedMotion = useReducedMotion();
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const lastSpawnRef = useRef(0);
  const nextIdRef = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    // Only enable cursor sparkles on devices with a fine pointer (desktop)
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastSpawnRef.current < 55) return;
      lastSpawnRef.current = now;

      const id = ++nextIdRef.current;
      const newSparkle: Sparkle = {
        id,
        x: e.clientX + (Math.random() - 0.5) * 14,
        y: e.clientY + (Math.random() - 0.5) * 14,
        size: 8 + Math.random() * 7,
        color: SPARKLE_COLORS[id % SPARKLE_COLORS.length],
      };

      setSparkles((prev) => [...prev.slice(-14), newSparkle]);

      window.setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== id));
      }, 650);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Soft ambient dreamy blobs */}
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-pink-200/35 blur-3xl" />
      <div className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-purple-200/30 blur-3xl" />
      <div className="absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-amber-100/45 blur-3xl" />

      {/* Floating hearts and stars */}
      {FLOATING_ITEMS.map((item) => (
        <motion.div
          key={item.id}
          className="absolute"
          style={{ left: item.left, top: item.top }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, -18, 0, 12, 0],
                  x: [0, 8, -6, 4, 0],
                  rotate: [0, 8, -6, 4, 0],
                  opacity: [0.45, 0.85, 0.55, 0.8, 0.45],
                }
          }
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {item.type === "heart" ? (
            <svg
              width={item.size}
              height={item.size}
              viewBox="0 0 24 24"
              fill={item.color}
              className="drop-shadow-sm"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg
              width={item.size}
              height={item.size}
              viewBox="0 0 24 24"
              fill={item.color}
              className="drop-shadow-sm"
            >
              <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
            </svg>
          )}
        </motion.div>
      ))}

      {/* Subtle cursor sparkles on desktop */}
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          initial={{ opacity: 0.9, scale: 0.4, y: 0 }}
          animate={{ opacity: 0, scale: 1.25, y: -14 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          style={{
            position: "fixed",
            left: sparkle.x,
            top: sparkle.y,
            width: sparkle.size,
            height: sparkle.size,
            transform: "translate(-50%, -50%)",
          }}
        >
          <svg viewBox="0 0 24 24" fill={sparkle.color} className="w-full h-full">
            <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
