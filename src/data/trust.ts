export type TrustPoint = {
  title: string;
  text: string;
};

export const sellerRatings = [
  "Accurate description",
  "Shipping speed",
  "Shipping cost",
  "Communication",
] as const;

export const trustPoints: TrustPoint[] = [
  {
    title: "100% positive feedback",
    text: "The eBay store shows 100% positive feedback across 1,800+ items sold.",
  },
  {
    title: "5.0 seller ratings",
    text: "5.0/5.0 for accurate description, shipping speed, shipping cost, and communication.",
  },
  {
    title: "Sleeved slabs",
    text: "Every graded card is immediately placed in a protective plastic sleeve to prevent scuffs, scratches, and blemishes.",
  },
  {
    title: "Packed and shipped with care",
    text: "Cards are verified authentic, carefully packaged, and shipped fast and securely.",
  },
  {
    title: "From East Texas, nationwide",
    text: "Founded in East Texas in 2016. Selling on eBay since January 2017. Ships nationwide across the United States.",
  },
  {
    title: "An independent shop",
    text: "Wartooth Collectibles is a small business. Your order supports that shop, not a chain.",
  },
];
