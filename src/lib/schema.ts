import { faqItems } from "../data/faq.ts";
import { platforms } from "../data/platforms.ts";
import type { Guide } from "../data/guides.ts";
import { guidePath } from "../data/guides.ts";
import {
  absoluteUrl,
  defaultDescription,
  ogImage,
  publishedIso,
  siteId,
  siteName,
} from "./site.ts";

export function jsonLd(graph: unknown[]): string {
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replaceAll("<", "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}

export function storeNode(): unknown {
  return {
    "@type": ["Store", "Organization"],
    "@id": siteId("store"),
    name: siteName,
    description: defaultDescription,
    url: absoluteUrl("/"),
    image: absoluteUrl(ogImage.path),
    foundingDate: "2016",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lufkin",
      addressRegion: "TX",
      addressCountry: "US",
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    sameAs: platforms.map((platform) => platform.href),
  };
}

export function websiteNode(): unknown {
  return {
    "@type": "WebSite",
    "@id": siteId("website"),
    name: siteName,
    url: absoluteUrl("/"),
    description: defaultDescription,
    inLanguage: "en-US",
    publisher: { "@id": siteId("store") },
  };
}

export function faqNode(): unknown {
  return {
    "@type": "FAQPage",
    "@id": siteId("faq"),
    url: `${absoluteUrl("/")}#faq`,
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbNode(
  items: { name: string; path: string }[],
): unknown {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleNode(guide: Guide): unknown {
  const path = guidePath(guide.slug);
  return {
    "@type": "Article",
    "@id": `${absoluteUrl(path)}#article`,
    headline: guide.title,
    description: guide.description,
    datePublished: publishedIso,
    dateModified: publishedIso,
    inLanguage: "en-US",
    image: absoluteUrl(ogImage.path),
    mainEntityOfPage: absoluteUrl(path),
    author: { "@id": siteId("store") },
    publisher: { "@id": siteId("store") },
    isPartOf: { "@id": siteId("website") },
  };
}
