export const site = {
  name: "Body Manual",
  tagline:
    "Movement mechanics — optimizing the human frame to fix posture and pain.",
  whatsapp: "16474096843",
  whatsappDisplay: "+1 (647) 409-6843",
  instagram: "thebodymanual.co",
  instagramUrl: "https://www.instagram.com/thebodymanual.co/",
  // Paste your Behold feed ID here to show the live Instagram feed.
  // Get it free at behold.so → create a feed for @thebodymanual.co → copy the Feed ID.
  // Leave empty to show the styled topic tiles instead.
  instagramWidgetId: "",
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// On GitHub Pages the site lives under /<repo-name>. next/image and next/link
// add this automatically; for raw <img>/<video>/fetch paths, wrap with asset().
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (path: string) => `${basePath}${path}`;

export type Reel = {
  // Instagram shortcode — the bit after /reel/ or /p/ in the URL.
  // Used for the "open on Instagram" link and the embed fallback.
  shortcode: string;
  caption: string;
  // Optional self-hosted files for instant, on-site playback (fastest path).
  //   video  -> drop an .mp4 in /public/videos/  e.g. "/videos/reel1.mp4"
  //   poster -> drop a thumbnail in /public/images/reels/  e.g. "/images/reels/reel1.jpg"
  // Leave video empty to fall back to the Instagram embed (loads only on tap).
  video?: string;
  poster?: string;
};

// Cover thumbnails are already saved in /public/images/reels (reel1–4.jpg).
// Tapping a card plays the local /public/videos/reelN.mp4 if present; until you
// add those mp4s it falls back to the live Instagram embed automatically.
// For the fastest, fully on-site playback, drop reel1.mp4 … reel4.mp4 in.
export const reels: Reel[] = [
  {
    shortcode: "DZfEGnJREmQ",
    caption: "Posture, decoded",
    video: "/videos/reel1.mp4",
    poster: "/images/reels/reel1.jpg",
  },
  {
    shortcode: "DZfC4t6RLIb",
    caption: "Move better, daily",
    video: "/videos/reel2.mp4",
    poster: "/images/reels/reel2.jpg",
  },
  {
    shortcode: "DZeMNlgs6W1",
    caption: "Fix the cause",
    video: "/videos/reel3.mp4",
    poster: "/images/reels/reel3.jpg",
  },
  {
    shortcode: "DZbKU7RxmE1",
    caption: "Stronger foundations",
    video: "/videos/reel4.mp4",
    poster: "/images/reels/reel4.jpg",
  },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  outcomes: string[];
  image: string;
};

export const services: Service[] = [
  {
    slug: "posture-restoration",
    title: "Posture Restoration",
    short: "Realign the upper and lower body, gently and progressively.",
    description:
      "Years of sitting, screens, and habit pull the body out of alignment. Through targeted assessment and corrective movement, we restore the natural posture of both your upper body — neck, shoulders, spine — and lower body, so standing tall feels effortless again.",
    outcomes: [
      "Upper-body alignment: neck, shoulders, thoracic spine",
      "Lower-body alignment: hips, pelvis, knees",
      "Lasting habits, not temporary fixes",
    ],
    image: "/images/la7.png",
  },
  {
    slug: "pain-management",
    title: "Pain Management",
    short: "Resolve the source of tennis elbow, ankle pain, and more.",
    description:
      "Pain is a signal, not the problem itself. We trace discomfort — from tennis elbow to nagging ankle pain — back to its root in how you load and move, then unwind it with hands-on work and a focused movement plan.",
    outcomes: [
      "Tennis elbow & repetitive-strain pain",
      "Ankle, knee, and joint discomfort",
      "Relief that addresses the cause",
    ],
    image: "/images/la16.png",
  },
  {
    slug: "flat-feet",
    title: "Flat Feet Correction",
    short: "Rebuild your natural arch from the ground up.",
    description:
      "Your feet are the foundation of every movement. We strengthen and retrain the muscles that support your arch, improving how force travels through your whole body — reducing strain on knees, hips, and back along the way.",
    outcomes: [
      "Restore and strengthen the natural arch",
      "Better balance and load distribution",
      "Less knock-on strain upstream",
    ],
    image: "/images/la2.png",
  },
  {
    slug: "leg-length-discrepancy",
    title: "Leg Length Discrepancy",
    short: "Balance the body when one side carries more than the other.",
    description:
      "A difference in leg length — real or functional — quietly distorts your gait, hips, and spine. We assess the true source and address it through corrective movement and alignment work so your body shares the load evenly again.",
    outcomes: [
      "Assess functional vs. structural difference",
      "Rebalance gait, hips, and spine",
      "Even, comfortable load through both sides",
    ],
    image: "/images/la9.png",
  },
  {
    slug: "movement-stiffness",
    title: "Movement & Stiffness Relief",
    short: "Free up the pain and stiffness that movement brings on.",
    description:
      "When everyday movement brings stiffness or pain, the body is asking for better mechanics. We restore range, ease, and control so movement feels smooth — whether that's reaching overhead, climbing stairs, or simply getting out of bed.",
    outcomes: [
      "Restore comfortable range of motion",
      "Ease pain triggered by movement",
      "Move through your day without bracing",
    ],
    image: "/images/la4.png",
  },
];
