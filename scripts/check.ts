import { readdir, readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { faqItems } from "../src/data/faq.ts";
import { guides, guidePath } from "../src/data/guides.ts";
import { platforms } from "../src/data/platforms.ts";
import { absoluteUrl, assetPath, basePath, disclaimer, ebayStoreUrl, instagramUrl, ogImage, siteUrl } from "../src/lib/site.ts";

function fail(message: string): never {
  throw new Error(message);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function contrast(foreground: string, background: string): number {
  const lin = (channel: number) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const lum = (hex: string) => {
    const value = hex.slice(1);
    const r = Number.parseInt(value.slice(0, 2), 16);
    const g = Number.parseInt(value.slice(2, 4), 16);
    const b = Number.parseInt(value.slice(4, 6), 16);
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  };
  const lighter = Math.max(lum(foreground), lum(background));
  const darker = Math.min(lum(foreground), lum(background));
  return (lighter + 0.05) / (darker + 0.05);
}

function pngSize(buffer: Buffer): { width: number; height: number } {
  if (buffer.toString("ascii", 1, 4) !== "PNG") fail("Not a PNG");
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

export async function checkSite(publicDir: string): Promise<void> {
  const pages = [
    "index.html",
    "guides/index.html",
    ...guides.map((guide) => guidePath(guide.slug).slice(1) + "index.html"),
    "404.html",
  ];

  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const page of pages) {
    const html = await readFile(join(publicDir, page), "utf8");
    if (!html.includes("<!DOCTYPE html>")) fail(`${page} is missing a doctype`);
    if (!html.includes("<header") || !html.includes("<main") || !html.includes("<footer")) {
      fail(`${page} is missing semantic landmarks`);
    }
    const h1s = html.match(/<h1[\s>]/g) ?? [];
    if (h1s.length !== 1) fail(`${page} has ${h1s.length} h1 elements`);
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]*)">/)?.[1];
    if (!title || !description) fail(`${page} is missing title or description`);
    if (titles.has(title)) fail(`Duplicate title: ${title}`);
    if (descriptions.has(description)) fail(`Duplicate description on ${page}`);
    titles.add(title);
    descriptions.add(description);
    if (title.length > 70) fail(`Title too long (${title.length}) on ${page}: ${title}`);
    if (description.length > 170) fail(`Description too long (${description.length}) on ${page}`);
    if (description.length < 50 && page !== "404.html") fail(`Description too short on ${page}`);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)">/)?.[1];
    if (!canonical?.startsWith(siteUrl)) fail(`${page} canonical is not absolute: ${canonical}`);
    if (page !== "404.html") {
      for (const tag of [
        "og:title",
        "og:description",
        "og:url",
        "og:image",
        "og:image:alt",
        "og:image:width",
        "og:image:height",
        "twitter:card",
        "twitter:image",
      ]) {
        if (!html.includes(tag)) fail(`${page} missing ${tag}`);
      }
      if (!html.includes('content="summary_large_image"')) fail(`${page} missing large Twitter card`);
      if (!html.includes(assetPath("/images/ebay-store-banner.png"))) fail(`${page} does not reference the primary banner`);
      const ogUrl = html.match(/<meta property="og:url" content="([^"]+)">/)?.[1];
      const ogImage = html.match(/<meta property="og:image" content="([^"]+)">/)?.[1];
      const twitterImage = html.match(/<meta name="twitter:image" content="([^"]+)">/)?.[1];
      if (ogUrl !== canonical) fail(`${page} og:url does not match the canonical URL`);
      if (ogImage !== absoluteUrl("/images/ebay-store-banner.png")) fail(`${page} og:image is not the production banner URL`);
      if (twitterImage !== ogImage) fail(`${page} twitter image does not match og:image`);
      if (!canonical.startsWith(siteUrl)) fail(`${page} canonical does not use the production site URL`);
      if (html.includes("noindex")) fail(`${page} is noindex`);
    } else if (!html.includes("noindex")) {
      fail("404 should be noindex");
    }
    if (html.includes("grok.me")) fail(`${page} still contains a grok.me URL`);
    const internal = [...html.matchAll(/\s(?:href|src|srcset)="(\/[^"]*)"/g)].map((match) => match[1]);
    for (const href of internal) {
      if (!href.startsWith(basePath)) fail(`${page} has an internal URL outside the base path: ${href}`);
    }
    if (html.includes("localhost") || html.includes("127.0.0.1")) fail(`${page} contains a local URL`);
    for (const blocked of ["tiktok.com", "youtube.com", "facebook.com", "whatnot.com", "tcgplayer.com"]) {
      if (html.toLowerCase().includes(blocked)) fail(`${page} links a platform that was not provided: ${blocked}`);
    }
    if (html.includes("$")) fail(`${page} contains a price`);
  }

  const home = await readFile(join(publicDir, "index.html"), "utf8");
  if (!home.includes("Connect &amp; Shop Everywhere")) fail("Missing platform hub heading");
  if (!home.includes("What We Carry")) fail("Missing category heading");
  if (!home.includes("Why Collectors Trust Wartooth")) fail("Missing trust heading");
  if (!home.includes(escapeHtml(disclaimer))) fail("Missing trademark disclaimer");
  if (!home.includes("from East Texas")) fail("Missing East Texas location");
  if (home.includes("Lufkin")) fail("Home page still names Lufkin");
  if (!home.includes("100% positive feedback")) fail("Missing feedback record");
  if (!home.includes("1,800+")) fail("Missing items sold");
  if (!home.includes("Shop the eBay Store")) fail("Missing primary CTA");
  if (!home.includes("Follow on Instagram")) fail("Missing secondary CTA");
  if (!home.includes(ebayStoreUrl) || !home.includes(instagramUrl)) fail("Missing official URLs");
  if (!home.includes('width="1866" height="843"')) fail("Primary banner dimensions missing");
  if (!home.includes('width="1659" height="948"')) fail("Mascot banner dimensions missing");
  if (home.includes("object-fit")) fail("Banner markup must not crop with object-fit");

  for (const item of faqItems) {
    if (!home.includes(escapeHtml(item.question)) || !home.includes(escapeHtml(item.answer))) {
      fail(`FAQ text missing from the page: ${item.question}`);
    }
  }

  const jsonMatch = home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!jsonMatch) fail("Home page missing JSON-LD");
  const graph = JSON.parse(jsonMatch[1]) as { "@graph": Array<Record<string, unknown>> };
  const store = graph["@graph"].find((node) => {
    const type = node["@type"];
    return type === "Store" || (Array.isArray(type) && type.includes("Store"));
  });
  if (!store) fail("Missing Store schema");
  const sameAs = store.sameAs as string[];
  if (sameAs.length !== platforms.length) fail("sameAs does not match platforms");
  if (!sameAs.includes(ebayStoreUrl) || !sameAs.includes(instagramUrl)) fail("sameAs URLs are wrong");
  const address = store.address as { addressLocality?: string; addressRegion?: string; addressCountry?: string };
  if (address.addressLocality) fail("Address schema still names a town");
  if (address.addressRegion !== "Texas" || address.addressCountry !== "US") fail("Address schema is wrong");
  const faq = graph["@graph"].find((node) => node["@type"] === "FAQPage") as {
    mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
  };
  if (store.url !== absoluteUrl("/")) fail("Store schema url is not the production site URL");
  if (store.image !== absoluteUrl(ogImage.path)) fail("Store schema image is not the production banner URL");
  const website = graph["@graph"].find((node) => node["@type"] === "WebSite");
  if (!website || website.url !== absoluteUrl("/")) fail("WebSite schema url is not the production site URL");
  if (!faq || faq.mainEntity.length !== faqItems.length) fail("FAQ schema count mismatch");
  faqItems.forEach((item, index) => {
    if (faq.mainEntity[index]?.name !== item.question || faq.mainEntity[index]?.acceptedAnswer.text !== item.answer) {
      fail(`FAQ schema does not match visible copy: ${item.question}`);
    }
  });

  const robots = await readFile(join(publicDir, "robots.txt"), "utf8");
  if (!/User-agent:\s*\*/.test(robots) || !/Allow:\s*\//.test(robots)) fail("robots.txt does not allow indexing");
  if (robots.includes("Disallow: /")) fail("robots.txt disallows the site");
  if (!robots.includes(absoluteUrl("/sitemap.xml"))) fail("robots.txt missing sitemap");
  if (robots.includes("grok.me")) fail("robots.txt still contains a grok.me URL");

  const sitemap = await readFile(join(publicDir, "sitemap.xml"), "utf8");
  for (const path of ["/", "/guides/", ...guides.map((guide) => guidePath(guide.slug))]) {
    const loc = absoluteUrl(path);
    if (!sitemap.includes(`<loc>${loc}</loc>`)) fail(`Sitemap missing ${loc}`);
  }
  if (sitemap.includes("grok.me")) fail("sitemap.xml still contains a grok.me URL");

  const nojekyll = await readFile(join(publicDir, ".nojekyll"));
  if (nojekyll.length !== 0) fail("docs/.nojekyll must be empty");

  const css = await readFile(join(publicDir, "styles/site.css"), "utf8");
  if (/object-fit\s*:\s*cover/.test(css)) fail("CSS crops images with object-fit: cover");
  if (css.includes('url("/')) fail("CSS font URLs must stay relative so a base path change does not break them");
  if (css.includes("grok.me")) fail("CSS still contains a grok.me URL");

  async function walk(dir: string): Promise<string[]> {
    const entries = await readdir(dir, { withFileTypes: true });
    const files: string[] = [];
    for (const entry of entries) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) files.push(...(await walk(full)));
      else files.push(full);
    }
    return files;
  }
  for (const file of await walk(publicDir)) {
    if (!/\.(html|css|txt|xml|svg)$/.test(file) && !file.endsWith(".nojekyll")) continue;
    const text = await readFile(file, "utf8");
    if (text.includes("grok.me")) fail(`${file} still contains a grok.me URL`);
    if (text.includes("Lufkin")) fail(`${file} still names Lufkin`);
  }
  await stat(join(publicDir, "images/ebay-store-banner.webp"));
  await stat(join(publicDir, "images/mascot-banner.webp"));

  const ebay = pngSize(await readFile(join(publicDir, "images/ebay-store-banner.png")));
  const mascot = pngSize(await readFile(join(publicDir, "images/mascot-banner.png")));
  if (ebay.width !== 1866 || ebay.height !== 843) fail("Primary banner was resized");
  if (mascot.width !== 1659 || mascot.height !== 948) fail("Mascot banner was resized");

  const pairs: Array<[string, string]> = [
    ["#f5f7fb", "#070910"],
    ["#d5deea", "#070910"],
    ["#d5deea", "#101624"],
    ["#b7c4d8", "#070910"],
    ["#b7c4d8", "#101624"],
    ["#062119", "#3ef6c0"],
    ["#062119", "#8dffe0"],
    ["#f5f7fb", "#101624"],
  ];
  for (const [fg, bg] of pairs) {
    const ratio = contrast(fg, bg);
    if (ratio < 4.5) fail(`Contrast ${ratio.toFixed(2)} for ${fg} on ${bg}`);
  }
}
