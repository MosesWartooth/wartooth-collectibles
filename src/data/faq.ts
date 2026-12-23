export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

/**
 * Visible FAQ copy and FAQPage structured data are both rendered from this
 * array, so the questions and answers cannot drift apart.
 */
export const faqItems: FaqItem[] = [
  {
    id: "location",
    question: "Where is Wartooth Collectibles located?",
    answer:
      "Wartooth Collectibles is based in Lufkin, Texas, and ships nationwide across the United States. Orders are placed through the eBay store.",
  },
  {
    id: "authentic",
    question: "Are the Pokémon cards authentic?",
    answer:
      "Yes. Every card Wartooth Collectibles sells is authentic and verified. The shop is an independent reseller and is not affiliated with The Pokémon Company, Nintendo, Game Freak, or Creatures.",
  },
  {
    id: "inventory",
    question: "What Pokémon cards do you carry?",
    answer:
      "The shop focuses on authentic Pokémon TCG cards: PSA-graded slabs from vintage and modern sets, and Near Mint ungraded singles from the vintage Wizards of the Coast, Topps, EX, and Diamond & Pearl eras through modern Sword & Shield and newer sets. That includes reverse holos, rares, and set fillers. Current listings are on the eBay store.",
  },
  {
    id: "prices",
    question: "Does this website show live prices or stock?",
    answer:
      "No. Prices and availability change as listings sell. The eBay store is where you see what is actually for sale. This site does not republish prices or stock counts that could fall out of date.",
  },
  {
    id: "slabs",
    question: "How are PSA slabs protected for shipping?",
    answer:
      "Every graded card is immediately placed in a protective plastic sleeve to prevent scuffs, scratches, and blemishes. Cards are then carefully packaged and shipped fast and securely from Lufkin, Texas.",
  },
  {
    id: "near-mint",
    question: "What does Near Mint mean on an ungraded single?",
    answer:
      "Near Mint is a hobby condition for a raw card that is still crisp, with clean corners and no creases. It is not the same thing as a PSA 10. Wartooth sells Near Mint ungraded singles, and the photos and description on the eBay listing are the record of that card.",
  },
  {
    id: "ordering",
    question: "How do I order?",
    answer:
      "Open the Wartooth Collectibles eBay store, choose a listing, and check out on eBay. eBay handles the purchase. The shop ships the card from Lufkin, Texas.",
  },
  {
    id: "ratings",
    question: "What is the shop's eBay track record?",
    answer:
      "100% positive feedback, 1,800+ items sold, and 5.0/5.0 seller ratings for accurate description, shipping speed, shipping cost, and communication. The shop was founded in 2016 and has been selling on eBay since January 2017.",
  },
  {
    id: "shipping-area",
    question: "Do you ship outside the United States?",
    answer:
      "The shop ships nationwide across the United States from Lufkin, Texas. If an international option is offered, it is shown on that eBay listing. Nationwide U.S. shipping is the standard.",
  },
  {
    id: "affiliation",
    question: "Is Wartooth Collectibles affiliated with Pokémon?",
    answer:
      "No. Pokémon and Pokémon TCG are trademarks of The Pokémon Company, Nintendo, Game Freak, and Creatures. Wartooth Collectibles is an independent reseller.",
  },
];
