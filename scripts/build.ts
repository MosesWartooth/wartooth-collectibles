import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { guides, guidePath } from "../src/data/guides.ts";
import {
  renderGuide,
  renderGuidesIndex,
  renderHome,
  renderNotFound,
  renderRobots,
  renderSitemap,
} from "../src/lib/render.ts";
import { checkSite } from "./check.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const docsDir = join(root, "docs");
const staticDir = join(root, "static");

async function write(relativePath: string, contents: string): Promise<void> {
  const file = join(docsDir, relativePath);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, contents);
}

await rm(docsDir, { recursive: true, force: true });
await mkdir(docsDir, { recursive: true });
await cp(staticDir, docsDir, { recursive: true });
await write(".nojekyll", "");
await write("index.html", renderHome());
await write("guides/index.html", renderGuidesIndex());
for (const guide of guides) {
  await write(guidePath(guide.slug).slice(1) + "index.html", renderGuide(guide));
}
await write("404.html", renderNotFound());
await write("robots.txt", renderRobots());
await write("sitemap.xml", renderSitemap());
await mkdir(join(docsDir, "styles"), { recursive: true });
await cp(join(root, "src/styles/site.css"), join(docsDir, "styles/site.css"));
await checkSite(docsDir);
console.log("Built Wartooth Collectibles site into docs/.");
