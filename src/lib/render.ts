import { categories } from "../data/categories.ts";
import { faqItems } from "../data/faq.ts";
import { getGuide, guidePath, guides, type Guide } from "../data/guides.ts";
import { heroPlatform, platforms } from "../data/platforms.ts";
import { sellerRatings, trustPoints } from "../data/trust.ts";
import { documentPage, escapeHtml, externalAnchor, picture } from "./layout.ts";
import {
  articleNode,
  breadcrumbNode,
  faqNode,
  jsonLd,
  storeNode,
  websiteNode,
} from "./schema.ts";
import {
  absoluteUrl,
  assetPath,
  defaultDescription,
  defaultTitle,
  ebaySince,
  foundingYear,
  mascotImage,
  ogImage,
  publishedLabel,
  siteId,
  siteName,
} from "./site.ts";

function readingMinutes(guide: Guide): number {
  const text = [
    guide.description,
    ...guide.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
  ].join(" ");
  const words = text.trim().split(/\s+/).length;
  return Math.max(3, Math.round(words / 230));
}

function sectionHead(eyebrow: string, title: string, lede: string, id: string): string {
  return `<div class="section-head">
    <p class="eyebrow">${escapeHtml(eyebrow)}</p>
    <h2 id="${escapeHtml(id)}">${escapeHtml(title)}</h2>
    <p class="section-lede">${escapeHtml(lede)}</p>
  </div>`;
}

