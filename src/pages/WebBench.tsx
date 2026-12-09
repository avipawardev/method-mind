import { useEffect, useRef, useState } from "react";
import type { PageCheck } from "../data/javascript";
import { htmlDocument } from "../data/htmlDocument";
import { CodeEditor } from "./CodeEditor";
import { Studio } from "./Studio";
import { addEntry, closeTab, extraFiles, fileName, languageFor, parseStudio, serializeStudio, starterModel, type StudioModel } from "./studioFiles";

type ConsoleLine = { level: string; text: string };

const emptyChecks: PageCheck[] = [];

export type PageResult = { ok: boolean; label: string; detail: string };

export function WebBench({
  html,
  css,
  js,
  onHtml,
  onCss,
  onJs,
  readOnly = false,
  checks = emptyChecks,
  onChecked,
  tree = "",
  onTree,
}: {
  html: string;
  css: string;
  js: string;
  onHtml: (value: string) => void;
  onCss: (value: string) => void;
  onJs: (value: string) => void;
  readOnly?: boolean;
  checks?: PageCheck[];
  onChecked?: (results: PageResult[]) => void;
  tree?: string;
  onTree?: (value: string) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const pendingCheck = useRef(false);
  const [model, setModel] = useState<StudioModel>(() => parseStudio(tree) ?? starterModel());
  const [active, setActive] = useState(() => (parseStudio(tree) ?? starterModel()).open[0] ?? "html");
  const [doc, setDoc] = useState(() => pageDocument(html, css, js, checks, extraFiles((parseStudio(tree) ?? starterModel()).nodes, (parseStudio(tree) ?? starterModel()).texts)));
  const [ran, setRan] = useState(() => ({ html, css, js, texts: (parseStudio(tree) ?? starterModel()).texts }));
  const [full, setFull] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [panelTab, setPanelTab] = useState<"console" | "checks">("console");
  const [error, setError] = useState("");
  const [results, setResults] = useState<PageResult[]>([]);
  const [lines, setLines] = useState<ConsoleLine[]>([]);
  const consoleBox = useRef<HTMLDivElement>(null);
  const liveTimer = useRef(0);
  const skipLive = useRef(true);

  useEffect(() => {
    const box = consoleBox.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [lines]);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.source !== frame.current?.contentWindow) return;
      const data = event.data as { type?: string; results?: PageResult[]; error?: string; level?: string; text?: string };
      if (data?.type === "mm-log") {
        setLines((current) => [...current, { level: data.level || "log", text: data.text || "" }].slice(-200));
        return;
      }
      if (data?.type !== "mm-result" || !data.results) return;
      setResults(data.results);
      setError(data.error ?? "");
      onChecked?.(data.results);
    }
    function onFull() {
      setFull(document.fullscreenElement === root.current);
    }
    window.addEventListener("message", onMessage);
    document.addEventListener("fullscreenchange", onFull);
    return () => {
      window.removeEventListener("message", onMessage);
      document.removeEventListener("fullscreenchange", onFull);
    };
  }, [onChecked]);

  function askFrame() {
    frame.current?.contentWindow?.postMessage({ type: "mm-check", checks }, "*");
  }

  function paint(thenCheck: boolean) {
    const syntax = syntaxError(js);
    setError(syntax);
    if (thenCheck && syntax) {
      setResults([]);
      setShowPreview(true);
      setPanelTab("checks");
      return;
    }
    if (thenCheck) setShowPreview(true);
    else if (!showPreview) return;
    pendingCheck.current = thenCheck;
    if (thenCheck) setPanelTab("checks");
    setLines([]);
    setRan({ html, css, js, texts: model.texts });
    const next = pageDocument(html, css, js, checks, extraFiles(model.nodes, model.texts));
    setDoc(thenCheck ? `${next}\n<!-- mm-run:${Date.now()} -->` : next);
  }

  function publish(thenCheck: boolean) {
    window.clearTimeout(liveTimer.current);
    paint(thenCheck);
  }

  useEffect(() => {
    if (skipLive.current) {
      skipLive.current = false;
      return;
    }
    if (!showPreview) return;
    window.clearTimeout(liveTimer.current);
    liveTimer.current = window.setTimeout(() => paint(false), 280);
    return () => window.clearTimeout(liveTimer.current);
  }, [html, css, js, model.nodes, model.texts, showPreview]);

  async function toggleFull() {
    const node = root.current;
    if (!node) return;
    if (document.fullscreenElement === node) {
      await document.exitFullscreen();
      return;
    }
    try {
      await node.requestFullscreen();
    } catch {
      setFull((current) => !current);
    }
  }

  const name = fileName(model.nodes, active);
  const code = active === "html" ? html : active === "css" ? css : active === "js" ? js : model.texts[active] ?? "";
  const passed = checks.length > 0 && results.length === checks.length && results.every((result) => result.ok);
  const edited = html !== ran.html || css !== ran.css || js !== ran.js || JSON.stringify(model.texts) !== JSON.stringify(ran.texts);

  function persist(next: StudioModel) {
    if (serializeStudio(next).length > 50_000) return false;
    setModel(next);
    onTree?.(serializeStudio(next));
    return true;
  }

  function write(value: string) {
    if (active === "html") onHtml(value);
    else if (active === "css") onCss(value);
    else if (active === "js") onJs(value);
    else persist({ ...model, texts: { ...model.texts, [active]: value } });
  }

  function openFile(id: string) {
    setActive(id);
    if (model.open.includes(id)) return;
    persist({ ...model, open: [...model.open, id] });
  }

  function hideTab(id: string) {
    const next = closeTab(model, id);
    if (!next) return;
    persist(next.model);
    setActive(next.active);
  }

  function create(kind: "file" | "folder", parentId: string | null, label: string) {
    const next = addEntry(model, parentId, kind, label);
    if (typeof next === "string") return next;
    if (!persist(next)) return "These files are too large to save.";
    const created = next.open.find((id) => !model.open.includes(id));
    if (created) setActive(created);
  }

  return (
    <Studio
      className={full && document.fullscreenElement !== root.current ? "web-bench fallback-full" : "web-bench"}
      rootRef={root}
      folder="Page"
      entries={model.nodes}
      openIds={model.open}
      active={active}
      onOpen={openFile}
      onClose={hideTab}
      onCreateFile={(parentId, label) => create("file", parentId, label)}
      onCreateFolder={(parentId, label) => create("folder", parentId, label)}
      readOnly={readOnly}
      showPreview={showPreview}
      onTogglePreview={() => setShowPreview((current) => !current)}
      editor={<CodeEditor code={code} language={languageFor(name)} readOnly={readOnly} onChange={write} onRun={() => publish(false)} />}
      preview={
        <>
          <header className="preview-chrome">
            <span className="preview-url">{edited ? "Live preview" : "index.html"}</span>
            <button type="button" onClick={() => publish(false)} disabled={readOnly}>
              Run
            </button>
          </header>
          <iframe
            ref={frame}
            className="web-preview"
            title="Page preview"
            sandbox="allow-scripts"
            srcDoc={doc}
            onLoad={() => {
              if (!pendingCheck.current) return;
              pendingCheck.current = false;
              askFrame();
            }}
          />
          <section className="studio-panel">
            <header className="studio-panel-tabs">
              <button type="button" className={panelTab === "console" ? "on" : ""} onClick={() => setPanelTab("console")}>
                Console
              </button>
              <button type="button" className={panelTab === "checks" ? "on" : ""} onClick={() => setPanelTab("checks")}>
                Checks
              </button>
              {panelTab === "console" ? (
                <button type="button" className="text-btn studio-clear" onClick={() => setLines([])}>
                  Clear
                </button>
              ) : null}
            </header>
            {panelTab === "console" ? (
              <div className="web-console" ref={consoleBox} aria-label="Console">
                {lines.length === 0 ? <p className="empty">console.log prints here.</p> : null}
                {lines.map((line, index) => (
                  <div key={index} className={`line ${line.level}`}>
                    {line.text}
                  </div>
                ))}
              </div>
            ) : (
              <div className="studio-checks">
                {error ? <div className="hard desk-pass">{error}</div> : null}
                {results.length > 0 ? (
                  <div className={passed ? "green desk-pass" : "hard desk-pass"}>
                    Checks passed: {results.filter((result) => result.ok).length}/{results.length}
                  </div>
                ) : (
                  <p className="empty">Check the page after a run.</p>
                )}
                {results.map((result) => (
                  <div key={result.label} className={result.ok ? "green" : "hard"}>
                    {result.ok ? "Pass" : "Fail"} · {result.label}
                    {result.detail ? ` · ${result.detail}` : ""}
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      }
      status={
        <>
          <span>{name}</span>
          <span>{edited ? "Updating" : "Live"}</span>
          <span className="studio-note">{readOnly ? "Read only" : "The page follows as you type. Paste is off."}</span>
          <span className="studio-actions">
            <button type="button" onClick={() => void toggleFull()}>
              {full ? "Exit" : "Full screen"}
            </button>
            <button type="button" onClick={() => publish(false)} disabled={readOnly}>
              Run
            </button>
            {checks.length > 0 ? (
              <button type="button" onClick={() => publish(true)} disabled={readOnly}>
                Check
              </button>
            ) : null}
          </span>
        </>
      }
    />
  );
}

function syntaxError(code: string): string {
  try {
    new Function(code);
    return "";
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
}

function shield(code: string): string {
  return code.replace(/<\/script/gi, "<\\/script");
}

const consoleBridge = `<script>
(function () {
  const format = (value) => {
    if (typeof value === "string") return value;
    if (value instanceof Error) return value.message;
    try { return JSON.stringify(value); }
    catch { return String(value); }
  };
  const send = (level, text) => parent.postMessage({ type: "mm-log", level, text }, "*");
  ["log", "info", "warn", "error", "debug"].forEach((level) => {
    const original = console[level] ? console[level].bind(console) : function () {};
    console[level] = function () {
      send(level, Array.from(arguments).map(format).join(" "));
      original.apply(console, arguments);
    };
  });
  window.addEventListener("error", (event) => send("error", event.message || "Error"));
  window.addEventListener("unhandledrejection", (event) => send("error", "Unhandled: " + format(event.reason)));
})();
</script>`;

function assetPath(tag: string, attr: "href" | "src"): string {
  const value = new RegExp(attr + "\\s*=\\s*[\"']([^\"']+)[\"']", "i").exec(tag)?.[1] ?? "";
  return value.split("?")[0]?.replace(/^\.\//, "") ?? "";
}

function localAsset(tag: string, attr: "href" | "src", extension: string): boolean {
  const value = assetPath(tag, attr);
  if (!value || /^https?:/i.test(value) || value.startsWith("//")) return false;
  return value.endsWith(extension);
}

export function pageDocument(html: string, css: string, js: string, checks: PageCheck[], extra: Record<string, string> = {}): string {
  const student = `${consoleBridge}<script>${shield(js)}</script>`;
  const checker = checks.length === 0 ? "" : `<script>
window.addEventListener("message", async (event) => {
  const data = event.data;
  if (!data || data.type !== "mm-check" || !Array.isArray(data.checks)) return;
  await new Promise((resolve) => setTimeout(resolve, 40));
  const results = data.checks.map((check) => {
    if (check.fill) {
      const input = document.querySelector(check.fill.selector);
      if (input) {
        input.value = check.fill.value;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    if (check.click) document.querySelector(check.click)?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    const nodes = check.selector ? Array.from(document.querySelectorAll(check.selector)) : [];
    let ok = check.selector ? nodes.length >= (check.minCount || 1) : true;
    let detail = check.selector ? "found " + nodes.length : "";
    if (typeof check.text === "string") {
      const blob = nodes.map((node) => node.textContent || "").join(" ");
      const got = blob.trim();
      const hit = check.exact ? got === check.text : blob.includes(check.text);
      ok = ok && (check.absent ? !hit : hit);
      detail = got || "empty";
    }
    return { ok, label: check.label, detail };
  });
  parent.postMessage({ type: "mm-result", results }, "*");
});
</script>`;
  const source = htmlDocument(html);
  let doc = source.replace(/<link\b[^>]*>/gi, (tag) => {
    if (!localAsset(tag, "href", ".css")) return tag;
    const path = assetPath(tag, "href");
    const body = path === "style.css" ? css : extra[path];
    if (body === undefined) return tag;
    return `<style>${shieldStyle(body)}</style>`;
  });
  doc = doc.replace(/<script\b[^>]*\bsrc\s*=\s*["'][^"']+["'][^>]*>\s*<\/script>/gi, (tag) => {
    if (!localAsset(tag, "src", ".js")) return tag;
    const path = assetPath(tag, "src");
    if (path === "script.js") return student;
    if (extra[path] === undefined) return tag;
    return `<script>${shield(extra[path])}</script>`;
  });
  if (checker) doc = /<\/body>/i.test(doc) ? doc.replace(/<\/body>/i, `${checker}</body>`) : doc + checker;
  return doc;
}

function shieldStyle(code: string): string {
  return code.replace(/<\/style/gi, "<\\/style");
}
