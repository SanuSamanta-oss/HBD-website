export type GiftId = "letter" | "album" | "movie";

export type ScreenState = "welcome" | "gifts" | "opening" | "viewing" | "finale";

export interface GiftConfig {
  id: GiftId;
  numberLabel: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  /** Duration in seconds before automatically returning to the gift selection screen */
  durationSeconds: number;
  /** Visual palette for the 3D SVG gift box */
  palette: {
    boxLight: string;
    boxMid: string;
    boxDark: string;
    lidTop: string;
    lidSide: string;
    lidRim: string;
    glowColor: string;
    badgeBg: string;
    badgeText: string;
  };
}

export interface PhotoMemory {
  id: string;
  /** Path relative to /public, e.g. "/images/album/photo-1.jpg". Leave empty or use placeholder to show the styled placeholder card. */
  src?: string;
  alt: string;
  caption: string;
  date?: string;
  description?: string;
  /** Controls the natural frame shape without stretching the image */
  orientation: "portrait" | "landscape" | "square";
  /** Optional slight polaroid tilt in degrees (-4 to 4) */
  rotation?: number;
  /** Washi tape accent color */
  tapeColor?: "pink" | "lavender" | "peach" | "mint";
  /** Placeholder theme when src is not yet provided */
  placeholderTheme?: {
    gradient: string;
    label: string;
    emoji: string;
  };
}

export interface VideoScene {
  id: string;
  sceneNumber: number;
  sceneTag: string;
  title: string;
  subtitle: string;
  /** Path relative to /public, e.g. "/videos/party.mp4". Optional until you add your real video clips. */
  videoSrc?: string;
  /** Optional poster image relative to /public */
  posterSrc?: string;
  /** Visual mood gradient used for the cinematic preview when videoSrc is not yet added */
  moodGradient: string;
  moodAccent: string;
  caption: string;
  /** Duration in seconds for this scene in preview mode */
  previewDurationSeconds: number;
}

export interface VinylTrack {
  id: string;
  numberLabel: string;
  tag: string;
  title: string;
  artist: string;
  youtubeId: string;
}

export interface BirthdayContentConfig {
  sisterName: string;
  senderName: string;
  pageTitle: string;
  pageDescription: string;
  welcome: {
    heading: string;
    question: string;
    yesButton: string;
    noButton: string;
    yesCelebrationMessage: string;
    noPlayfulMessages: string[];
  };
  giftSelection: {
    heading: string;
    subheading: string;
    openedBadge: string;
    reopenHint: string;
  };
  letter: {
    heading: string;
    subheading?: string;
    paragraphs: string[];
    closing: string;
    signature: string;
    ps?: string;
    footerNote?: string;
  };
  album: {
    heading: string;
    subheading: string;
    photosPerPage: number;
    photos: PhotoMemory[];
  };
  movie: {
    heading: string;
    subheading: string;
    finalMessage: string;
    /** Path relative to /public, e.g. "/audio/birthday-song.mp3". Optional until you add your song. */
    audioSrc?: string;
    audioTitle: string;
    scenes: VideoScene[];
    vinylTracks: VinylTrack[];
  };
  finale: {
    heading: string;
    subheading: string;
    message: string;
    /** Path relative to /public, e.g. "/videos/finale-animation.mp4" */
    videoSrc?: string;
    /** Second video played right after the first finale video finishes */
    afterVideoSrc?: string;
    afterVideoLabel?: string;
    /** Optional separate voice/audio file relative to /public */
    voiceSrc?: string;
  };
}
