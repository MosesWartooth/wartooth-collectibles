import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { basePath } from "../src/lib/site.ts";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)), "docs");
const port = Number(process.env.PORT) || 4173;
const host = process.env.HOST || "0.0.0.0";
const prefix = basePath.endsWith("/") ? basePath.slice(0, -1) : basePath;

function contentType(file: string): string {
  switch (extname(file).toLowerCase()) {
    case ".html":
      return "text/html; charset=utf-8";
    case ".css":
      return "text/css; charset=utf-8";
    case ".js":
      return "text/javascript; charset=utf-8";
    case ".svg":
      return "image/svg+xml";
    case ".png":
      return "image/png";
    case ".webp":
      return "image/webp";
    case ".woff2":
      return "font/woff2";
    case ".xml":
      return "application/xml; charset=utf-8";
    case ".txt":
      return "text/plain; charset=utf-8";
    case ".json":
      return "application/json; charset=utf-8";
    default:
      return "application/octet-stream";
  }
}

function insideRoot(file: string): boolean {
  return file === root || file.startsWith(root + sep);
}

function safeFile(pathname: string): string | null {
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (decoded.includes("\0")) return null;
  const file = normalize(resolve(root, `.${decoded.startsWith("/") ? decoded : `/${decoded}`}`));
  return insideRoot(file) ? file : null;
}

async function exists(file: string): Promise<boolean> {
  try {
    await stat(file);
    return true;
  } catch {
    return false;
  }
}

function send(res: ServerResponse, status: number, body: string | Buffer, type: string): void {
  res.writeHead(status, {
    "content-type": type,
    "content-length": Buffer.byteLength(body),
    "x-content-type-options": "nosniff",
    "cache-control": type.startsWith("text/html") ? "no-cache" : "public, max-age=3600",
  });
  res.end(body);
}

function redirect(res: ServerResponse, location: string): void {
  res.writeHead(301, { location, "content-type": "text/plain; charset=utf-8" });
  res.end(`Redirecting to ${location}`);
}

/** Map a request path onto the docs folder, honoring the configured base path. */
function stripBase(pathname: string): string | "redirect" | null {
  if (basePath === "/") return pathname;
  if (pathname === "/" || pathname === prefix) return "redirect";
  if (!pathname.startsWith(`${prefix}/`)) return null;
  const rest = pathname.slice(prefix.length);
  return rest.length === 0 ? "/" : rest;
}

async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== "GET" && req.method !== "HEAD") {
    send(res, 405, "Method not allowed", "text/plain; charset=utf-8");
    return;
  }

  const url = new URL(req.url ?? "/", "http://127.0.0.1");
  const stripped = stripBase(url.pathname);
  if (stripped === "redirect") {
    redirect(res, basePath);
    return;
  }
  if (stripped === null) {
    const missing = await readFile(join(root, "404.html")).catch(() => Buffer.from("Not found"));
    send(res, 404, missing, "text/html; charset=utf-8");
    return;
  }

  let pathname = stripped;
  if (pathname === "/index.html" || pathname.endsWith("/index.html")) {
    const target = pathname === "/index.html" ? basePath : `${prefix}${pathname.slice(0, -"index.html".length)}`;
    redirect(res, target);
    return;
  }

  const mapped = safeFile(pathname);
  if (!mapped) {
    send(res, 400, "Bad request", "text/plain; charset=utf-8");
    return;
  }

  let file = mapped;
  let info: Awaited<ReturnType<typeof stat>> | null = null;
  try {
    info = await stat(file);
  } catch {
    info = null;
  }

  if (info?.isDirectory()) {
    if (!pathname.endsWith("/")) {
      redirect(res, `${prefix}${pathname}/`);
      return;
    }
    file = join(file, "index.html");
  } else if (!info && !extname(pathname)) {
    const asDir = safeFile(pathname.endsWith("/") ? pathname : `${pathname}/`);
    if (asDir && (await exists(join(asDir, "index.html")))) {
      redirect(res, `${prefix}${pathname.endsWith("/") ? pathname : `${pathname}/`}`);
      return;
    }
  }

  try {
    const body = await readFile(file);
    if (req.method === "HEAD") {
      res.writeHead(200, {
        "content-type": contentType(file),
        "content-length": body.length,
        "x-content-type-options": "nosniff",
      });
      res.end();
      return;
    }
    send(res, 200, body, contentType(file));
  } catch {
    const missing = await readFile(join(root, "404.html")).catch(() => Buffer.from("Not found"));
    send(res, 404, missing, "text/html; charset=utf-8");
  }
}

createServer((req, res) => {
  handler(req, res).catch((error: unknown) => {
    const message = error instanceof Error ? error.message : "Server error";
    send(res, 500, message, "text/plain; charset=utf-8");
  });
}).listen(port, host, () => {
  console.log(`Wartooth Collectibles site listening on http://127.0.0.1:${port}${basePath}`);
});
