const http = require("http");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const PORT = Number(process.env.PORT) || 5500;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8"
};

const COMPRESSIBLE = new Set([".html", ".css", ".js", ".json", ".svg", ".xml", ".txt", ".webmanifest"]);
const memCache = new Map();

function getAsset(filePath) {
  const stat = fs.statSync(filePath);
  const cached = memCache.get(filePath);
  if (cached && cached.mtimeMs === stat.mtimeMs) return cached;
  const raw = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const gz = COMPRESSIBLE.has(ext) ? zlib.gzipSync(raw, { level: 6 }) : null;
  const entry = { mtimeMs: stat.mtimeMs, raw, gz, ext };
  memCache.set(filePath, entry);
  return entry;
}

http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const relPath = urlPath === "/" ? "/index.html" : urlPath;
  const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, "");
  let filePath = path.join(ROOT, safePath);

  try {
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }
    const asset = getAsset(filePath);
    const acceptGzip = /\bgzip\b/i.test(req.headers["accept-encoding"] || "");
    const isImage = asset.ext === ".jpg" || asset.ext === ".jpeg" || asset.ext === ".png" || asset.ext === ".webp" || asset.ext === ".svg";
    const headers = {
      "Content-Type": MIME[asset.ext] || "application/octet-stream",
      "Cache-Control": isImage ? "public, max-age=86400" : "no-cache, must-revalidate",
      "Vary": "Accept-Encoding"
    };
    if (asset.gz && acceptGzip) {
      headers["Content-Encoding"] = "gzip";
      res.writeHead(200, headers);
      res.end(asset.gz);
    } else {
      res.writeHead(200, headers);
      res.end(asset.raw);
    }
  } catch (err) {
    const notFound = path.join(ROOT, "404.html");
    fs.readFile(notFound, (e404, d404) => {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end(e404 ? "Not found" : d404);
    });
  }
}).listen(PORT, "127.0.0.1", () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
