// constants/platforms.js
// Static lookup table of platform constraints. Kept separate from logic
// so rules can be tweaked without touching any component or hook.

export const PLATFORM_LIMITS = [
  {
    key: "x",
    name: "X (Twitter)",
    accent: "#000000",
    maxChars: 280,
    maxTags: 10,
    maxAttachments: 4,
    acceptedMedia: ["image", "gif", "video"],
  },
  {
    key: "instagram",
    name: "Instagram",
    accent: "#C13584",
    maxChars: 2200,
    maxTags: 30,
    maxAttachments: 10,
    acceptedMedia: ["image", "video"],
    requiresMedia: true,
  },
  {
    key: "linkedin",
    name: "LinkedIn",
    accent: "#0A66C2",
    maxChars: 3000,
    maxTags: 5,
    maxAttachments: 9,
    acceptedMedia: ["image", "video", "document"],
  },
  {
    key: "threads",
    name: "Threads",
    accent: "#000000",
    maxChars: 500,
    maxTags: 10,
    maxAttachments: 10,
    acceptedMedia: ["image", "video"],
  },
];

export const findPlatform = (key) => PLATFORM_LIMITS.find((p) => p.key === key);
