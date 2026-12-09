import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { showValue, type CaseResult } from "../lib/runner";
import { DeskVSplit } from "./AssignmentDesk";

export function CaseList({
  starter,
  tests,
  results,
}: {
  starter: string;
  tests: { args: unknown[]; expected: unknown }[];
  results: CaseResult[];
}) {
  const [active, setActive] = useState(0);
  const index = Math.min(active, Math.max(tests.length - 1, 0));
  const selected = tests[index];
  const result = results[index];
  if (!selected) return null;
  return (
    <div className="case-list">
      <div className="case-tabs">
        <span className="faint">Test cases</span>
        {tests.map((_, caseIndex) => {
          const item = results[caseIndex];
          const status = item ? (item.ok ? "pass" : "fail") : "";
          return (
            <button
              key={caseIndex}
              type="button"
              className={[status, caseIndex === index ? "on" : ""].filter(Boolean).join(" ")}
              onClick={() => setActive(caseIndex)}
            >
              Case {caseIndex + 1}
              {item ? (item.ok ? " ✓" : " ×") : ""}
            </button>
          );
        })}
      </div>
      <div className="case-split">
        <label>
          Input
          <textarea readOnly value={formatArgs(starter, selected.args)} />
        </label>
        <label className={result ? (result.ok ? "pass" : "fail") : ""}>
          Output
          <textarea readOnly value={caseOutput(result, selected.expected)} />
        </label>
      </div>
    </div>
  );
}

export function SolveColumn({
  editor,
  starter,
  tests,
  results,
  note,
  running,
  solved,
  hinted = false,
  onRun,
  onSubmit,
}: {
  editor: ReactNode;
  starter: string;
  tests: { args: unknown[]; expected: unknown }[];
  results: CaseResult[];
  note?: string;
  running: boolean;
  solved: boolean;
  hinted?: boolean;
  onRun: () => void;
  onSubmit: () => void;
}) {
  const work = useRef<HTMLElement>(null);
  const [share, setShare] = useState(62);
  const [which, setWhich] = useState<"run" | "submit" | null>(null);
  const passed = results.length > 0 && results.every((item) => item.ok);
  useEffect(() => {
    if (!running) setWhich(null);
  }, [running]);

  return (
    <section className="desk-work" ref={work} style={{ "--editor": `${share}%` } as CSSProperties}>
      <div className="compiler-pane">
        {editor}
        <div className="case-actions">
          <span className={passed ? "green desk-pass" : results.length > 0 ? "hard desk-pass" : solved ? "green desk-pass" : ""}>
            {results.length > 0 ? `${results.filter((item) => item.ok).length}/${tests.length} passed` : ""}
            {solved ? `${results.length > 0 ? " · " : ""}Solved${hinted ? " with a hint" : ""}` : ""}
          </span>
          <div className="btn-row">
            <button type="button" className="btn-ghost" disabled={running} onClick={() => { setWhich("run"); onRun(); }}>
              {running && which === "run" ? "Running" : "Run"}
            </button>
            <button type="button" className="btn-green" disabled={running} onClick={() => { setWhich("submit"); onSubmit(); }}>
              {running && which === "submit" ? "Running" : "Submit"}
            </button>
          </div>
        </div>
      </div>
      <DeskVSplit
        onDrag={(delta) => {
          const height = work.current?.clientHeight || 1;
          setShare((current) => Math.min(78, Math.max(28, current + (delta / height) * 100)));
        }}
      />
      <div className="desk-cases">
        <CaseList starter={starter} tests={tests} results={results} />
        {note ? <pre className="case-log">{note}</pre> : null}
      </div>
    </section>
  );
}

function formatArgs(starter: string, args: unknown[]): string {
  const names = starter.match(/(?:def|function)\s+solve\s*\(([^)]*)\)/)?.[1]?.split(",").map((name) => name.split(":")[0]?.split("=")[0]?.trim() ?? "").filter(Boolean) ?? [];
  if (args.length === 0) return "solve()";
  if (names.length === 0) return args.map((value) => showValue(value)).join("\n");
  return args.map((value, index) => `${names[index] ?? `arg${index + 1}`} = ${showValue(value)}`).join("\n");
}

function caseOutput(result: CaseResult | undefined, expected: unknown): string {
  if (!result) return showValue(expected);
  if (result.error) return result.error;
  if (result.ok && !result.printed) return showValue(result.got);
  const parts = [result.got === null || result.got === undefined ? "solve returned nothing." : `Returned ${showValue(result.got)}`];
  if (result.printed) parts.push(`Printed:\n${result.printed}`);
  if (!result.ok) parts.push(`Expected ${showValue(expected)}`);
  return parts.join("\n\n");
}
