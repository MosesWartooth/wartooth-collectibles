export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Guide = {
  slug: string;
  /** Visible article heading. */
  title: string;
  /** Shorter title tag. The brand name is appended by the page template. */
  seoTitle: string;
  description: string;
  related: string[];
  sections: GuideSection[];
};

export const guides: Guide[] = [
  {
    slug: "buying-psa-graded-pokemon-cards",
    title: "How to buy authentic PSA-graded Pokémon cards online",
    seoTitle: "Buying PSA-Graded Pokémon Cards",
    description:
      "What a PSA slab proves, how to read the label and cert number, and how Wartooth Collectibles sleeves graded Pokémon cards before they ship.",
    related: ["protective-slab-sleeving", "ordering-and-shipping-on-ebay"],
    sections: [
      {
        heading: "What a PSA slab is",
        paragraphs: [
          "PSA, Professional Sports Authenticator, is an independent grading company. It is not The Pokémon Company, and a slab is not a product Pokémon printed. When a card is graded, it is sealed in a rigid plastic holder with a label. Collectors call that holder a slab.",
          "The label names the card, the set, the grade, and a certification number. Grades run from 1 to 10. A PSA 10 is labeled GEM MT, the highest grade PSA assigns. The number is an opinion of condition, made when the card was graded, then sealed so the card itself stays put.",
          "People buy slabs because the grade is standardized and the card is shut away from fingerprints, bent corners, and a humid room. The grade does not tell you whether the price is fair. That is still a comparison you make from the listing, recent sales, and the card you actually want.",
        ],
      },
      {
        heading: "What to check before you buy",
        paragraphs: [
          "A clean listing gives you enough to verify the holder before you pay. Use the photos and the cert number, not a cropped highlight of the grade.",
        ],
        bullets: [
          "The label should name the card, the set or year, the card number, and the grade. Those details should match the title of the listing.",
          "The certification number can be looked up on PSA's public cert page. That lookup is yours to do. The result should match the label in the photos.",
          "Photos should show the full slab, front label included, not a tight crop that hides a crack, a cloudy case, or a lifted label.",
          "The seller's record matters as much as the scan. Wartooth Collectibles sells on eBay with 100% positive feedback, 1,800+ items sold, and 5.0/5.0 seller ratings for accurate description, shipping speed, shipping cost, and communication.",
        ],
      },
      {
        heading: "How Wartooth handles a graded card",
        paragraphs: [
          "Every graded card at Wartooth Collectibles is placed in a protective plastic sleeve as soon as it is ready to sell. The sleeve is there to keep the slab itself from picking up scuffs, scratches, and blemishes. The card inside a PSA 10 can stay a 10 while the plastic case gets marked up in a bin or a mailer. A sleeve is a simple way to keep the holder looking the way it did in the photos.",
          "The rest of the promise is the same one used for raw cards. Cards are authentic, verified, carefully packaged, and shipped fast and securely from Lufkin, Texas, to buyers across the United States.",
        ],
      },
      {
        heading: "Vintage slabs and modern slabs",
        paragraphs: [
          "The shop carries both. Vintage graded cards include earlier eras such as Wizards of the Coast, Topps, EX, and Diamond & Pearl. Modern graded cards include Sword & Shield and newer sets. A PSA 10 from 2000 and a PSA 10 from a recent set are both 10s, and they are different cards in different markets.",
          "Buy the card you want. Use the grade as a condition reference, not as a reason to skip the set name, the card number, or the photos. The shop banner shows the kind of graded cards collectors come for, including a PSA 10 2010 HeartGold & SoulSilver Triumphant Gengar holo and a PSA 10 2000 Black Star Promo Mew holo. Artwork on this site is not a live stock list. What is for sale is the eBay store.",
        ],
      },
      {
        heading: "Where to shop",
        paragraphs: [
          "Graded inventory is listed in the Wartooth Collectibles eBay store. Prices and which slabs are available change as cards sell. This website is the hub for the shop. It does not take payment, and it does not keep a second catalog that could disagree with eBay.",
        ],
      },
    ],
  },
  {
    slug: "near-mint-singles",
    title: "How Near Mint Pokémon singles are described and shipped",
    seoTitle: "Near Mint Pokémon Singles",
    description:
      "What Near Mint means on an ungraded Pokémon card, which eras Wartooth Collectibles carries, and how raw singles are packaged to ship.",
    related: ["vintage-and-modern-pokemon-sets", "ordering-and-shipping-on-ebay"],
    sections: [
      {
        heading: "Ungraded does not mean unchecked",
        paragraphs: [
          "A raw card has not been sealed by a grading company. Condition is described in hobby language instead of a PSA number. Near Mint, often shortened to NM, is the condition collectors expect when a card is still crisp: clean corners, no creases, and a surface that has not been scratched up in a binder.",
          "Near Mint is not a claim that the card is pack-fresh under a loupe, and it is not a PSA 10. Centering can sit a little off on a Near Mint card. A crease, a soft corner, or whitening worn into the back edge usually drops a card below that. Those differences are why the listing photos matter more than the two letters in the title.",
          "Factory quirks are their own category. A print line, a speck in the holo, or an off-center cut can leave the factory that way. Sellers differ on how they describe them. Read the description, look at the photos, and ask through eBay before you buy if something in the scan is unclear.",
        ],
      },
      {
        heading: "What Wartooth sells raw",
        paragraphs: [
          "Wartooth Collectibles sells Near Mint ungraded singles from the vintage Wizards of the Coast, Topps, EX, and Diamond & Pearl eras through modern Sword & Shield and newer sets. The mix includes reverse holos, rares, and set fillers, the commons and uncommons that complete a set, not only the chase cards.",
          "Every card is sold as authentic and verified. A proxy, a trimmed card, or a reprint that is not the real thing does not belong in the store.",
        ],
      },
      {
        heading: "Packing a raw card for the mail",
        paragraphs: [
          "A raw card needs more between it and the mailbox than a slab does, because the card face is exposed. Careful packaging means the card is protected from bends, corner dings, and surface scuffs in transit. Wartooth's standard on every order is the same: cards are carefully packaged and shipped fast and securely from Lufkin, Texas.",
          "As general hobby practice, collectors expect a soft sleeve at minimum, and most careful shipments add something rigid so a mailer cannot crease the card. When you compare sellers, look for one who talks about packaging plainly and whose description and shipping ratings stay consistent. Wartooth's eBay seller ratings are 5.0/5.0 on accurate description, shipping speed, shipping cost, and communication.",
        ],
      },
      {
        heading: "When a slab is worth it, and when raw is enough",
        paragraphs: [
          "Grading costs money and time. It is worth it for some cards and a poor use of both for others. A Near Mint rare you want in a binder does not need a slab. A vintage holo you want sealed and easy to show may. Wartooth sells both, so you can choose card by card instead of treating a grade as a requirement.",
        ],
      },
    ],
  },
  {
    slug: "vintage-and-modern-pokemon-sets",
    title: "Vintage and modern Pokémon cards, from WotC to Sword & Shield",
    seoTitle: "Vintage and Modern Pokémon Cards",
    description:
      "A plain-language map of the Pokémon card eras Wartooth Collectibles carries, from Wizards of the Coast and Topps through EX, Diamond & Pearl, and modern sets.",
    related: ["near-mint-singles", "buying-psa-graded-pokemon-cards"],
    sections: [
      {
        heading: "Two markets, one shop",
        paragraphs: [
          "Collectors use vintage and modern loosely. In this shop, vintage means the earlier printed eras: Wizards of the Coast, Topps, EX, and Diamond & Pearl. Modern means Sword & Shield and newer sets. Both are real Pokémon cards. They were printed years apart, on different card stock, with different holo patterns, and people collect them for different reasons.",
          "A PSA 10 is a condition grade, not a verdict on which era is better. Read the set name and the card number. Compare the photo to a set list you trust. Then buy from a seller whose record you can check. Wartooth's record is on the eBay store: 100% positive feedback and 1,800+ items sold.",
        ],
      },
      {
        heading: "Wizards of the Coast and Topps",
        paragraphs: [
          "The English Pokémon Trading Card Game launched under Wizards of the Coast in 1999 with Base Set. The WotC era runs through the early 2000s and includes Base, Jungle, Fossil, Team Rocket, the Gym sets, Neo, Legendary Collection, and the e-Reader sets that closed the era. Holos from these sets have a distinctive sparkle, and the card backs carry the Wizards of the Coast copyright line.",
          "Topps Pokémon cards are a separate product from the TCG. Topps printed its own Pokémon cards, including movie and Chrome sets. They are widely collected, and they are not legal cards for the Pokémon TCG. Wartooth's vintage inventory includes Topps alongside WotC, so it helps to notice which one a listing actually is.",
        ],
      },
      {
        heading: "EX and Diamond & Pearl",
        paragraphs: [
          "The EX series began in 2003 with EX Ruby & Sapphire. It brought ex cards, gold stars, and a new card frame. Diamond & Pearl followed in 2007, with another layout change and Pokémon LV.X. HeartGold & SoulSilver arrived in 2010. Triumphant, from that era, is the set on the shop banner's 2010 Gengar holo, card #94.",
          "A lot of collectors now file EX and Diamond & Pearl with vintage, even though they are not 1999 cards. The shop does the same when it talks about vintage singles. The borders, the holo, and the back copyright are the quickest way to tell these cards from a WotC holo and from a modern full art.",
        ],
      },
      {
        heading: "Modern sets, from Sword & Shield forward",
        paragraphs: [
          "Sword & Shield launched in 2020 and ran through a long list of main sets, special sets, and illustration rares. Newer sets continue that modern style: several rarities of the same Pokémon, full-art cards, and much larger print runs than 1999.",
          "Modern Near Mint singles are usually easier to find than vintage holos. That is why reverse holos and set fillers are a normal part of the inventory. Building a modern set is often a stack of inexpensive cards plus a few expensive ones. Vintage collecting is more often one card at a time.",
        ],
      },
      {
        heading: "How to choose",
        paragraphs: [
          "Buy the era you like looking at. If you are finishing a set, fillers and reverse holos matter as much as the rare. If you are buying a single vintage holo, the photos and the seller's description rating matter more than a trend. Wartooth lists both kinds of cards in the same eBay store, with the set and condition written on the listing.",
        ],
      },
    ],
  },
  {
    slug: "protective-slab-sleeving",
    title: "Why PSA slabs get a protective sleeve",
    seoTitle: "Why PSA Slabs Need a Sleeve",
    description:
      "A PSA holder seals the card, but the plastic case still scuffs. Why Wartooth Collectibles sleeves every graded card before it ships.",
    related: ["buying-psa-graded-pokemon-cards", "ordering-and-shipping-on-ebay"],
    sections: [
      {
        heading: "The card is sealed. The case is not.",
        paragraphs: [
          "A PSA holder is there to seal the card. Dust, fingerprints, and a bent corner should not reach the card inside an intact slab. The outside of the holder is still plastic. It rubs against other slabs, shelves, and the wall of a mailer.",
          "Those marks do not change the grade printed on the label. They do change how the slab looks, and how cleanly it sits in a collection. A cloudy corner, a hairline scratch across the front, or a scuff on the label edge is a common complaint from buyers who received a 10 that no longer looked like the photo. Most of those marks happen after grading.",
        ],
      },
      {
        heading: "What Wartooth does",
        paragraphs: [
          "Every graded card is immediately placed in a protective plastic sleeve to prevent scuffs, scratches, and blemishes. That is the shop's standard, not an add-on. The sleeve stays on for storage and for the trip from Lufkin to your mailbox.",
          "The rest of the promise matches the raw cards. Cards are authentic, verified, carefully packaged, and shipped fast and securely.",
        ],
      },
      {
        heading: "What a sleeve does not do",
        paragraphs: [
          "A sleeve does not raise a grade. It does not repair a cracked holder, a peeled label, or a card that was graded years ago and stored loose. If a slab is damaged, the photos should show it and the description should say so. Wartooth's eBay rating for accurate description is 5.0/5.0. That is the standard to hold any listing to, sleeved or not.",
          "Sleeving is also not authentication. The slab, the label, and the cert number are what you check for the grade. The sleeve is only a cover for the plastic.",
        ],
      },
      {
        heading: "A small habit once the card arrives",
        paragraphs: [
          "If you buy graded cards from more than one seller, sleeve them when they arrive and keep them sleeved on the shelf. Plastic-on-plastic rubbing happens in a personal collection too. It is a cheap step, and it is the first thing Wartooth does with a graded card.",
        ],
      },
    ],
  },
  {
    slug: "ordering-and-shipping-on-ebay",
    title: "How to order, and how shipping from Lufkin works",
    seoTitle: "Ordering and Shipping on eBay",
    description:
      "Wartooth Collectibles sells through its eBay store and ships nationwide from Lufkin, Texas. How checkout, seller ratings, and packaging fit together.",
    related: ["protective-slab-sleeving", "near-mint-singles"],
    sections: [
      {
        heading: "Orders happen on eBay",
        paragraphs: [
          "Wartooth Collectibles lists its cards on eBay. The store is the catalog: what is for sale, the price, the photos, and the shipping terms on that listing. This website is the hub. It points you to the store. It does not take payment, and it does not keep a second inventory that might disagree with eBay.",
          "To buy a card, open the eBay store, choose a listing, and check out there. You will see the seller name Wartooth Collectibles and the feedback history on the listing. eBay is where the purchase is completed.",
        ],
      },
      {
        heading: "What the ratings are actually measuring",
        paragraphs: [
          "The shop's eBay record is 100% positive feedback, 1,800+ items sold, and 5.0/5.0 seller ratings in four places buyers notice: accurate description, shipping speed, shipping cost, and communication. Those are eBay's categories. They are the public track record, not a slogan written for this page.",
          "Accurate description is the one to read twice. It is the rating that speaks to whether cards arrive matching the photos and the condition in the listing. Shipping cost being 5.0 does not mean every card ships free. The cost for the card you want is the one printed on that listing.",
        ],
      },
      {
        heading: "Where the package leaves from",
        paragraphs: [
          "Packages leave Lufkin, Texas. The shop ships nationwide across the United States. Handling time and the carrier are the ones shown on the eBay listing you buy. The shop's own standard is fast, secure shipping, and shipping speed is part of that 5.0 seller rating.",
          "eBay also gives buyers a purchase-protection process for items that do not arrive or do not match the listing. That is eBay's program. Read the listing, keep the conversation on eBay, and you stay inside it.",
        ],
      },
      {
        heading: "How the cards are packed",
        paragraphs: [
          "Graded cards go into a protective plastic sleeve before they are packed, so the slab does not pick up scuffs, scratches, or blemishes on the way. Raw cards and slabs are both carefully packaged. The goal is that the card arrives matching the listing, not only that a tracking number exists.",
        ],
      },
      {
        heading: "If you are outside the United States",
        paragraphs: [
          "The verified shipping area is the United States. International availability, if any, is whatever the individual eBay listing shows. Do not assume a card ships overseas because the shop ships nationwide inside the country.",
        ],
      },
    ],
  },
];

export function guidePath(slug: string): string {
  return `/guides/${slug}/`;
}

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
