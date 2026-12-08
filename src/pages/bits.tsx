import { useState } from "react";
import type { Check, Section } from "../data";
import { useStore } from "../lib/store";
import { Marked } from "./ProblemStatement";

export function Sections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.h} id={slug(section.h)}>
          <h3>{section.h}</h3>
          {section.p.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.table ? (
            <table>
              <thead>
                <tr>
                  {section.table.headers.map((header) => (
                    <th key={header}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.table.rows.map((row) => (
                  <tr key={row.join("|")}>
                    {row.map((cell) => (
                      <td key={cell}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}
          {section.code ? <pre className="io">{section.code}</pre> : null}
          {section.also ? (
            <>
              <p className="faint">The same idea in {section.also.language}</p>
              <pre className="io">{section.also.code}</pre>
            </>
          ) : null}
        </section>
      ))}
    </>
  );
}

export function Checks({ checks }: { checks: Check[] }) {
  const { state, passCheck } = useStore();
  const [picked, setPicked] = useState<Record<string, number>>({});
  if (checks.length === 0) return null;
  return (
    <section>
      <h2>Check yourself</h2>
      {checks.map((check) => {
        const choice = picked[check.id];
        const answered = choice !== undefined;
        const correct = state.checks.includes(check.id) || choice === check.answer;
        return (
          <div key={check.id} style={{ marginTop: 16 }}>
            <b><Marked text={check.q} /></b>
            {check.choices.map((label, index) => {
              const on = choice === index || (state.checks.includes(check.id) && index === check.answer);
              const good = answered && index === check.answer;
              const bad = answered && choice === index && index !== check.answer;
              return (
                <button
                  key={label}
                  className={`choice ${on ? "on" : ""} ${good ? "good" : ""} ${bad ? "bad" : ""}`}
                  onClick={() => {
                    setPicked((current) => ({ ...current, [check.id]: index }));
                    if (index === check.answer) passCheck(check.id);
                  }}
                >
                  <Marked text={label} />
                </button>
              );
            })}
            {answered ? <p className="muted">{correct ? "That’s the one. " : "Not that one. "}<Marked text={check.why} /></p> : null}
          </div>
        );
      })}
    </section>
  );
}

export function NoteBox({ id, label }: { id: string; label: string }) {
  const { state, setNote } = useStore();
  return (
    <label className="stack" style={{ marginTop: 18 }}>
      <span className="kicker">{label}</span>
      <textarea
        className="note"
        rows={5}
        value={state.notes[id] ?? ""}
        placeholder="Write the explanation in your own words. It is saved with your account."
        onChange={(event) => setNote(id, event.target.value)}
      />
    </label>
  );
}

export function slug(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
