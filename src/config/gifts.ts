import { GiftConfig } from "@/types/birthday";

/**
 * CENTRALIZED GIFT & TIMER CONFIGURATION
 * --------------------------------------
 * Change `DEFAULT_GIFT_DURATION_SECONDS` or any individual gift's `durationSeconds`
 * to adjust how long each surprise stays open before smoothly returning to the
 * three-gift selection screen.
 */
export const DEFAULT_GIFT_DURATION_SECONDS = 12;

export const GIFTS: GiftConfig[] = [
  {
    id: "letter",
    numberLabel: "GIFT 01",
    title: "A Little Letter",
    subtitle: "Words straight from the heart",
    ctaLabel: "Click to open!",
    durationSeconds: 0,
    palette: {
      boxLight: "#FFE3EC",
      boxMid: "#FFC2D6",
      boxDark: "#F49AB8",
      lidTop: "#FFF0F5",
      lidSide: "#FFD4E3",
      lidRim: "#FFAEC9",
      glowColor: "rgba(255, 143, 184, 0.55)",
      badgeBg: "#FFF0F5",
      badgeText: "#B83B68",
    },
  },
  {
    id: "album",
    numberLabel: "GIFT 02",
    title: "Our Little Memories",
    subtitle: "Snapshots we never want to fade",
    ctaLabel: "Click to open!",
    durationSeconds: 0,
    palette: {
      boxLight: "#F2E9FF",
      boxMid: "#DFC8FF",
      boxDark: "#C5A3FA",
      lidTop: "#F8F3FF",
      lidSide: "#E8D7FF",
      lidRim: "#D0B4FC",
      glowColor: "rgba(197, 163, 250, 0.55)",
      badgeBg: "#F5EEFF",
      badgeText: "#6D3FB3",
    },
  },
  {
    id: "movie",
    numberLabel: "GIFT 03",
    title: "One Last Surprise",
    subtitle: "A little movie made of us",
    ctaLabel: "Click to open!",
    durationSeconds: 0,
    palette: {
      boxLight: "#FFECC7",
      boxMid: "#FFD48A",
      boxDark: "#F7B759",
      lidTop: "#FFF6E3",
      lidSide: "#FFE0A8",
      lidRim: "#FAC570",
      glowColor: "rgba(255, 196, 112, 0.55)",
      badgeBg: "#FFF5E0",
      badgeText: "#A65E14",
    },
  },
];
