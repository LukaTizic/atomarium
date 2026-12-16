export type SocialLink = {
  id: "instagram" | "youtube" | "tiktok";
  label: string;
  url: string;
};

export const SITE = {
  name: "Atomarium",
  description:
    "An interactive periodic table. Open any of the 118 elements to see its protons, neutrons and electrons, what it's used for, and why some atoms are radioactive.",
  // Change this to the deployed URL (used for sitemap and social previews).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://atomarium.vercel.app",
  author: {
    name: "Semperor",
    url: "https://github.com/LukaTizic",
  },
  repo: "https://github.com/LukaTizic/atomarium",
  /** The Atomarium video channel. Add or remove platforms here; the site updates everywhere. */
  channel: {
    handle: "@atomariumhq",
    links: [
      { id: "instagram", label: "Instagram", url: "https://www.instagram.com/atomariumhq/" },
      { id: "youtube", label: "YouTube", url: "https://www.youtube.com/@atomariumhq" },
      { id: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@atomariumhq" },
    ] as SocialLink[],
    /** Where "Work with us" sends people. An email wins over the Instagram DM link when set. */
    contactEmail: null as string | null,
    instagramDm: "https://ig.me/m/atomariumhq",
  },
};
