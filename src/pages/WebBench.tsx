import { useEffect, useRef, useState } from "react";
import type { PageCheck } from "../data/javascript";
import { htmlDocument } from "../data/htmlDocument";
import { CodeEditor } from "./CodeEditor";

type FileTab = "html" | "css" | "js";
type ConsoleLine = { level: string; text: string };

const emptyChecks: PageCheck[] = [];
const files: { id: FileTab; label: string }[] = [
  { id: "html", label: "index.html" },
  { id: "css", label: "style.css" },
  { id: "js", label: "script.js" },
];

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
}) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const pendingCheck = useRef(false);
  const [tab, setTab] = useState<FileTab>("html");
  const [doc, setDoc] = useState("");
  const [full, setFull] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState<PageResult[]>([]);
  const [lines, setLines] = useState<ConsoleLine[]>([]);
  const consoleBox = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLines([]);
    setDoc(pageDocument(html, css, js, checks));
  }, [html, css, js, checks]);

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

  function runPreview() {
    const syntax = syntaxError(js);
    setError(syntax);
    setResults([]);
    setDoc(pageDocument(html, css, js, checks));
  }

  function askFrame() {
    frame.current?.contentWindow?.postMessage({ type: "mm-check", checks }, "*");
  }

  function checkPage() {
    const syntax = syntaxError(js);
    if (syntax) {
      setError(syntax);
      setResults([]);
      return;
    }
    setError("");
    const next = pageDocument(html, css, js, checks);
    if (next !== doc) {
      pendingCheck.current = true;
      setDoc(next);
      return;
    }
    askFrame();
  }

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

  const code = tab === "html" ? html : tab === "css" ? css : js;
  const onChange = tab === "html" ? onHtml : tab === "css" ? onCss : onJs;
  const passed = checks.length > 0 && results.length === checks.length && results.every((result) => result.ok);

  return (
    <div className={full && document.fullscreenElement !== root.current ? "web-bench fallback-full" : "web-bench"} ref={root}>
      <div className="web-bar">
        <div className="web-tabs" role="tablist" aria-label="Page files">
          {files.map((file) => (
            <button key={file.id} type="button" role="tab" aria-selected={tab === file.id} className={tab === file.id ? "on" : ""} onClick={() => setTab(file.id)}>
              {file.label}
            </button>
          ))}
        </div>
        <span className="faint">{readOnly ? "Submission is read only." : "index.html loads style.css and script.js. Paste is off."}</span>
        <button type="button" className="btn-ghost" onClick={() => void toggleFull()}>
          {full ? "Exit full screen" : "Full screen"}
        </button>
      </div>
      <div className="web-split">
        <CodeEditor code={code} language={tab === "js" ? "javascript" : tab} readOnly={readOnly} onChange={onChange} onRun={runPreview} />
        <div className="web-stage">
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
          <div className="web-console" ref={consoleBox} aria-label="Console">
            <header>
              <span>Console</span>
              <button type="button" className="text-btn" onClick={() => setLines([])}>
                Clear
              </button>
            </header>
            {lines.length === 0 ? <p className="empty">console.log prints here.</p> : null}
            {lines.map((line, index) => (
              <div key={index} className={`line ${line.level}`}>
                {line.text}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="desk-status">
        <div>
          {error ? <div className="hard desk-pass">{error}</div> : null}
          {results.length > 0 ? (
            <div className={passed ? "green desk-pass" : "hard desk-pass"}>
              Checks passed: {results.filter((result) => result.ok).length}/{results.length}
            </div>
          ) : (
            <div className="faint">Run the preview, then check the page against the assignment.</div>
          )}
          {results.map((result) => (
            <div key={result.label} className={result.ok ? "green" : "hard"}>
              {result.ok ? "Pass" : "Fail"} · {result.label}
              {result.detail ? ` · ${result.detail}` : ""}
            </div>
          ))}
        </div>
        <div className="btn-row">
          <button type="button" className="btn-ghost" onClick={runPreview} disabled={readOnly}>
            Run preview
          </button>
          {checks.length > 0 ? (
            <button type="button" className="btn-green" onClick={checkPage} disabled={readOnly}>
              Check page
            </button>
          ) : null}
        </div>
      </div>
    </div>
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

function localAsset(tag: string, attr: "href" | "src", extension: string): boolean {
  const value = new RegExp(attr + "\\s*=\\s*[\"']([^\"']+)[\"']", "i").exec(tag)?.[1] ?? "";
  if (!value || /^https?:/i.test(value) || value.startsWith("//")) return false;
  return value.split("?")[0]?.endsWith(extension) ?? false;
}

export function pageDocument(html: string, css: string, js: string, checks: PageCheck[]): string {
  const style = `<style>${shieldStyle(css)}</style>`;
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
  let linkedStyle = false;
  let linkedScript = false;
  let doc = source.replace(/<link\b[^>]*>/gi, (tag) => {
    if (!localAsset(tag, "href", ".css")) return tag;
    if (linkedStyle) return "";
    linkedStyle = true;
    return style;
  });
  doc = doc.replace(/<script\b[^>]*\bsrc\s*=\s*["'][^"']+["'][^>]*>\s*<\/script>/gi, (tag) => {
    if (!localAsset(tag, "src", ".js")) return tag;
    if (linkedScript) return "";
    linkedScript = true;
    return student;
  });
  if (checker) doc = /<\/body>/i.test(doc) ? doc.replace(/<\/body>/i, `${checker}</body>`) : doc + checker;
  return doc;
}

function shieldStyle(code: string): string {
  return code.replace(/<\/style/gi, "<\\/style");
}
