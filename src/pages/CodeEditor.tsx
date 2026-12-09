import { acceptCompletion, autocompletion, closeBrackets, closeBracketsKeymap, completeAnyWord } from "@codemirror/autocomplete";
import { cpp } from "@codemirror/lang-cpp";
import { css } from "@codemirror/lang-css";
import { html } from "@codemirror/lang-html";
import { java } from "@codemirror/lang-java";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { indentUnit, syntaxHighlighting, HighlightStyle, bracketMatching, indentOnInput, LanguageSupport } from "@codemirror/language";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { EditorState, Compartment, Prec } from "@codemirror/state";
import { EditorView, drawSelection, highlightActiveLine, keymap, lineNumbers, tooltips } from "@codemirror/view";
import { tags } from "@lezer/highlight";
import { useEffect, useRef, type ReactNode } from "react";
import { languageOptions, type LangId } from "../lib/languages";

export type EditorLang = LangId | "html" | "css";
import { showValue, type RunResult } from "../lib/runner";

function withWords(support: LanguageSupport): LanguageSupport {
  return new LanguageSupport(support.language, [
    support.support,
    support.language.data.of({ autocomplete: completeAnyWord }),
  ]);
}

const languageSupport = {
  python: () => withWords(python()),
  javascript: () => withWords(javascript()),
  typescript: () => withWords(javascript({ typescript: true })),
  java: () => withWords(java()),
  cpp: () => withWords(cpp()),
  c: () => withWords(cpp()),
  html: () => withWords(html()),
  css: () => withWords(css()),
} satisfies Record<EditorLang, () => LanguageSupport>;

const darkHighlight = HighlightStyle.define([
  { tag: tags.keyword, color: "#22c55d" },
  { tag: tags.string, color: "#f3d48a" },
  { tag: tags.comment, color: "#6f7873", fontStyle: "italic" },
  { tag: tags.number, color: "#f5a524" },
  { tag: [tags.function(tags.variableName), tags.definition(tags.function(tags.variableName))], color: "#8fd6ff" },
  { tag: [tags.className, tags.typeName, tags.definition(tags.typeName)], color: "#ffd27a" },
  { tag: [tags.bool, tags.null, tags.atom], color: "#d2b4ff" },
  { tag: tags.operator, color: "#f07178" },
  { tag: tags.propertyName, color: "#9be7c4" },
]);

const lightHighlight = HighlightStyle.define([
  { tag: tags.keyword, color: "#0c7a40" },
  { tag: tags.string, color: "#8a5a00" },
  { tag: tags.comment, color: "#74827b", fontStyle: "italic" },
  { tag: tags.number, color: "#b86e00" },
  { tag: [tags.function(tags.variableName), tags.definition(tags.function(tags.variableName))], color: "#0b6e8a" },
  { tag: [tags.className, tags.typeName, tags.definition(tags.typeName)], color: "#8a5a12" },
  { tag: [tags.bool, tags.null, tags.atom], color: "#6d4bb5" },
  { tag: tags.operator, color: "#c4474e" },
  { tag: tags.propertyName, color: "#0f8a49" },
]);

const chrome = EditorView.theme({
  "&": { height: "100%", backgroundColor: "var(--bg)", color: "var(--text)", fontSize: "14px" },
  ".cm-scroller": { fontFamily: "var(--mono)", lineHeight: "1.55" },
  ".cm-content": { caretColor: "var(--green)", padding: "10px 0" },
  ".cm-cursor, .cm-dropCursor": { borderLeftColor: "var(--green)", borderLeftWidth: "2px" },
  ".cm-gutters": { backgroundColor: "var(--bg)", color: "var(--faint)", border: "none", minWidth: "42px" },
  ".cm-activeLine": { backgroundColor: "color-mix(in srgb, var(--green) 8%, transparent)" },
  ".cm-activeLineGutter": { backgroundColor: "transparent", color: "var(--green)" },
  "&.cm-focused": { outline: "none" },
  ".cm-selectionBackground, &.cm-focused .cm-selectionBackground, ::selection": {
    backgroundColor: "color-mix(in srgb, var(--green) 28%, transparent)",
  },
});

function pageIsLight(): boolean {
  return document.documentElement.dataset.theme === "light";
}

