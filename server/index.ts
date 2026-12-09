import { createReadStream } from "node:fs";
import { existsSync, statSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { createGzip } from "node:zlib";
import { handleApi } from "./api.ts";
import { securityHeaders, wantsGzip } from "./http.ts";

const port = Number(process.env.PORT || 10000);
const dist = resolve(import.meta.dirname, "../dist");

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json",
};

function fileInDist(urlPath: string): string | null {
  let pathname = "/";
  try {
    pathname = decodeURIComponent(urlPath.split("?")[0] ?? "/").replace(/\\/g, "/");
  } catch {
    return null;
  }
  const relative = normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, "").replace(/^[/\\]+/, "");
  const file = resolve(dist, relative);
  if (file !== dist && !file.startsWith(dist + sep)) return null;
  return file;
}

function compressible(file: string): boolean {
  const ext = extname(file);
  return ext === ".html" || ext === ".js" || ext === ".css" || ext === ".svg" || ext === ".json" || ext === ".txt" || ext === ".map";
}

function serveFile(req: IncomingMessage, res: ServerResponse, method: string, file: string) {
  const html = extname(file) === ".html";
  const asset = file.includes(`${sep}assets${sep}`);
  securityHeaders(res, html);
  res.statusCode = 200;
  const fresh = html || file.endsWith(`${sep}sw.js`) || file.endsWith(`${sep}wake.js`);
  res.setHeader("content-type", MIME[extname(file)] ?? "application/octet-stream");
  res.setHeader("cache-control", asset ? "public, max-age=31536000, immutable" : fresh ? "no-cache" : "public, max-age=3600");
  if (html) res.setHeader("x-methodmind", "1");
  if (method === "HEAD") {
    res.end();
    return;
  }
  const stream = createReadStream(file);
  if (wantsGzip(req) && compressible(file)) {
    res.setHeader("content-encoding", "gzip");
    res.setHeader("vary", "accept-encoding");
    stream.pipe(createGzip({ level: 6 })).pipe(res);
    return;
  }
  stream.pipe(res);
}

function serve(req: IncomingMessage, res: ServerResponse) {
  const url = req.url ?? "/";
  const path = url.split("?")[0] ?? "/";
  void (async () => {
    try {
      if (await handleApi(req, res)) return;
    } catch (error) {
      if (res.headersSent) return;
      securityHeaders(res);
      const message = error instanceof Error ? error.message : "";
      if (message === "Request is too large.") {
        res.statusCode = 413;
        res.end("Request is too large.");
        return;
      }
      if (error instanceof SyntaxError) {
        res.statusCode = 400;
        res.end("Send JSON.");
        return;
      }
      console.error(message || "Request failed.");
      res.statusCode = 500;
      res.end("Request failed.");
      return;
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.statusCode = 405;
      res.end();
      return;
    }

    const candidate = fileInDist(url);
    if (candidate && existsSync(candidate) && statSync(candidate).isFile()) {
      serveFile(req, res, req.method, candidate);
      return;
    }
    if (extname(path)) {
      securityHeaders(res);
      res.statusCode = 404;
      res.end("Not found");
      return;
    }
    const index = join(dist, "index.html");
    if (!existsSync(index)) {
      res.statusCode = 500;
      res.end("Build the site with npm run build before starting the server.");
      return;
    }
    serveFile(req, res, req.method ?? "GET", index);
  })();
}

const server = createServer(serve);
server.requestTimeout = 25_000;
server.headersTimeout = 10_000;
server.keepAliveTimeout = 5_000;
server.listen(port, "0.0.0.0", () => {
  console.log(`MethodMind listening on ${port}`);
});
