"use client";

import React from "react";
import { ArrowLeft } from "lucide-react";

interface GiftCountdownProps {
  remainingSeconds: number;
  progress: number; // 1 -> 0
  hasTimer?: boolean;
  onReturnEarly: () => void;
}

export function GiftCountdown({
  remainingSeconds,
  progress,
  hasTimer = true,
  onReturnEarly,
}: GiftCountdownProps) {
  const radius = 15;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 w-full">
      <button
        type="button"
        onClick={onReturnEarly}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-pink-200/80 bg-white/85 px-4 py-2 text-xs sm:text-sm font-semibold text-[#6A3B52] shadow-sm backdrop-blur-sm transition-all hover:scale-[1.03] hover:bg-pink-50 active:scale-[0.97] focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-200"
      >
        <ArrowLeft className="h-4 w-4 text-pink-500" />
        <span>Return to gifts</span>
      </button>

      {hasTimer && (
        <div
          aria-live="polite"
          className="inline-flex items-center gap-2.5 rounded-full border border-pink-200/80 bg-white/85 px-3.5 py-1.5 shadow-sm backdrop-blur-sm"
        >
          <div className="relative flex h-9 w-9 items-center justify-center">
            <svg className="h-9 w-9 -rotate-90" viewBox="0 0 38 38">
              <circle
                cx="19"
                cy="19"
                r={radius}
                fill="none"
                stroke="#FCE4EE"
                strokeWidth="3.5"
              />
              <circle
                cx="19"
                cy="19"
                r={radius}
                fill="none"
                stroke="#F472B6"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-[stroke-dashoffset] duration-100 ease-linear"
              />
            </svg>
            <span className="absolute text-[11px] font-bold text-rose-700 tabular-nums">
              {remainingSeconds}s
            </span>
          </div>
          <span className="hidden sm:inline text-xs font-medium text-[#7E576B]">
            Returning soon
          </span>
        </div>
      )}
    </div>
  );
}