export function Compiler({
  code,
  language,
  readOnly = false,
  onChange,
  onLanguage,
  onRun,
  toolbar,
  status,
  output,
}: {
  code: string;
  language: LangId;
  readOnly?: boolean;
  onChange: (code: string) => void;
  onLanguage?: (language: LangId) => void;
  onRun?: () => void;
  toolbar?: ReactNode;
  status?: ReactNode;
  output?: ReactNode;
}) {
  const label = languageOptions.find((option) => option.id === language)?.label ?? language;
  return (
    <div className="code-shell">
      <div className="desk-editor-bar">
        {onLanguage ? (
          <select
            className="select"
            aria-label="Language"
            value={language}
            disabled={readOnly}
            onChange={(event) => onLanguage(event.target.value as LangId)}
          >
            {languageOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <span className="lang-lock">{label}</span>
        )}
        <span className="faint">Suggestions appear as you type. Paste is off.</span>
        {toolbar ? <span className="desk-reset">{toolbar}</span> : null}
      </div>
      <CodeEditor code={code} language={language} readOnly={readOnly} onChange={onChange} onRun={onRun} />
      {status ? <div className="desk-status">{status}</div> : null}
      {output}
    </div>
  );
}

export function RunConsole({ result }: { result: RunResult | null }) {
  return (
    <div className="run-console" aria-live="polite" aria-label="Output">
      <div className="kicker">Output</div>
      {!result ? <p className="faint">Print logs, errors, and each test result show here after you run.</p> : null}
      {result?.error ? <pre className="console-error">{result.error}</pre> : null}
      {result && result.logs.length > 0 ? <pre>{result.logs.join("\n")}</pre> : null}
      {result?.results.map((item, index) => (
        <p key={index} className={item.ok ? "green" : "hard"}>
          {item.ok ? "Pass" : "Fail"} · test {index + 1}
          {item.error ? ` · ${item.error}` : ""}
          {item.got !== undefined ? ` · returned ${showValue(item.got)}` : ""}
          {item.printed ? ` · printed ${item.printed}` : ""}
          {` · expected ${showValue(item.expected)}`}
        </p>
      ))}
    </div>
  );
}

export function CodeEditor({
  code,
  language,
  readOnly,
  onChange,
  onRun,
}: {
  code: string;
  language: EditorLang;
  readOnly: boolean;
  onChange: (code: string) => void;
  onRun?: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  const onRunRef = useRef(onRun);
  const silent = useRef(false);
  const languageSlot = useRef(new Compartment());
  const editSlot = useRef(new Compartment());
  const themeSlot = useRef(new Compartment());
  onChangeRef.current = onChange;
  onRunRef.current = onRun;

  useEffect(() => {
    const parent = host.current;
    if (!parent) return;
    const view = new EditorView({
      parent,
      state: EditorState.create({
        doc: code,
        extensions: [
          lineNumbers(),
          highlightActiveLine(),
          drawSelection(),
          history(),
          indentOnInput(),
          bracketMatching(),
          closeBrackets(),
          autocompletion({ activateOnTyping: true, maxRenderedOptions: 12 }),
          tooltips({ parent: document.body }),
          Prec.highest(keymap.of([{ key: "Tab", run: acceptCompletion }])),
          indentUnit.of("    "),
          chrome,
          keymap.of([
            {
              key: "Mod-Enter",
              run: () => {
                onRunRef.current?.();
                return Boolean(onRunRef.current);
              },
            },
            { key: "Mod-c", run: () => true },
            { key: "Mod-v", run: () => true },
            { key: "Mod-x", run: () => true },
            { key: "Shift-Insert", run: () => true },
            indentWithTab,
            ...closeBracketsKeymap,
            ...historyKeymap,
            ...defaultKeymap,
          ]),
          EditorView.domEventHandlers({
            paste: (event) => {
              event.preventDefault();
              return true;
            },
            copy: (event) => {
              event.preventDefault();
              return true;
            },
            cut: (event) => {
              event.preventDefault();
              return true;
            },
            drop: (event) => {
              event.preventDefault();
              return true;
            },
            contextmenu: (event) => {
              event.preventDefault();
              return true;
            },
          }),
          EditorView.contentAttributes.of({ "aria-label": "Solution editor", spellcheck: "false", autocapitalize: "off" }),
          languageSlot.current.of(languageSupport[language]()),
          editSlot.current.of([EditorState.readOnly.of(readOnly), EditorView.editable.of(!readOnly)]),
          themeSlot.current.of(syntaxHighlighting(pageIsLight() ? lightHighlight : darkHighlight)),
          EditorView.updateListener.of((update) => {
            if (update.docChanged && !silent.current) onChangeRef.current(update.state.doc.toString());
          }),
        ],
      }),
    });
    viewRef.current = view;
    const observer = new MutationObserver(() => {
      view.dispatch({
        effects: themeSlot.current.reconfigure(syntaxHighlighting(pageIsLight() ? lightHighlight : darkHighlight)),
      });
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      observer.disconnect();
      view.destroy();
      viewRef.current = null;
    };
  }, []);

  useEffect(() => {
    const view = viewRef.current;
    if (!view || view.state.doc.toString() === code) return;
    silent.current = true;
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: code } });
    silent.current = false;
  }, [code]);

  useEffect(() => {
    viewRef.current?.dispatch({ effects: languageSlot.current.reconfigure(languageSupport[language]()) });
  }, [language]);

  useEffect(() => {
    viewRef.current?.dispatch({
      effects: editSlot.current.reconfigure([EditorState.readOnly.of(readOnly), EditorView.editable.of(!readOnly)]),
    });
  }, [readOnly]);

  return <div className="desk-code" ref={host} />;
}
