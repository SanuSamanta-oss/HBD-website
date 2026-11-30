"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface BalloonPhysics {
  id: number;
  kind: "round" | "heart";
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  scale: number;
  color: string;
  highlight: string;
  phase: number;
}

const BALLOON_PRESETS: Array<{
  kind: "round" | "heart";
  baseX: number;
  baseY: number;
  scale: number;
  color: string;
  highlight: string;
}> = [
  { kind: "heart", baseX: 8, baseY: 22, scale: 1.05, color: "#FF7BA9", highlight: "#FFC4DA" },
  { kind: "round", baseX: 16, baseY: 66, scale: 0.95, color: "#E5B8FF", highlight: "#F5E4FF" },
  { kind: "heart", baseX: 26, baseY: 14, scale: 0.85, color: "#FF9EBB", highlight: "#FFD6E3" },
  { kind: "round", baseX: 84, baseY: 18, scale: 1.08, color: "#FF8FB8", highlight: "#FFD1E3" },
  { kind: "heart", baseX: 90, baseY: 56, scale: 1.0, color: "#F472B6", highlight: "#FBCFE8" },
  { kind: "round", baseX: 76, baseY: 78, scale: 0.92, color: "#FDE68A", highlight: "#FEF9C3" },
  { kind: "heart", baseX: 12, baseY: 82, scale: 0.9, color: "#FDA4AF", highlight: "#FFE4E6" },
  { kind: "round", baseX: 92, baseY: 28, scale: 0.88, color: "#C4B5FD", highlight: "#EDE9FE" },
  { kind: "heart", baseX: 48, baseY: 10, scale: 0.82, color: "#FF6B9D", highlight: "#FFC2D6" },
  { kind: "round", baseX: 64, baseY: 14, scale: 0.86, color: "#FDBA74", highlight: "#FFEDD5" },
  { kind: "heart", baseX: 34, baseY: 84, scale: 0.94, color: "#D8B4FE", highlight: "#F3E8FF" },
  { kind: "round", baseX: 54, baseY: 86, scale: 0.9, color: "#FFADCE", highlight: "#FFE5F0" },
];

/**
 * Full-screen interactive balloon & heart-balloon environment.
 * Balloons float gently and move away from the cursor (or touch) using
 * direct GPU-accelerated transforms at 60fps.
 */
export function InteractiveBalloons() {
  const prefersReducedMotion = useReducedMotion();
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  const physicsRef = useRef<BalloonPhysics[]>(
    BALLOON_PRESETS.map((preset, idx) => ({
      id: idx,
      ...preset,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      phase: idx * 0.85,
    }))
  );

  const elementRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const width = window.innerWidth;
      const height = window.innerHeight;
      const pointer = pointerRef.current;

      physicsRef.current.forEach((b, idx) => {
        const homeX = (b.baseX / 100) * width;
        const homeY = (b.baseY / 100) * height;
        const floatY = Math.sin(now * 0.0014 + b.phase) * 14;
        const floatX = Math.cos(now * 0.001 + b.phase) * 9;

        const curX = homeX + b.x;
        const curY = homeY + b.y;

        if (pointer.active) {
          const dx = curX - pointer.x;
          const dy = curY - pointer.y;
          const dist = Math.hypot(dx, dy);
          const radius = 160;
          if (dist < radius && dist > 1) {
            const strength = ((radius - dist) / radius) * 980;
            b.vx += (dx / dist) * strength * dt;
            b.vy += (dy / dist) * strength * dt;
          }
        }

        const springK = 3.2;
        const damping = 0.88;
        b.vx += (floatX - b.x) * springK * dt;
        b.vy += (floatY - b.y) * springK * dt;

        b.vx *= damping;
        b.vy *= damping;

        b.x += b.vx * dt * 60 * 0.016;
        b.y += b.vy * dt * 60 * 0.016;

        const el = elementRefs.current[idx];
        if (el) {
          el.style.transform = `translate(-50%, -50%) translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) scale(${b.scale})`;
        }
      });

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [prefersReducedMotion]);

  const handleBalloonTap = (id: number) => {
    const target = physicsRef.current[id];
    if (!target) return;
    target.vy -= 260;
    target.vx += (id % 2 === 0 ? 1 : -1) * 135;
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {BALLOON_PRESETS.map((b, idx) => (
        <button
          key={idx}
          ref={(el) => {
            elementRefs.current[idx] = el;
          }}
          type="button"
          onClick={() => handleBalloonTap(idx)}
          aria-label={b.kind === "heart" ? "Heart balloon" : "Party balloon"}
          style={{
            left: `${b.baseX}%`,
            top: `${b.baseY}%`,
            transform: `translate(-50%, -50%) scale(${b.scale})`,
          }}
          className="pointer-events-auto absolute cursor-pointer select-none focus:outline-none"
        >
          {b.kind === "heart" ? (
            <svg
              width="66"
              height="94"
              viewBox="0 0 66 94"
              fill="none"
              className="drop-shadow-[0_10px_16px_rgba(225,90,145,0.22)] transition-transform hover:scale-110"
            >
              <path
                d="M33 57 Q28 69 34 77 T31 93"
                stroke="#D8A0B8"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
              <path d="M30 55 L36 55 L33 59 Z" fill={b.color} />
              <path
                d="M33 56 C14 43 4 30 4 18 C4 9 11 3 19 3 C25 3 30 7 33 12 C36 7 41 3 47 3 C55 3 62 9 62 18 C62 30 52 43 33 56 Z"
                fill={b.color}
              />
              <ellipse
                cx="18"
                cy="16"
                rx="5"
                ry="8"
                transform="rotate(-22 18 16)"
                fill={b.highlight}
                opacity="0.7"
              />
            </svg>
          ) : (
            <svg
              width="58"
              height="96"
              viewBox="0 0 58 96"
              fill="none"
              className="drop-shadow-[0_10px_16px_rgba(180,110,165,0.22)] transition-transform hover:scale-110"
            >
              <path
                d="M29 60 Q24 72 30 80 T27 95"
                stroke="#D8A0B8"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
              <path d="M26 58 L32 58 L29 62 Z" fill={b.color} />
              <ellipse cx="29" cy="31" rx="23" ry="28" fill={b.color} />
              <ellipse
                cx="20"
                cy="20"
                rx="5.5"
                ry="10"
                transform="rotate(-20 20 20)"
                fill={b.highlight}
                opacity="0.72"
              />
            </svg>
          )}
        </button>
      ))}
    </div>
  );
}
