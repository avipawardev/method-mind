import { createReadStream } from "node:fs";
import { existsSync, statSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { handleApi } from "./api.ts";
import { staticHeaders } from "./http.ts";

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
  const pathname = decodeURIComponent((urlPath.split("?")[0] ?? "/")).replace(/\\/g, "/");
  const relative = normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, "").replace(/^[/\\]+/, "");
  const file = resolve(dist, relative);
  if (file !== dist && !file.startsWith(dist + sep)) return null;
  return file;
}

function serveFile(res: ServerResponse, method: string, file: string) {
  const html = extname(file) === ".html";
  staticHeaders(res, html);
  res.statusCode = 200;
  res.setHeader("content-type", MIME[extname(file)] ?? "application/octet-stream");
  if (method === "HEAD") {
    res.end();
    return;
  }
  createReadStream(file).pipe(res);
}

function serve(req: IncomingMessage, res: ServerResponse) {
  const url = req.url ?? "/";
  const path = url.split("?")[0] ?? "/";
  void (async () => {
    try {
      if (await handleApi(req, res)) return;
    } catch (error) {
      console.error(error instanceof Error ? error.message : "Request failed.");
      if (!res.headersSent) {
        res.statusCode = 500;
        res.end("Request failed.");
      }
      return;
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.statusCode = 405;
      res.end();
      return;
    }

    const candidate = fileInDist(url);
    if (candidate && existsSync(candidate) && statSync(candidate).isFile()) {
      serveFile(res, req.method, candidate);
      return;
    }
    if (extname(path)) {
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
    serveFile(res, req.method ?? "GET", index);
  })();
}

createServer(serve).listen(port, "0.0.0.0", () => {
  console.log(`MethodMind listening on ${port}`);
});
