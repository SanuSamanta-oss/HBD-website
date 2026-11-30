"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, Disc3 } from "lucide-react";
import { VinylTrack } from "@/types/birthday";

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  loadVideoById: (videoId: string) => void;
  setVolume: (vol: number) => void;
  mute: () => void;
  unMute: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface VinylPlayerProps {
  tracks: VinylTrack[];
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function VinylPlayer({ tracks }: VinylPlayerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const playerHostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const activeIndexRef = useRef(activeIndex);
  const shouldPlayOnSelectRef = useRef(false);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const activeTrack = tracks[activeIndex] ?? tracks[0];

  const handleSelectTrack = useCallback(
    (idx: number) => {
      const track = tracks[idx];
      if (!track) return;

      if (idx === activeIndex) {
        if (!playerRef.current || !isReady) return;
        if (isPlaying) {
          playerRef.current.pauseVideo();
          setIsPlaying(false);
        } else {
          playerRef.current.playVideo();
          setIsPlaying(true);
        }
        return;
      }

      setActiveIndex(idx);
      setCurrentTime(0);
      setDuration(0);
      shouldPlayOnSelectRef.current = true;
      if (playerRef.current && isReady) {
        playerRef.current.loadVideoById(track.youtubeId);
        playerRef.current.playVideo();
        setIsPlaying(true);
      }
    },
    [activeIndex, isPlaying, isReady, tracks]
  );

  // Load YouTube IFrame API once and mount hidden audio-only player
  useEffect(() => {
    if (!tracks.length) return;
    let mounted = true;

    const initPlayer = () => {
      if (!mounted || !playerHostRef.current || !window.YT?.Player) return;
      if (playerRef.current) return;

      playerRef.current = new window.YT.Player(playerHostRef.current, {
        height: "1",
        width: "1",
        videoId: tracks[0].youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
        },
        events: {
          onReady: () => {
            if (!mounted) return;
            setIsReady(true);
            playerRef.current?.setVolume(80);
            if (shouldPlayOnSelectRef.current) {
              playerRef.current?.playVideo();
              setIsPlaying(true);
            }
          },
          onStateChange: (event) => {
            if (!mounted || !window.YT?.PlayerState) return;
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              setIsPlaying(false);
            } else if (event.data === window.YT.PlayerState.ENDED) {
              const nextIdx = (activeIndexRef.current + 1) % tracks.length;
              setActiveIndex(nextIdx);
              setCurrentTime(0);
              playerRef.current?.loadVideoById(tracks[nextIdx].youtubeId);
              playerRef.current?.playVideo();
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(tag);
      }
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initPlayer();
      };
    }

    return () => {
      mounted = false;
      if (playerRef.current) {
        try {
          playerRef.current.stopVideo();
          playerRef.current.destroy();
        } catch {
          // ignore cleanup errors
        }
        playerRef.current = null;
      }
    };
  }, [tracks]);

  // Poll playback progress while playing
  useEffect(() => {
    if (!isPlaying || !isReady) return;
    const id = window.setInterval(() => {
      const p = playerRef.current;
      if (!p) return;
      const cur = p.getCurrentTime?.() ?? 0;
      const dur = p.getDuration?.() ?? 0;
      setCurrentTime(cur);
      if (dur > 0) setDuration(dur);
    }, 250);
    return () => window.clearInterval(id);
  }, [isPlaying, isReady]);

  const togglePlay = () => {
    if (!playerRef.current || !isReady) return;
    if (isPlaying) {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    if (nextVol > 0 && isMuted) {
      setIsMuted(false);
      playerRef.current?.unMute();
    }
    playerRef.current?.setVolume(nextVol);
  };

  const toggleMute = () => {
    if (!playerRef.current) return;
    if (isMuted) {
      playerRef.current.unMute();
      playerRef.current.setVolume(volume);
      setIsMuted(false);
    } else {
      playerRef.current.mute();
      setIsMuted(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetTime = parseFloat(e.target.value);
    setCurrentTime(targetTime);
    playerRef.current?.seekTo(targetTime, true);
  };

  const coverUrl = activeTrack
    ? `https://i.ytimg.com/vi/${activeTrack.youtubeId}/hqdefault.jpg`
    : "";

  return (
    <div className="mt-7 rounded-[2rem] border border-slate-700/60 bg-gradient-to-br from-[#12161E] via-[#171B26] to-[#11151D] p-5 sm:p-7 text-slate-100 shadow-[0_22px_55px_-16px_rgba(15,23,42,0.55)]">
      {/* Hidden 1x1 YouTube audio engine */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] top-0 h-1 w-1 overflow-hidden opacity-0"
      >
        <div ref={playerHostRef} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        {/* Left: Vinyl Record Collection */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between px-1 mb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.18em] text-teal-300 uppercase">
              <Disc3 className="h-3.5 w-3.5" />
              Vinyl Record Collection
            </span>
            <span className="text-xs font-medium text-slate-400">
              {tracks.length} Songs Available
            </span>
          </div>

          <div className="space-y-2.5">
            {tracks.map((track, idx) => {
              const isSelected = idx === activeIndex;
              const thumb = `https://i.ytimg.com/vi/${track.youtubeId}/hqdefault.jpg`;

              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleSelectTrack(idx)}
                  className={`group relative flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border p-3 text-left transition-all ${
                    isSelected
                      ? "border-teal-400/70 bg-slate-800/80 shadow-[0_0_24px_-6px_rgba(45,212,191,0.35)]"
                      : "border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-800/50"
                  }`}
                >
                  {/* Album cover + peeking mini vinyl disc */}
                  <div className="relative flex h-13 w-13 shrink-0 items-center">
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute -right-2.5 h-11 w-11 rounded-full border border-slate-600 bg-gradient-to-tr from-zinc-900 via-zinc-700 to-zinc-900 shadow-md"
                      />
                    )}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={thumb}
                      alt={track.title}
                      className="relative z-10 h-13 w-13 rounded-xl object-cover shadow-sm"
                    />
                  </div>

                  {/* Track info */}
                  <div className="min-w-0 flex-1 pl-1">
                    <div className="flex items-center gap-2 text-[10px] font-bold tracking-wider">
                      <span className="text-teal-300">{track.numberLabel}</span>
                      <span className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-400">
                        {track.tag}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-sm sm:text-base font-bold text-white">
                      {track.title}
                    </p>
                    <p className="truncate text-xs text-slate-400">{track.artist}</p>
                  </div>

                  {/* Play / Pause icon */}
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                      isSelected && isPlaying
                        ? "border-teal-400 bg-teal-400/20 text-teal-300"
                        : "border-slate-700 text-slate-300 group-hover:border-teal-400/60 group-hover:text-teal-300"
                    }`}
                  >
                    {isSelected && isPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4 ml-0.5" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Turntable Deck & Spinning Vinyl */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-800 bg-[#1A1F2B] p-4 sm:p-6 shadow-inner">
            <div className="relative flex h-48 w-48 sm:h-64 sm:w-64 items-center justify-center">
              {/* Platter ring */}
              <div className="absolute inset-0 rounded-full border-4 border-slate-700/60 bg-slate-900/70 shadow-[0_12px_35px_rgba(0,0,0,0.65)]" />

              {/* Spinning Grooved Vinyl Record */}
              <div
                style={{
                  animation: "spin 5.5s linear infinite",
                  animationPlayState: isPlaying ? "running" : "paused",
                }}
                className="relative flex h-[92%] w-[92%] items-center justify-center rounded-full bg-[repeating-radial-gradient(circle_at_center,#14161c_0px,#14161c_2px,#232733_3px,#14161c_4px)] shadow-2xl"
              >
                {/* Vinyl light sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_45deg,transparent_0deg,rgba(255,255,255,0.09)_35deg,transparent_80deg,transparent_200deg,rgba(255,255,255,0.07)_240deg,transparent_290deg)]"
                />

                {/* Center Cover Label */}
                <div className="relative h-22 w-22 sm:h-24 sm:w-24 overflow-hidden rounded-full border-4 border-zinc-900 shadow-md">
                  {coverUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverUrl}
                      alt={activeTrack?.title ?? "Album cover"}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <span className="absolute top-1/2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-400 bg-amber-200 shadow-inner" />
                </div>
              </div>

              {/* Animated Pivoting Tonearm */}
              <div
                aria-hidden="true"
                style={{
                  transform: isPlaying ? "rotate(16deg)" : "rotate(-10deg)",
                  transformOrigin: "26px 26px",
                }}
                className="pointer-events-none absolute -top-1 -right-2 z-20 transition-transform duration-700 ease-out"
              >
                <svg width="86" height="165" viewBox="0 0 86 165" fill="none">
                  {/* Pivot base */}
                  <circle cx="26" cy="26" r="16" fill="#2B3242" stroke="#64748B" strokeWidth="2.5" />
                  <circle cx="26" cy="26" r="6" fill="#CBD5E1" />
                  {/* Arm shaft */}
                  <path
                    d="M26 32 C34 72, 46 105, 58 136"
                    stroke="#E2E8F0"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  {/* Cartridge head */}
                  <rect
                    x="51"
                    y="132"
                    width="14"
                    height="22"
                    rx="4"
                    transform="rotate(-14 51 132)"
                    fill="#334155"
                    stroke="#94A3B8"
                    strokeWidth="1.5"
                  />
                  <circle cx="57" cy="152" r="2.5" fill="#2DD4BF" />
                </svg>
              </div>
            </div>

            {/* START / PAUSE Button on deck */}
            <button
              type="button"
              onClick={togglePlay}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-600 bg-slate-800/90 px-6 py-2 text-xs font-bold tracking-[0.16em] text-white uppercase shadow-md transition hover:border-teal-400 hover:bg-slate-700"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-teal-300" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-teal-300" />
                  <span>Start</span>
                </>
              )}
            </button>
          </div>

          {/* Bottom Turntable Cue Bar */}
          <div className="rounded-2xl border border-slate-800 bg-[#181C27] p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-[0.18em] text-teal-300 uppercase">
                  Turntable Cue {isPlaying ? "•••••" : ""}
                </p>
                <p className="mt-0.5 truncate text-sm font-bold text-white">
                  {activeTrack?.title}
                </p>
                <p className="truncate text-xs text-slate-400">{activeTrack?.artist}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute song" : "Mute song"}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-800 text-slate-300 hover:text-teal-300"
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
                  max={100}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  aria-label="Song volume"
                  className="w-20 accent-teal-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Seekable Progress Bar */}
            <div className="mt-3">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={Math.min(currentTime, duration || 100)}
                onChange={handleSeek}
                aria-label="Song progress"
                className="w-full accent-teal-400 cursor-pointer h-1.5"
              />
              <div className="mt-1 flex justify-between text-[11px] font-medium text-slate-400 tabular-nums">
                <span>{formatTime(currentTime)}</span>
                <span>{duration > 0 ? formatTime(duration) : "--:--"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
