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
  if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) return cached;
  const raw = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const canCompress = COMPRESSIBLE.has(ext) && raw.length > 512;
  const br = canCompress && zlib.brotliCompressSync
    ? zlib.brotliCompressSync(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } })
    : null;
  const gz = canCompress ? zlib.gzipSync(raw, { level: 6 }) : null;
  const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
  const entry = { mtimeMs: stat.mtimeMs, size: stat.size, raw, br, gz, ext, etag };
  memCache.set(filePath, entry);
  return entry;
}

http.createServer((req, res) => {
  const rawUrl = req.url || "/";
  const qIndex = rawUrl.indexOf("?");
  const urlPath = decodeURIComponent(qIndex >= 0 ? rawUrl.slice(0, qIndex) : rawUrl);
  const hasVersion = qIndex >= 0 && /[?&]v=\d+/.test(rawUrl.slice(qIndex));
  const relPath = urlPath === "/" ? "/index.html" : urlPath;
  const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, "");
  let filePath = path.join(ROOT, safePath);

  try {
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }
    const asset = getAsset(filePath);
    const isImage = asset.ext === ".jpg" || asset.ext === ".jpeg" || asset.ext === ".png" || asset.ext === ".webp" || asset.ext === ".svg";
    const cacheControl = isImage
      ? "public, max-age=604800"
      : (hasVersion && (asset.ext === ".css" || asset.ext === ".js"))
        ? "public, max-age=31536000, immutable"
        : "no-cache, must-revalidate";

    const headers = {
      "Content-Type": MIME[asset.ext] || "application/octet-stream",
      "Cache-Control": cacheControl,
      "ETag": asset.etag,
      "Vary": "Accept-Encoding"
    };

    if (req.headers["if-none-match"] === asset.etag) {
      res.writeHead(304, headers);
      res.end();
      return;
    }

    const ae = req.headers["accept-encoding"] || "";
    if (asset.br && /\bbr\b/i.test(ae)) {
      headers["Content-Encoding"] = "br";
      res.writeHead(200, headers);
      res.end(asset.br);
    } else if (asset.gz && /\bgzip\b/i.test(ae)) {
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
