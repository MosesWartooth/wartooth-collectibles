/**
 * Production site URL, including the path prefix.
 * This is the only value to change when moving to a custom root domain.
 * Rebuild afterward so canonical tags, Open Graph, JSON-LD, robots.txt,
 * the sitemap, and every internal link pick up the new address.
 *
 * GitHub Pages project site:
 *   https://moseswartooth.github.io/wartooth-collectibles/
 * Custom domain at the site root:
 *   https://example.com/
 */
const configuredSiteUrl = "https://moseswartooth.github.io/wartooth-collectibles/";

function normalizeSiteUrl(value: string): string {
  const url = new URL(value);
  if (!url.pathname.endsWith("/")) url.pathname += "/";
  url.hash = "";
  url.search = "";
  return url.toString();
}

/** Absolute site root, always with a trailing slash. */
export const siteUrl = normalizeSiteUrl(configuredSiteUrl);

/** Path prefix, always with a leading slash and a trailing slash. `/` on a root domain. */
export const basePath = new URL(siteUrl).pathname;

export const siteName = "Wartooth Collectibles";

export const ebayStoreUrl = "https://www.ebay.com/str/wartoothcollectibles";

export const instagramUrl = "https://www.instagram.com/wartoothcollectibles/";

export const defaultTitle = "Wartooth Collectibles | Pokémon TCG Cards & PSA Slabs";

export const defaultDescription =
  "Independent Pokémon card shop in Lufkin, Texas. Authentic PSA-graded slabs and Near Mint singles, shipped nationwide. Shop Wartooth Collectibles on eBay.";

export const publishedIso = "2026-12-20";

export const publishedLabel = "December 20, 2026";

export const foundingYear = "2016";

export const ebaySince = "January 2017";

export const ogImage = {
  path: "/images/ebay-store-banner.png",
  width: 1866,
  height: 843,
  alt: "Wartooth Collectibles banner with the shop mascot, a PSA 10 2010 HeartGold & SoulSilver Triumphant Gengar holo, and a PSA 10 2000 Black Star Promo Mew holo.",
} as const;

export const mascotImage = {
  path: "/images/mascot-banner.png",
  width: 1659,
  height: 948,
  alt: "Wartooth Collectibles banner on a black and red field: the mascot holding Porygon, Lickitung behind him, and the red Wartooth Collectibles wordmark.",
} as const;

export const disclaimer =
  "Pokémon and Pokémon TCG are trademarks of The Pokémon Company, Nintendo, Game Freak, and Creatures. Wartooth Collectibles is an independent reseller and is not affiliated with, endorsed, or sponsored by The Pokémon Company, Nintendo, Game Freak, or Creatures.";

export type NavItem = {
  href: string;
  label: string;
  /** Path prefix that marks this item as the current page. */
  currentPrefix?: string;
};

export const navItems: NavItem[] = [
  { href: "/#shop", label: "Shop" },
  { href: "/#categories", label: "Categories" },
  { href: "/#trust", label: "Trust" },
  { href: "/guides/", label: "Guides", currentPrefix: "/guides/" },
  { href: "/#faq", label: "FAQ" },
];

function splitPath(path: string): { pathname: string; hash: string | undefined } {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const hashIndex = normalized.indexOf("#");
  if (hashIndex === -1) return { pathname: normalized, hash: undefined };
  return {
    pathname: normalized.slice(0, hashIndex) || "/",
    hash: normalized.slice(hashIndex + 1),
  };
}

/** Root-relative URL for a page or asset, including the GitHub Pages base path. */
export function assetPath(path: string): string {
  if (path.startsWith("https://") || path.startsWith("#")) return path;
  const { pathname, hash } = splitPath(path);
  const suffix = pathname === "/" ? "" : pathname.slice(1);
  const prefixed = `${basePath}${suffix}`;
  return hash === undefined ? prefixed : `${prefixed}#${hash}`;
}

/** Absolute production URL for a logical site path such as `/guides/`. */
export function absoluteUrl(path: string): string {
  const { pathname, hash } = splitPath(path);
  const suffix = pathname === "/" ? "" : pathname.slice(1);
  const url = `${siteUrl}${suffix}`;
  return hash === undefined ? url : `${url}#${hash}`;
}

/** Stable JSON-LD `@id` on the site root, such as `#store`. */
export function siteId(fragment: string): string {
  return `${absoluteUrl("/")}#${fragment}`;
}
