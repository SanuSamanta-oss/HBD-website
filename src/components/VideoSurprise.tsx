"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw,
  Film,
  Heart,
} from "lucide-react";
import { BIRTHDAY_CONTENT } from "@/config/birthday-content";
import { VinylPlayer } from "./VinylPlayer";

export function VideoSurprise() {
  const prefersReducedMotion = useReducedMotion();
  const { movie } = BIRTHDAY_CONTENT;
  const scenes = movie.scenes;

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [videoError, setVideoError] = useState<Record<string, boolean>>({});

  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeScene = scenes[activeSceneIndex] ?? scenes[0];
  const hasRealVideo =
    Boolean(activeScene?.videoSrc) && !videoError[activeScene.id];
  const hasRealAudio = Boolean(movie.audioSrc);

  // Sync audio playback & volume, and clean up immediately on unmount
  useEffect(() => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    audioEl.volume = isMuted ? 0 : volume;
    if (isPlaying) {
      audioEl.play().catch(() => {
        // Browsers may block unmuted autoplay before gesture; controls remain visible
      });
    } else {
      audioEl.pause();
    }
  }, [isPlaying, volume, isMuted]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.volume = isMuted ? 0 : volume;
    if (isPlaying) {
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  }, [isPlaying, volume, isMuted, activeSceneIndex]);

  // Cleanup all media immediately when leaving Gift 03
  useEffect(() => {
    const videoEl = videoRef.current;
    const audioEl = audioRef.current;
    return () => {
      if (videoEl) {
        videoEl.pause();
        videoEl.currentTime = 0;
      }
      if (audioEl) {
        audioEl.pause();
        audioEl.currentTime = 0;
      }
    };
  }, []);

  // Auto-advance scenes smoothly in storyboard preview mode, pausing after the last scene
  useEffect(() => {
    if (!isPlaying || hasRealVideo || scenes.length <= 1) return;

    const durationMs = (activeScene?.previewDurationSeconds ?? 4) * 1000;
    const timer = window.setTimeout(() => {
      if (activeSceneIndex < scenes.length - 1) {
        setActiveSceneIndex((prev) => prev + 1);
      } else {
        setIsPlaying(false);
      }
    }, durationMs);

    return () => window.clearTimeout(timer);
  }, [isPlaying, hasRealVideo, activeSceneIndex, activeScene, scenes.length]);

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleReplay = () => {
    setActiveSceneIndex(0);
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  };

  const handleFullscreen = () => {
    const el = playerContainerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-4xl"
    >
      <div className="rounded-[2.25rem] border border-pink-200/80 bg-white/85 p-5 sm:p-8 shadow-[0_22px_60px_-16px_rgba(235,140,180,0.35)] backdrop-blur-md">
        {/* Heading */}
        <div className="text-center">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-rose-100/90 px-3.5 py-1 text-xs font-bold text-rose-700">
            <Film className="h-3.5 w-3.5" />
            <span>Cinema Surprise</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A2839]">
            {movie.heading}
          </h2>
          <p className="mt-1.5 font-handwriting text-2xl sm:text-3xl text-pink-600">
            {movie.subheading}
          </p>
        </div>

        {/* Hidden HTML5 Audio element when audioSrc is configured */}
        {hasRealAudio && (
          <audio ref={audioRef} src={movie.audioSrc} loop preload="metadata" />
        )}

        {/* Cinematic Player Stage */}
        <div
          ref={playerContainerRef}
          className="relative mt-6 overflow-hidden rounded-[1.75rem] border border-pink-200/70 bg-rose-950/5 shadow-inner"
        >
          <div className="relative aspect-video w-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScene.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: 0.65, ease: "easeInOut" }}
                className="absolute inset-0 flex flex-col items-center justify-center"
                style={{ background: activeScene.moodGradient }}
              >
                {hasRealVideo ? (
                  <video
                    ref={videoRef}
                    src={activeScene.videoSrc}
                    poster={activeScene.posterSrc}
                    autoPlay={isPlaying}
                    playsInline
                    onEnded={() => {
                      if (activeSceneIndex < scenes.length - 1) {
                        setActiveSceneIndex((prev) => prev + 1);
                      } else {
                        setIsPlaying(false);
                      }
                    }}
                    onError={() =>
                      setVideoError((prev) => ({ ...prev, [activeScene.id]: true }))
                    }
                    className="h-full w-full object-contain bg-black/80"
                  />
                ) : (
                  /* Cinematic Storyboard Preview when video clips are not yet added */
                  <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center text-[#4A2839]">
                    <motion.span
                      animate={
                        isPlaying && !prefersReducedMotion
                          ? { scale: [1, 1.06, 1], y: [0, -4, 0] }
                          : undefined
                      }
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-4 py-1 text-xs font-extrabold tracking-wider text-rose-700 shadow-sm"
                    >
                      <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-500" />
                      {activeScene.sceneTag}
                    </motion.span>

                    <h3 className="font-display text-2xl sm:text-4xl font-semibold text-[#3D1E2E] drop-shadow-xs">
                      {activeScene.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm sm:text-base font-medium text-[#5A3246]">
                      {activeScene.subtitle}
                    </p>
                    <p className="mt-4 rounded-2xl bg-white/70 px-4 py-2 text-xs font-semibold text-rose-800 backdrop-blur-xs">
                      {activeScene.caption}
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Visible Playback & Audio Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-pink-100 bg-white/95 px-4 py-3 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? "Pause movie" : "Play movie"}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm transition hover:scale-105"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay from Scene 1"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-pink-50 text-rose-700 transition hover:bg-pink-100"
              >
                <RotateCcw className="h-4 w-4" />
              </button>

              <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-800">
                <span>
                  Scene {activeScene.sceneNumber} of {scenes.length}
                </span>
              </div>
            </div>

            {/* Volume & Fullscreen */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-pink-50 text-rose-700 hover:bg-pink-100"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const nextVol = parseFloat(e.target.value);
                  setVolume(nextVol);
                  if (nextVol > 0 && isMuted) setIsMuted(false);
                }}
                aria-label="Volume"
                className="w-20 sm:w-24 accent-pink-500 cursor-pointer"
              />
              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Toggle fullscreen"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-pink-50 text-rose-700 hover:bg-pink-100"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Scene Switcher Pills */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {scenes.map((scene, idx) => (
            <button
              key={scene.id}
              type="button"
              onClick={() => setActiveSceneIndex(idx)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                idx === activeSceneIndex
                  ? "bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-sm"
                  : "bg-pink-50 text-[#6A3B52] hover:bg-pink-100"
              }`}
            >
              Scene {scene.sceneNumber}
            </button>
          ))}
        </div>

        {/* Vinyl Record Turntable Player for the 4 Songs */}
        <VinylPlayer tracks={movie.vinylTracks} />

        {/* Emotional Final Message */}
        <p className="mt-7 text-center font-handwriting text-2xl sm:text-3xl font-semibold text-rose-600">
          “{movie.finalMessage}”
        </p>
      </div>
    </motion.div>
  );
}