export function renderHome(): string {
  const primary = heroPlatform("primary");
  const secondary = heroPlatform("secondary");
  const platformCards = platforms
    .map(
      (platform) => `<li>
      <article class="platform-card platform-${escapeHtml(platform.id)}">
        <p class="kicker">${escapeHtml(platform.kicker)}</p>
        <h3>${escapeHtml(platform.name)}</h3>
        <p>${escapeHtml(platform.blurb)}</p>
        ${externalAnchor(platform.href, platform.cta, "text-link")}
      </article>
    </li>`,
    )
    .join("");

  const categoryCards = categories
    .map(
      (category) => `<li>
      <a class="category-card" href="${escapeHtml(category.href)}" target="_blank" rel="noopener noreferrer">
        <span class="index">${escapeHtml(category.index)}</span>
        <span class="kicker">${escapeHtml(category.kicker)}</span>
        <h3>${escapeHtml(category.title)}</h3>
        <p>${escapeHtml(category.summary)}</p>
        <span class="card-cta">${escapeHtml(category.cta)}<span class="sr-only"> (opens in a new tab)</span></span>
      </a>
    </li>`,
    )
    .join("");

  const ratings = sellerRatings
    .map(
      (label) =>
        `<li><span>${escapeHtml(label)}</span><strong>5.0</strong></li>`,
    )
    .join("");

  const promises = trustPoints
    .map(
      (point) => `<li>
      <h3>${escapeHtml(point.title)}</h3>
      <p>${escapeHtml(point.text)}</p>
    </li>`,
    )
    .join("");

  const guideRows = guides
    .map(
      (guide, index) => `<li>
      <a href="${assetPath(guidePath(guide.slug))}">
        <span class="index">${String(index + 1).padStart(2, "0")}</span>
        <span class="guide-copy">
          <h3>${escapeHtml(guide.title)}</h3>
          <p>${escapeHtml(guide.description)}</p>
        </span>
        <span class="card-cta">Read</span>
      </a>
    </li>`,
    )
    .join("");

  const faqs = faqItems
    .map(
      (item) => `<details id="faq-${escapeHtml(item.id)}" open>
      <summary>${escapeHtml(item.question)}</summary>
      <div class="faq-answer"><p>${escapeHtml(item.answer)}</p></div>
    </details>`,
    )
    .join("");

  const body = `<section class="hero" aria-labelledby="hero-title">
  <div class="wrap">
    <div class="hero-layout">
      <div class="hero-copy">
        <p class="eyebrow"><span class="pulse" aria-hidden="true"></span> Lufkin, Texas · Founded ${foundingYear}</p>
        <h1 id="hero-title">Authentic Pokémon TCG cards and PSA-graded slabs from Lufkin, Texas</h1>
        <p class="lede">Wartooth Collectibles is an independent shop selling verified Pokémon singles and PSA-graded slabs. Every graded card is sleeved, every order is packed with care, and the listings live on eBay.</p>
        <div class="cta-row">
          ${externalAnchor(primary.href, primary.cta, "btn btn-primary")}
          ${externalAnchor(secondary.href, secondary.cta, "btn btn-secondary")}
        </div>
      </div>
      <aside class="record" aria-label="eBay seller record">
        <p class="record-kicker">eBay seller record</p>
        <dl>
          <div><dt>Positive feedback</dt><dd>100%</dd></div>
          <div><dt>Items sold</dt><dd>1,800+</dd></div>
          <div><dt>Seller rating</dt><dd>5.0</dd></div>
          <div><dt>On eBay since</dt><dd>${ebaySince.split(" ")[1]}</dd></div>
        </dl>
        <p class="record-note">5.0/5.0 for accurate description, shipping speed, shipping cost, and communication. Founded in ${foundingYear}.</p>
      </aside>
    </div>
    <figure class="banner banner-primary">
      ${picture("/images/ebay-store-banner.webp", ogImage.path, ogImage.alt, ogImage.width, ogImage.height, true)}
      <figcaption>The Wartooth Collectibles shop banner: graded slabs, the mascot, and the promises on every order.</figcaption>
    </figure>
  </div>
</section>
<section class="band" id="shop" aria-labelledby="shop-title">
  <div class="wrap">
    ${sectionHead(
      "01  ·  Official platforms",
      "Connect & Shop Everywhere",
      "Two places to find the shop. The eBay store is the catalog. Instagram is where new photos and updates go.",
      "shop-title",
    )}
    <ul class="platform-grid">${platformCards}</ul>
  </div>
</section>
<section class="band" id="categories" aria-labelledby="categories-title">
  <div class="wrap">
    ${sectionHead(
      "02  ·  Shop by category",
      "What We Carry",
      "Authentic Pokémon TCG cards only. These paths open the eBay store, where the live listings, photos, and prices are.",
      "categories-title",
    )}
    <ul class="category-grid">${categoryCards}</ul>
    <p class="fine-print">This site does not republish prices or stock. If a card is for sale, it is on the eBay listing.</p>
  </div>
</section>
<section class="band" id="trust" aria-labelledby="trust-title">
  <div class="wrap">
    ${sectionHead(
      "03  ·  The record",
      "Why Collectors Trust Wartooth",
      "A public eBay history from Lufkin, Texas, plus the packing standard on every graded card.",
      "trust-title",
    )}
    <div class="trust-layout">
      <div class="rating-panel">
        <p class="kicker">Seller ratings</p>
        <p class="rating-score">5.0<span>/5.0</span></p>
        <ul class="rating-list">${ratings}</ul>
        <p class="record-note">100% positive feedback · 1,800+ items sold · On eBay since ${ebaySince}</p>
      </div>
      <ul class="promise-grid">${promises}</ul>
    </div>
  </div>
</section>
<section class="band" id="guides-home" aria-labelledby="guides-title">
  <div class="wrap">
    ${sectionHead(
      "04  ·  Collector guides",
      "Collector Guides",
      "Practical notes on graded cards, Near Mint singles, eras, sleeves, and how an eBay order actually ships.",
      "guides-title",
    )}
    <ol class="guide-list">${guideRows}</ol>
    <p class="section-more"><a class="text-link" href="${assetPath("/guides/")}">All collector guides</a></p>
  </div>
</section>
<section class="band" id="about" aria-labelledby="about-title">
  <div class="wrap">
    ${sectionHead(
      "05  ·  Lufkin, Texas",
      "The Shop Behind the Cards",
      `Founded in ${foundingYear} and selling on eBay since ${ebaySince}. Wartooth Collectibles is an independent reseller shipping nationwide across the United States.`,
      "about-title",
    )}
    <figure class="banner banner-mascot">
      ${picture("/images/mascot-banner.webp", mascotImage.path, mascotImage.alt, mascotImage.width, mascotImage.height, false)}
      <figcaption>Shop artwork: the Wartooth mascot with Porygon and Lickitung, and the red wordmark.</figcaption>
    </figure>
  </div>
</section>
<section class="band" id="faq" aria-labelledby="faq-title">
  <div class="wrap faq-wrap">
    ${sectionHead(
      "06  ·  FAQ",
      "Questions Collectors Ask",
      "Location, authenticity, condition, sleeves, and how ordering on eBay works.",
      "faq-title",
    )}
    <div class="faq-list">${faqs}</div>
  </div>
</section>
<section class="close-band" aria-labelledby="close-title">
  <div class="wrap close-inner">
    <div>
      <p class="eyebrow">The catalog is on eBay</p>
      <h2 id="close-title">Shop the cards. Follow the new photos.</h2>
      <p class="section-lede">Listings, prices, and shipping terms stay on the eBay store so they never disagree with this page.</p>
    </div>
    <div class="cta-row">
      ${externalAnchor(primary.href, primary.cta, "btn btn-primary")}
      ${externalAnchor(secondary.href, secondary.cta, "btn btn-secondary")}
    </div>
  </div>
</section>`;

  return documentPage({
    title: defaultTitle,
    description: defaultDescription,
    path: "/",
    body,
    preloadBanner: true,
    jsonLd: jsonLd([websiteNode(), storeNode(), faqNode()]),
  });
}

