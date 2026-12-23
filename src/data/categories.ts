import { ebayStoreUrl } from "../lib/site.ts";

export type Category = {
  index: string;
  title: string;
  kicker: string;
  summary: string;
  href: string;
  cta: string;
};

/** Category cards link to the eBay store. They are not a live inventory. */
export const categories: Category[] = [
  {
    index: "01",
    kicker: "Graded",
    title: "PSA-Graded Slabs",
    summary:
      "Vintage and modern Pokémon cards sealed in PSA holders. Every graded card is placed in a protective plastic sleeve before it ships.",
    href: ebayStoreUrl,
    cta: "Shop graded slabs on eBay",
  },
  {
    index: "02",
    kicker: "Vintage",
    title: "Vintage Pokémon Cards",
    summary:
      "Wizards of the Coast, Topps, EX, and Diamond & Pearl singles — earlier eras, graded and raw, with the card and condition shown on the listing.",
    href: ebayStoreUrl,
    cta: "Shop vintage cards on eBay",
  },
  {
    index: "03",
    kicker: "Modern",
    title: "Modern Near Mint Singles",
    summary:
      "Sword & Shield and newer sets in Near Mint condition. Ungraded, photographed, and described on the eBay listing.",
    href: ebayStoreUrl,
    cta: "Shop modern singles on eBay",
  },
  {
    index: "04",
    kicker: "Set building",
    title: "Reverse Holos & Set Fillers",
    summary:
      "Reverse holos, rares, and the commons and uncommons that finish a set — not only the chase cards.",
    href: ebayStoreUrl,
    cta: "Shop singles on eBay",
  },
];
