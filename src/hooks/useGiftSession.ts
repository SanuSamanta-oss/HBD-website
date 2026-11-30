"use client";

import { useEffect, useRef, useState } from "react";

interface UseGiftSessionOptions {
  /** Unique key for the active gift session; changing it resets the timer */
  sessionKey: string | null;
  /** Total duration in seconds before calling onExpire */
  durationSeconds: number;
  /** Whether the timer is currently active */
  isActive: boolean;
  /** Callback fired once when the timer reaches 0 */
  onExpire: () => void;
}

interface UseGiftSessionResult {
  remainingSeconds: number;
  progress: number; // 1 -> 0
  elapsedSeconds: number;
}

/**
 * Reliable single-timer hook for gift viewing sessions.
 * - Uses timestamp deltas so timing stays accurate.
 * - Automatically pauses while the browser tab is hidden so content is never skipped.
 * - Guarantees cleanup and prevents duplicate or stale expiration callbacks.
 */
export function useGiftSession({
  sessionKey,
  durationSeconds,
  isActive,
  onExpire,
}: UseGiftSessionOptions): UseGiftSessionResult {
  const hasTimer = durationSeconds > 0;
  const durationMs = Math.max(1000, durationSeconds * 1000);
  const [sessionState, setSessionState] = useState<{
    key: string | null;
    ms: number;
  }>({ key: sessionKey, ms: 0 });

  const onExpireRef = useRef(onExpire);
  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  const hasExpiredRef = useRef(false);
  const lastTickRef = useRef<number | null>(null);
  const accumulatedRef = useRef(0);

  useEffect(() => {
    accumulatedRef.current = 0;
    hasExpiredRef.current = false;
    lastTickRef.current = null;

    if (!isActive || !sessionKey || !hasTimer) {
      return;
    }

    lastTickRef.current = performance.now();

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (lastTickRef.current !== null) {
          accumulatedRef.current += performance.now() - lastTickRef.current;
          lastTickRef.current = null;
        }
      } else {
        lastTickRef.current = performance.now();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    const intervalId = window.setInterval(() => {
      if (document.hidden || hasExpiredRef.current) {
        return;
      }

      const now = performance.now();
      const delta = lastTickRef.current !== null ? now - lastTickRef.current : 0;
      lastTickRef.current = now;
      accumulatedRef.current = Math.min(durationMs, accumulatedRef.current + delta);

      setSessionState({ key: sessionKey, ms: accumulatedRef.current });

      if (accumulatedRef.current >= durationMs && !hasExpiredRef.current) {
        hasExpiredRef.current = true;
        window.clearInterval(intervalId);
        onExpireRef.current();
      }
    }, 100);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [sessionKey, durationMs, isActive, hasTimer]);

  const elapsedMs = sessionState.key === sessionKey ? sessionState.ms : 0;
  const remainingMs = Math.max(0, durationMs - elapsedMs);
  const remainingSeconds = Math.ceil(remainingMs / 1000);
  const progress = Math.max(0, Math.min(1, remainingMs / durationMs));
  const elapsedSeconds = elapsedMs / 1000;

  return { remainingSeconds, progress, elapsedSeconds };
}