export function renderGuidesIndex(): string {
  const rows = guides
    .map((guide, index) => {
      return `<li>
        <a href="${assetPath(guidePath(guide.slug))}">
          <span class="index">${String(index + 1).padStart(2, "0")}</span>
          <span class="guide-copy">
            <h2>${escapeHtml(guide.title)}</h2>
            <p>${escapeHtml(guide.description)}</p>
          </span>
          <span class="card-cta">Read</span>
        </a>
      </li>`;
    })
    .join("");

  const body = `<article class="page-intro">
  <div class="wrap narrow-intro">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="${assetPath("/")}">Home</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Collector guides</span>
    </nav>
    <p class="eyebrow">Evergreen notes from the shop</p>
    <h1>Pokémon card collector guides</h1>
    <p class="lede">How Wartooth Collectibles handles PSA slabs, Near Mint singles, vintage and modern sets, sleeves, and shipping from Lufkin. No live prices. Those stay on eBay.</p>
  </div>
</article>
<section class="band" aria-label="Guide list">
  <div class="wrap">
    <ol class="guide-list">${rows}</ol>
  </div>
</section>`;

  return documentPage({
    title: "Pokémon Card Collector Guides | Wartooth Collectibles",
    description:
      "Guides from Wartooth Collectibles on PSA slabs, Near Mint singles, vintage and modern Pokémon sets, slab sleeves, and ordering on eBay.",
    path: "/guides/",
    body,
    jsonLd: jsonLd([
      websiteNode(),
      storeNode(),
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Collector guides", path: "/guides/" },
      ]),
      {
        "@type": "CollectionPage",
        "@id": `${absoluteUrl("/guides/")}#page`,
        name: "Pokémon card collector guides",
        url: absoluteUrl("/guides/"),
        isPartOf: { "@id": siteId("website") },
        about: { "@id": siteId("store") },
      },
    ]),
  });
}

export function renderGuide(guide: Guide): string {
  const path = guidePath(guide.slug);
  const sections = guide.sections
    .map((section) => {
      const paragraphs = section.paragraphs
        .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
        .join("");
      const bullets = section.bullets
        ? `<ul>${section.bullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
        : "";
      return `<section>
        <h2>${escapeHtml(section.heading)}</h2>
        ${paragraphs}
        ${bullets}
      </section>`;
    })
    .join("");

  const related = guide.related
    .map((slug) => {
      const item = getGuide(slug);
      if (!item) throw new Error(`Missing related guide: ${slug}`);
      return `<li><a href="${assetPath(guidePath(item.slug))}">${escapeHtml(item.title)}</a></li>`;
    })
    .join("");

  const primary = heroPlatform("primary");
  const minutes = readingMinutes(guide);

  const body = `<article class="article">
  <header class="article-header">
    <div class="wrap narrow">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="${assetPath("/")}">Home</a>
        <span aria-hidden="true">/</span>
        <a href="${assetPath("/guides/")}">Collector guides</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${escapeHtml(guide.title)}</span>
      </nav>
      <p class="eyebrow">Collector guide · ${minutes} min read</p>
      <h1>${escapeHtml(guide.title)}</h1>
      <p class="lede">${escapeHtml(guide.description)}</p>
      <p class="byline">By ${escapeHtml(siteName)} · Published ${escapeHtml(publishedLabel)}</p>
    </div>
  </header>
  <div class="wrap narrow prose">
    ${sections}
  </div>
  <aside class="wrap narrow article-cta">
    <h2>Shop the eBay store</h2>
    <p>Listings, photos, prices, and the shipping terms for a specific card are on eBay. This guide does not track live inventory.</p>
    ${externalAnchor(primary.href, primary.cta, "btn btn-primary")}
  </aside>
  <nav class="wrap narrow related" aria-label="Related guides">
    <h2>Keep reading</h2>
    <ul>${related}</ul>
  </nav>
</article>`;

  return documentPage({
    title: `${guide.seoTitle} | Wartooth Collectibles`,
    description: guide.description,
    path,
    ogType: "article",
    body,
    jsonLd: jsonLd([
      websiteNode(),
      storeNode(),
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Collector guides", path: "/guides/" },
        { name: guide.title, path },
      ]),
      articleNode(guide),
    ]),
  });
}

export function renderNotFound(): string {
  const primary = heroPlatform("primary");
  const body = `<section class="page-intro">
  <div class="wrap narrow-intro">
    <p class="eyebrow">404</p>
    <h1>That page is not in the binder</h1>
    <p class="lede">The link does not match a page on this site. The shop, the guides, and the eBay store are still here.</p>
    <div class="cta-row">
      <a class="btn btn-secondary" href="${assetPath("/")}">Back to the shop hub</a>
      ${externalAnchor(primary.href, primary.cta, "btn btn-primary")}
    </div>
  </div>
</section>`;
  return documentPage({
    title: "Page not found | Wartooth Collectibles",
    description: "This page is not on the Wartooth Collectibles site.",
    path: "/404.html",
    noindex: true,
    body,
    jsonLd: jsonLd([websiteNode(), storeNode()]),
  });
}

export function renderRobots(): string {
  return `User-agent: *
Allow: /

Sitemap: ${absoluteUrl("/sitemap.xml")}
`;
}

export function renderSitemap(): string {
  const paths = ["/", "/guides/", ...guides.map((guide) => guidePath(guide.slug))];
  const urls = paths
    .map((path) => {
      const loc = absoluteUrl(path);
      const priority = path === "/" ? "1.0" : path === "/guides/" ? "0.8" : "0.7";
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>${path === "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
