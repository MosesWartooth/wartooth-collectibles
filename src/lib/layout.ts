import { heroPlatform, platforms } from "../data/platforms.ts";
import {
  absoluteUrl,
  assetPath,
  disclaimer,
  navItems,
  ogImage,
  siteName,
} from "./site.ts";

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function externalAnchor(
  href: string,
  label: string,
  className?: string,
): string {
  if (!href.startsWith("https://")) {
    throw new Error(`Refusing non-https link: ${href}`);
  }
  const classAttr = className ? ` class="${className}"` : "";
  return `<a${classAttr} href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}<span class="sr-only"> (opens in a new tab)</span></a>`;
}

function navLinks(currentPath: string): string {
  return navItems
    .map((item) => {
      const current =
        item.currentPrefix && currentPath.startsWith(item.currentPrefix);
      const aria = current ? ` aria-current="page"` : "";
      return `<a href="${escapeHtml(assetPath(item.href))}"${aria}>${escapeHtml(item.label)}</a>`;
    })
    .join("");
}

export function header(currentPath: string): string {
  const primary = heroPlatform("primary");
  return `<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="top-rule" aria-hidden="true"></div>
  <div class="wrap header-inner">
    <a class="brand" href="${escapeHtml(assetPath("/"))}">
      <span class="mark" aria-hidden="true">W</span>
      <span class="brand-text">
        <span class="brand-name">Wartooth</span>
        <span class="brand-sub">Collectibles</span>
      </span>
    </a>
    <nav class="desktop-nav" aria-label="Primary">${navLinks(currentPath)}</nav>
    <div class="header-actions">
      ${externalAnchor(primary.href, "Shop eBay", "btn btn-primary btn-small")}
      <details class="mobile-nav">
        <summary>
          <span class="sr-only">Menu</span>
          <span class="bars" aria-hidden="true"></span>
        </summary>
        <nav aria-label="Primary">${navLinks(currentPath)}</nav>
      </details>
    </div>
  </div>
</header>`;
}

export function footer(): string {
  const explore = navItems
    .map(
      (item) =>
        `<li><a href="${escapeHtml(assetPath(item.href))}">${escapeHtml(item.label)}</a></li>`,
    )
    .join("");
  const platformLinks = platforms
    .map(
      (platform) =>
        `<li>${externalAnchor(platform.href, platform.name)}</li>`,
    )
    .join("");
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <p class="footer-name">Wartooth Collectibles</p>
      <p>Authentic Pokémon TCG singles and PSA-graded slabs from Lufkin, Texas.</p>
    </div>
    <nav aria-label="Footer">
      <p class="footer-label">Explore</p>
      <ul>${explore}</ul>
    </nav>
    <nav aria-label="Platforms">
      <p class="footer-label">Platforms</p>
      <ul>${platformLinks}</ul>
    </nav>
  </div>
  <div class="wrap footer-base">
    <p class="footer-location">Based in Lufkin, Texas. Ships nationwide across the United States.</p>
    <p class="disclaimer">${escapeHtml(disclaimer)}</p>
    <p class="copyright">© 2026 ${escapeHtml(siteName)}. All rights reserved.</p>
  </div>
</footer>`;
}

export type DocumentOptions = {
  title: string;
  description: string;
  path: string;
  body: string;
  jsonLd: string;
  ogType?: "website" | "article";
  noindex?: boolean;
  preloadBanner?: boolean;
};

export function documentPage(options: DocumentOptions): string {
  const canonical = absoluteUrl(options.path);
  const image = absoluteUrl(ogImage.path);
  const robots = options.noindex
    ? "noindex, follow"
    : "index, follow, max-image-preview:large, max-snippet:-1";
  const preload = options.preloadBanner
    ? `<link rel="preload" as="image" href="${escapeHtml(assetPath("/images/ebay-store-banner.webp"))}" type="image/webp" fetchpriority="high">`
    : "";
  const articleTime =
    options.ogType === "article"
      ? `<meta property="article:published_time" content="2026-12-20">`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(options.title)}</title>
  <meta name="description" content="${escapeHtml(options.description)}">
  <meta name="robots" content="${robots}">
  <meta name="theme-color" content="#070910">
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <link rel="icon" href="${escapeHtml(assetPath("/favicon.svg"))}" type="image/svg+xml">
  <meta property="og:site_name" content="${escapeHtml(siteName)}">
  <meta property="og:type" content="${options.ogType ?? "website"}">
  <meta property="og:locale" content="en_US">
  <meta property="og:title" content="${escapeHtml(options.title)}">
  <meta property="og:description" content="${escapeHtml(options.description)}">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta property="og:image" content="${escapeHtml(image)}">
  <meta property="og:image:alt" content="${escapeHtml(ogImage.alt)}">
  <meta property="og:image:width" content="${ogImage.width}">
  <meta property="og:image:height" content="${ogImage.height}">
  <meta property="og:image:type" content="image/png">
  ${articleTime}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(options.title)}">
  <meta name="twitter:description" content="${escapeHtml(options.description)}">
  <meta name="twitter:image" content="${escapeHtml(image)}">
  <meta name="twitter:image:alt" content="${escapeHtml(ogImage.alt)}">
  <link rel="preload" href="${escapeHtml(assetPath("/fonts/barlow-condensed-latin-700-normal.woff2"))}" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${escapeHtml(assetPath("/fonts/outfit-latin-400-normal.woff2"))}" as="font" type="font/woff2" crossorigin>
  ${preload}
  <link rel="stylesheet" href="${escapeHtml(assetPath("/styles/site.css"))}">
  ${options.jsonLd}
</head>
<body>
  ${header(options.path)}
  <main id="main">
    ${options.body}
  </main>
  ${footer()}
  <script>
    const menu = document.querySelector(".mobile-nav");
    if (menu instanceof HTMLDetailsElement) {
      menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menu.open = false;
        });
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") menu.open = false;
      });
      document.addEventListener("click", (event) => {
        if (!menu.open) return;
        if (!(event.target instanceof Node) || !menu.contains(event.target)) menu.open = false;
      });
    }
  </script>
</body>
</html>
`;
}

export function picture(
  webp: string,
  png: string,
  alt: string,
  width: number,
  height: number,
  eager: boolean,
): string {
  const loading = eager
    ? `loading="eager" fetchpriority="high"`
    : `loading="lazy"`;
  return `<picture>
  <source srcset="${escapeHtml(assetPath(webp))}" type="image/webp">
  <img src="${escapeHtml(assetPath(png))}" alt="${escapeHtml(alt)}" width="${width}" height="${height}" ${loading} decoding="async">
</picture>`;
}
