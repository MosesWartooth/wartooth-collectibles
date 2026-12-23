import { ebayStoreUrl, instagramUrl } from "../lib/site.ts";

/**
 * Official Wartooth Collectibles platforms.
 *
 * The hub, footer, hero buttons, and JSON-LD `sameAs` all read this list.
 * To add a future storefront, append one object with a real https URL.
 * Nothing in this file is rendered until it has a working link.
 */
export type Platform = {
  id: string;
  name: string;
  href: string;
  kicker: string;
  blurb: string;
  cta: string;
  /** Hero buttons. Every platform still appears in the hub and the footer. */
  hero?: "primary" | "secondary";
};

export const platforms: Platform[] = [
  {
    id: "ebay",
    name: "eBay Store",
    href: ebayStoreUrl,
    kicker: "Shop the inventory",
    blurb:
      "PSA-graded slabs, vintage singles, and modern Near Mint cards. Listings, prices, and shipping terms live here, and checkout runs through eBay.",
    cta: "Shop the eBay Store",
    hero: "primary",
  },
  {
    id: "instagram",
    name: "Instagram",
    href: instagramUrl,
    kicker: "Photos and updates",
    blurb:
      "New arrivals, slab photos, and shop updates from Wartooth Collectibles. Follow along between drops.",
    cta: "Follow on Instagram",
    hero: "secondary",
  },
];

export function platformById(id: string): Platform {
  const platform = platforms.find((item) => item.id === id);
  if (!platform) throw new Error(`Missing platform: ${id}`);
  return platform;
}

export function heroPlatform(role: "primary" | "secondary"): Platform {
  const platform = platforms.find((item) => item.hero === role);
  if (!platform) throw new Error(`Missing hero platform: ${role}`);
  return platform;
}
