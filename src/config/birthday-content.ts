import { BirthdayContentConfig } from "@/types/birthday";

/**
 * CENTRALIZED BIRTHDAY CONTENT CONFIGURATION
 * ==========================================
 * Edit this file to personalize every name, message, photo, video, and song
 * without touching any React components!
 *
 * WHERE TO PLACE YOUR MEDIA FILES:
 * - Letter decorations (optional): public/images/letter/
 * - Album photographs:             public/images/album/   (e.g. "/images/album/photo-1.jpg")
 * - Video clips:                   public/videos/         (e.g. "/videos/party.mp4")
 * - Background music track:        public/audio/          (e.g. "/audio/song.mp3")
 */

export const SISTER_NAME = "Priyanka";
export const SENDER_NAME = "on behalf of baba , maa , ami";

export const BIRTHDAY_CONTENT: BirthdayContentConfig = {
  sisterName: SISTER_NAME,
  senderName: SENDER_NAME,
  pageTitle: "A Little Birthday Surprise 🎀",
  pageDescription: "Three little surprises made with lots of love, just for you.",

  welcome: {
    heading: "Heyyy! Someone has a little surprise waiting for you...",
    question: "Are you excited?",
    yesButton: "YESSS! 💗",
    noButton: "Nooo 🙈",
    yesCelebrationMessage: "YAYYYY! I knew you would be excited! 🎀",
    noPlayfulMessages: [
      "Waittt... are you sure? 🥺",
      "I worked so hard on this surprise!",
      "Just one little surprise? Pleaseee!",
      "Okay, but the gifts are waiting for you!",
    ],
  },

  giftSelection: {
    heading: "Three Little Surprises For You!",
    subheading: "Made with lots of love, just for you.",
    openedBadge: "Opened 💗",
    reopenHint: "Click to view again!",
  },

  letter: {
    heading: "Hey, beautiful lady Priyanka! 🎀",
    subheading: "Here is a special letter for you...",
    paragraphs: [
      "Happy birthday to the **natkhat girl in the house!** ❤️",
      "Toh madam , aaj aapka special day hai! aro ak bochorer buri geli, but honestly, cha cha kora , rager mathay gaalgali deuya, paglamo ekhono ekdom same ache! 😂",
      "You know what? Life wouldn't be the same without you. Roj sokale uthei kemon jhograr mood thake , majhe moddhe ekjon arekjon ke irritate kori, ba choto choto bishoy niye torko kori, at the end of the day, you're someone who makes our home feel more alive.",
      "Sometimes you're the sweetest person, sometimes the most irritating one (and you know exactly what I mean! 😭), but that's what makes you YOU!",
      "Didi, you might not always realize it, but you are really special. Beshi proshongsha korbo na , mathay uthe jabi.",
      "I hope life gives you everything your heart wishes for. Tor shob dreams fulfill hok, you achieve everything you've ever wanted, and you always keep smiling like the crazy, happy girl you are.",
      "And haan, ekta kotha mone rekhish , boro bole beshi attitude dekhash na! height e shei chotoi achis 😂. I may not say it every day, but I'm genuinely lucky to have you as my sister. Thank you for being you, for all the little moments, all the laughter, and even those annoying moments that somehow become funny memories later.",
      "**Stay happy, stay crazy, stay beautiful, and never stop being the Priyanka we all know and love.**",
      "Once again, Happiest Birthday, Didi! ❤️",
    ],
    closing: "Lots of love, hugs, and endless wishes.",
    signature: "on behalf of baba , maa , ami",
    ps: "P.S. Aajke tomar din, tai aajke kono jhogra nei... but only for today! Kal theke abar normal programming shuru. 😂💕",
  },

  album: {
    heading: "Our Little Memory Lane",
    subheading: "A collection of moments that deserve to stay forever.",
    photosPerPage: 4,
    photos: [
      {
        id: "memory-1",
        src: "/images/album/photo-1.jpg",
        alt: "Priyanka in red and gold saree",
        caption: "Graceful in red, glowing with that timeless smile of yours.",
        orientation: "portrait",
        rotation: 0,
        tapeColor: "pink",
      },
      {
        id: "memory-2",
        src: "/images/album/photo-2.jpg",
        alt: "Festive evening together",
        caption: "Festive lights, warm smiles, and the best company by our side.",
        orientation: "landscape",
        rotation: 0,
        tapeColor: "lavender",
      },
      {
        id: "memory-3",
        src: "/images/album/photo-6.jpg",
        alt: "Priyanka at a cozy cafe",
        caption: "Sweet, calm, and effortlessly adorable in every little moment.",
        orientation: "portrait",
        rotation: 0,
        tapeColor: "peach",
      },
      {
        id: "memory-4",
        src: "/images/album/photo-5.jpg",
        alt: "Family celebration together",
        caption: "Our whole little world in one frame, celebrating love and togetherness.",
        orientation: "landscape",
        rotation: 0,
        tapeColor: "mint",
      },
      {
        id: "memory-5",
        src: "/images/album/photo-3.jpg",
        alt: "Priyanka portrait in red saree",
        caption: "A quiet, radiant moment that captures how special you truly are.",
        orientation: "portrait",
        rotation: 0,
        tapeColor: "pink",
      },
      {
        id: "memory-6",
        src: "/images/album/photo-4.jpg",
        alt: "Priyanka under bright blue sky",
        caption: "Bright skies and gentle sunshine, yet your smile shines the brightest.",
        orientation: "portrait",
        rotation: 0,
        tapeColor: "lavender",
      },
      {
        id: "memory-7",
        src: "/images/album/photo-7.jpg",
        alt: "Priyanka in pink sweater by the river",
        caption: "Pretty in pink, soaking in the peaceful breeze and golden light.",
        orientation: "portrait",
        rotation: 0,
        tapeColor: "peach",
      },
      {
        id: "memory-8",
        src: "/images/album/photo-8.jpg",
        alt: "Birthday celebration with Maa",
        caption: "Two of the brightest hearts in our home, wrapped in birthday joy.",
        orientation: "portrait",
        rotation: 0,
        tapeColor: "mint",
      },
    ],
  },

  movie: {
    heading: "A Little Movie of Us",
    subheading: "Some moments deserve their own little movie.",
    finalMessage:
      "And no matter how much time passes, these memories will always be special.",
    audioTitle: "Vinyl Record Collection",
    scenes: [
      {
        id: "scene-1",
        sceneNumber: 1,
        sceneTag: "SCENE 01 — PARTY & HAPPINESS",
        title: "Celebrations & Big Smiles",
        subtitle: "Fun birthday moments, laughter, and bright happy energy.",
        videoSrc: "/videos/scene-1.mp4",
        moodGradient: "linear-gradient(135deg, #FF9EBB 0%, #FFD194 50%, #FF8FB8 100%)",
        moodAccent: "#FFF5F8",
        caption: "Clip 01 — Fun & celebrations",
        previewDurationSeconds: 4,
      },
      {
        id: "scene-2",
        sceneNumber: 2,
        sceneTag: "SCENE 02 — SWEET MEMORIES",
        title: "The Little Moments",
        subtitle: "Cute memories and favorite snapshots woven together.",
        videoSrc: "/videos/scene-2.mp4",
        moodGradient: "linear-gradient(135deg, #D9B8FF 0%, #FFB8D6 50%, #FFE4EC 100%)",
        moodAccent: "#FFF9FC",
        caption: "Clip 02 — Sweet & cozy moments",
        previewDurationSeconds: 4,
      },
      {
        id: "scene-3",
        sceneNumber: 3,
        sceneTag: "SCENE 03 — EMOTIONAL ENDING",
        title: "Always Special",
        subtitle: "Slower, softer moments with a heartfelt birthday wish.",
        videoSrc: "/videos/scene-3.mp4",
        moodGradient: "linear-gradient(135deg, #C7B2FF 0%, #F4A8C8 50%, #FCE7D6 100%)",
        moodAccent: "#FFFDF9",
        caption: "Clip 03 — Always special",
        previewDurationSeconds: 4,
      },
    ],
    vinylTracks: [
      {
        id: "track-1",
        numberLabel: "#01",
        tag: "BOLLYWOOD / DANCE",
        title: "Shararat",
        artist: "Madhubanti Bagchi, Jasmine Sandlas",
        youtubeId: "Gayw5AQvWcQ",
      },
      {
        id: "track-2",
        numberLabel: "#02",
        tag: "BOLLYWOOD / CLASSIC",
        title: "Beedi",
        artist: "Sunidhi Chauhan, Sukhwinder Singh",
        youtubeId: "WeCkQHrGDFo",
      },
      {
        id: "track-3",
        numberLabel: "#03",
        tag: "SOULFUL / MELODY",
        title: "Alfaaz",
        artist: "Hamza Malik, Zain Zohaib",
        youtubeId: "Vug4YLiIsaU",
      },
      {
        id: "track-4",
        numberLabel: "#04",
        tag: "BENGALI / INDIE",
        title: "December'er Shohorey",
        artist: "Sourav Saha — Mad About Drama",
        youtubeId: "O21du1O7BcQ",
      },
    ],
  },

  finale: {
    heading: "Happy Birthday, Priyanka! 🎈",
    subheading: "Move your cursor or tap the balloons to play with them!",
    message: "You unlocked all three surprises — wishing you the happiest year ahead!",
    videoSrc: "/videos/finale-animation.mp4",
    afterVideoSrc: "/videos/finale-after.mp4",
    afterVideoLabel: "Virtual Fart For You 💨",
    // voiceSrc: "/audio/finale-voice.mp3",
  },
};
