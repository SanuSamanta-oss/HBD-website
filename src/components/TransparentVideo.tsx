"use client";

import React, { useEffect, useRef } from "react";

interface TransparentVideoProps {
  src: string;
  className?: string;
  ariaLabel?: string;
}

/**
 * Renders a video with a solid black background onto a transparent <canvas>
 * by edge-flood-filling near-black background pixels to alpha = 0 while
 * preserving dark details (eyes, outlines) inside the subject.
 */
export function TransparentVideo({
  src,
  className = "",
  ariaLabel = "Animated celebration",
}: TransparentVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let rafId = 0;
    let visited: Uint8Array | null = null;
    let queue: Int32Array | null = null;

    const processFrame = () => {
      if (video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0) {
        const w = video.videoWidth;
        const h = video.videoHeight;

        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          visited = new Uint8Array(w * h);
          queue = new Int32Array(w * h);
        }

        ctx.drawImage(video, 0, 0, w, h);
        const frame = ctx.getImageData(0, 0, w, h);
        const data = frame.data;

        if (visited && queue) {
          visited.fill(0);
          let head = 0;
          let tail = 0;

          const isBg = (idx: number) => {
            const p = idx * 4;
            return data[p] < 44 && data[p + 1] < 44 && data[p + 2] < 44;
          };

          // Seed flood-fill from all 4 outer borders
          for (let x = 0; x < w; x++) {
            const top = x;
            if (!visited[top] && isBg(top)) {
              visited[top] = 1;
              queue[tail++] = top;
            }
            const bottom = (h - 1) * w + x;
            if (!visited[bottom] && isBg(bottom)) {
              visited[bottom] = 1;
              queue[tail++] = bottom;
            }
          }
          for (let y = 1; y < h - 1; y++) {
            const left = y * w;
            if (!visited[left] && isBg(left)) {
              visited[left] = 1;
              queue[tail++] = left;
            }
            const right = y * w + (w - 1);
            if (!visited[right] && isBg(right)) {
              visited[right] = 1;
              queue[tail++] = right;
            }
          }

          while (head < tail) {
            const curr = queue[head++];
            const p = curr * 4;
            data[p + 3] = 0;

            const cx = curr % w;
            const cy = (curr - cx) / w;

            if (cx > 0) {
              const n = curr - 1;
              if (!visited[n] && isBg(n)) {
                visited[n] = 1;
                queue[tail++] = n;
              }
            }
            if (cx < w - 1) {
              const n = curr + 1;
              if (!visited[n] && isBg(n)) {
                visited[n] = 1;
                queue[tail++] = n;
              }
            }
            if (cy > 0) {
              const n = curr - w;
              if (!visited[n] && isBg(n)) {
                visited[n] = 1;
                queue[tail++] = n;
              }
            }
            if (cy < h - 1) {
              const n = curr + w;
              if (!visited[n] && isBg(n)) {
                visited[n] = 1;
                queue[tail++] = n;
              }
            }
          }

          // Soften any remaining near-black anti-aliased fringe pixels adjacent to transparent bg
          for (let i = 0; i < w * h; i++) {
            if (visited[i]) continue;
            const p = i * 4;
            const maxC = Math.max(data[p], data[p + 1], data[p + 2]);
            if (maxC < 55) {
              const x = i % w;
              const y = (i - x) / w;
              const touchesBg =
                (x > 0 && visited[i - 1]) ||
                (x < w - 1 && visited[i + 1]) ||
                (y > 0 && visited[i - w]) ||
                (y < h - 1 && visited[i + w]);
              if (touchesBg) {
                data[p + 3] = Math.round((maxC / 55) * 140);
              }
            }
          }

          ctx.putImageData(frame, 0, 0);
        }
      }

      rafId = window.requestAnimationFrame(processFrame);
    };

    video.play().catch(() => {});
    rafId = window.requestAnimationFrame(processFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      video.pause();
    };
  }, [src]);

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="pointer-events-none absolute h-0 w-0 opacity-0"
      />
      <canvas
        ref={canvasRef}
        aria-label={ariaLabel}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
