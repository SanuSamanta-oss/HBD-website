"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { ArrowLeft, Volume2, VolumeX, RotateCcw, Sparkles, Play, Pause } from "lucide-react";
import { BIRTHDAY_CONTENT } from "@/config/birthday-content";
import { InteractiveBalloons } from "./InteractiveBalloons";

interface FinaleCelebrationProps {
  onBackToGifts: () => void;
}

export function FinaleCelebration({ onBackToGifts }: FinaleCelebrationProps) {
  const prefersReducedMotion = useReducedMotion();
  const { finale } = BIRTHDAY_CONTENT;

  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoPart, setVideoPart] = useState<1 | 2>(1);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeVideoSrc =
    videoPart === 2 && finale.afterVideoSrc ? finale.afterVideoSrc : finale.videoSrc;
  const hasVideo = Boolean(activeVideoSrc) && !videoFailed;
  const hasVoice = Boolean(finale.voiceSrc);

  useEffect(() => {
    if (!prefersReducedMotion) {
      confetti({
        particleCount: 95,
        spread: 90,
        origin: { y: 0.55 },
        colors: ["#FF8FB8", "#FFD1E3", "#D8B4FE", "#FDE68A", "#F472B6"],
      });
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  useEffect(() => {
    const v = videoRef.current;
    const a = audioRef.current;
    if (v) {
      v.muted = false;
      v.volume = 1;
      v.play().catch(() => {
        setIsPlaying(false);
      });
    }
    if (a) {
      a.play().catch(() => {});
    }
    return () => {
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
      if (a) {
        a.pause();
        a.currentTime = 0;
      }
    };
  }, []);

  const handleTogglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    const v = videoRef.current;
    if (v && isPlaying) {
      v.muted = isMuted;
      v.volume = 1;
      v.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, [videoPart, isMuted, isPlaying]);

  const handleReplay = () => {
    setVideoPart(1);
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
    if (!prefersReducedMotion) {
      confetti({
        particleCount: 60,
        spread: 75,
        origin: { y: 0.58 },
        colors: ["#FF8FB8", "#D8B4FE", "#FDE68A"],
      });
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55 }}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 py-6 sm:py-10"
    >
      {/* Cursor-movable balloons & heart balloons filling the environment */}
      <InteractiveBalloons />

      {hasVoice && <audio ref={audioRef} src={finale.voiceSrc} loop preload="auto" />}

      {/* Top back control */}
      <div className="relative z-20 mb-5 flex w-full max-w-2xl items-center justify-between">
        <button
          type="button"
          onClick={onBackToGifts}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-pink-200/80 bg-white/85 px-4 py-2 text-xs sm:text-sm font-semibold text-[#6A3B52] shadow-sm backdrop-blur-sm transition hover:bg-pink-50"
        >
          <ArrowLeft className="h-4 w-4 text-pink-500" />
          <span>Back to gifts</span>
        </button>

        {(hasVideo || hasVoice) && (
          <button
            type="button"
            onClick={() => setIsMuted((m) => !m)}
            aria-label={isMuted ? "Unmute sound" : "Mute sound"}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-pink-200/80 bg-white/85 px-3.5 py-2 text-xs font-semibold text-rose-700 shadow-sm backdrop-blur-sm hover:bg-pink-50"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            <span>{isMuted ? "Muted" : "Sound On"}</span>
          </button>
        )}
      </div>

      {/* Main Finale Card */}
      <motion.div
        initial={{ opacity: 0, y: 22, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 w-full max-w-2xl rounded-[2.25rem] border border-pink-200/80 bg-white/85 p-6 sm:p-10 text-center shadow-[0_24px_65px_-16px_rgba(235,120,175,0.4)] backdrop-blur-md"
      >
        <div className="mx-auto mb-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 px-4 py-1 text-xs font-bold text-rose-700">
          <Sparkles className="h-3.5 w-3.5 text-pink-500" />
          <span>Grand Finale</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#4A2839]">
          {finale.heading}
        </h2>
        <p className="mt-2 font-handwriting text-2xl sm:text-3xl text-pink-600">
          {finale.subheading}
        </p>

        {/* Animation Stage: plays Happy Birthday video first, then Virtual Fart video */}
        <div className="mt-6 flex flex-col items-center gap-3">
          {videoPart === 2 && finale.afterVideoLabel && (
            <motion.span
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="inline-flex items-center rounded-full bg-rose-100 px-4 py-1 text-sm font-bold text-rose-700 shadow-xs"
            >
              {finale.afterVideoLabel}
            </motion.span>
          )}
          {hasVideo ? (
            <div className="overflow-hidden rounded-3xl border-4 border-pink-100 bg-[#FFF8EE] shadow-[0_14px_36px_-10px_rgba(235,120,175,0.35)]">
              <video
                key={activeVideoSrc}
                ref={videoRef}
                src={activeVideoSrc}
                autoPlay
                loop={videoPart === 2 || !finale.afterVideoSrc}
                playsInline
                onClick={handleTogglePlay}
                onEnded={() => {
                  if (videoPart === 1 && finale.afterVideoSrc) {
                    setVideoPart(2);
                  }
                }}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onError={() => setVideoFailed(true)}
                className="h-[300px] sm:h-[420px] w-auto max-w-full cursor-pointer rounded-2xl object-contain"
              />
            </div>
          ) : (
            <div className="relative flex flex-col items-center justify-center rounded-3xl border border-pink-100 bg-gradient-to-b from-rose-50/80 via-white to-purple-50/70 px-8 py-7 shadow-inner w-full max-w-md">
              {/* Cute animated birthday cake SVG */}
              <motion.svg
                width="170"
                height="160"
                viewBox="0 0 170 160"
                fill="none"
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Plate */}
                <ellipse cx="85" cy="140" rx="68" ry="11" fill="#FDE2EC" />
                {/* Cake bottom tier */}
                <rect x="30" y="92" width="110" height="44" rx="14" fill="#FFB8D2" />
                <path
                  d="M30 104 Q44 114 58 104 T85 104 T112 104 T140 104 L140 96 Q140 90 132 90 L38 90 Q30 90 30 96 Z"
                  fill="#FFF5F8"
                />
                {/* Cake top tier */}
                <rect x="46" y="56" width="78" height="36" rx="12" fill="#E6CCFF" />
                <path
                  d="M46 66 Q57 74 68 66 T90 66 T112 66 T124 66 L124 60 Q124 54 116 54 L54 54 Q46 54 46 60 Z"
                  fill="#FFFDF9"
                />
                {/* Candles */}
                <rect x="63" y="34" width="7" height="22" rx="3.5" fill="#FF8FB8" />
                <rect x="82" y="30" width="7" height="26" rx="3.5" fill="#FDE68A" />
                <rect x="101" y="34" width="7" height="22" rx="3.5" fill="#C4B5FD" />
                {/* Glowing flames */}
                <motion.ellipse
                  cx="66.5"
                  cy="28"
                  rx="4"
                  ry="6.5"
                  fill="#FBBF24"
                  animate={prefersReducedMotion ? undefined : { scale: [1, 1.18, 0.95, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                />
                <motion.ellipse
                  cx="85.5"
                  cy="24"
                  rx="4.2"
                  ry="7"
                  fill="#F59E0B"
                  animate={prefersReducedMotion ? undefined : { scale: [1, 0.94, 1.2, 1] }}
                  transition={{ duration: 0.85, repeat: Infinity, delay: 0.15 }}
                />
                <motion.ellipse
                  cx="104.5"
                  cy="28"
                  rx="4"
                  ry="6.5"
                  fill="#FBBF24"
                  animate={prefersReducedMotion ? undefined : { scale: [1, 1.15, 0.96, 1] }}
                  transition={{ duration: 0.95, repeat: Infinity, delay: 0.3 }}
                />
              </motion.svg>

              <p className="mt-2 text-xs font-medium text-[#7E576B]">
                To use your exact Pinterest video &amp; voice, save it as{" "}
                <code className="rounded bg-pink-100 px-1.5 py-0.5 text-rose-700">
                  public/videos/finale-animation.mp4
                </code>{" "}
                and enable <code className="rounded bg-pink-100 px-1.5 py-0.5 text-rose-700">videoSrc</code> in{" "}
                <code className="rounded bg-pink-100 px-1.5 py-0.5 text-rose-700">birthday-content.ts</code>.
              </p>
            </div>
          )}
        </div>

        <p className="mt-6 font-handwriting text-2xl sm:text-3xl font-semibold text-rose-700">
          {finale.message}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {hasVideo && (
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-pink-200 bg-white px-5 py-2.5 text-sm font-bold text-rose-700 shadow-sm transition hover:bg-pink-50"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" />
                  <span>Stop</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  <span>Play</span>
                </>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:scale-105"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Celebrate Again</span>
          </button>
        </div>
      </motion.div>
    </motion.section>
  );
}
