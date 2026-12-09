const CACHE = "mm-wake-1";
const SHELL = ["/wake.html", "/wake.css", "/wake.js"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()),
  );
});

function isApp(response) {
  return response.ok && response.headers.get("x-methodmind") === "1";
}

function isHostSplash(response) {
  if (response.status === 502 || response.status === 503) return true;
  const type = response.headers.get("content-type") || "";
  return type.includes("text/html") && response.headers.get("x-methodmind") !== "1";
}

async function notify() {
  const pages = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  for (const page of pages) page.postMessage({ type: "ready" });
}

async function navigation(request) {
  const cache = await caches.open(CACHE);
  const shell = await cache.match("/wake.html");
  let timer = 0;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve(null), 1500);
  });
  const network = fetch(request)
    .then((response) => {
      clearTimeout(timer);
      return response;
    })
    .catch(() => null);
  const first = await Promise.race([network, timeout]);
  if (first && isApp(first)) return first;
  if (first && !isHostSplash(first)) return first;
  void network.then((response) => {
    if (response && isApp(response)) void notify();
  });
  if (shell) return shell;
  const late = await network;
  return late || fetch(request);
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.mode !== "navigate" || request.method !== "GET") return;
  event.respondWith(navigation(request));
});
