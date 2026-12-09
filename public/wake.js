let waking = true;
const note = document.querySelector("[data-note]");
const started = Date.now();

function go() {
  if (!waking) return;
  waking = false;
  if (location.pathname === "/wake.html") {
    location.replace("/");
    return;
  }
  location.reload();
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.addEventListener("message", (event) => {
    if (event.data && event.data.type === "ready") go();
  });
}

async function ping() {
  if (!waking) return;
  if (note && Date.now() - started > 90_000) {
    note.textContent = "This is taking longer than usual. Leave this tab open, or refresh in a moment.";
  }
  try {
    const response = await fetch("/health", { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (response.ok) {
      const body = await response.json();
      if (body && body.ok === true) {
        go();
        return;
      }
    }
  } catch {
    /* the server is still starting */
  }
  window.setTimeout(() => void ping(), 2000);
}

void ping();
