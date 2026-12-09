import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { fileName, parentOf, type StudioNode } from "./studioFiles";

export function Studio({
  className,
  rootRef,
  folder = "Page",
  entries,
  openIds,
  active,
  onOpen,
  onClose,
  onCreateFile,
  onCreateFolder,
  readOnly = false,
  editor,
  preview,
  showPreview,
  onTogglePreview,
  status,
}: {
  className?: string;
  rootRef?: Ref<HTMLDivElement | null>;
  folder?: string;
  entries: StudioNode[];
  openIds: string[];
  active: string;
  onOpen: (id: string) => void;
  onClose?: (id: string) => void;
  onCreateFile?: (parentId: string | null, name: string) => string | void;
  onCreateFolder?: (parentId: string | null, name: string) => string | void;
  readOnly?: boolean;
  editor: ReactNode;
  preview?: ReactNode;
  showPreview: boolean;
  onTogglePreview: () => void;
  status?: ReactNode;
}) {
  const row = useRef<HTMLDivElement>(null);
  const [showFiles, setShowFiles] = useState(false);
  const [previewShare, setPreviewShare] = useState(46);
  const [expanded, setExpanded] = useState<string[]>([]);
  const [folderId, setFolderId] = useState<string | null>(null);
  const [draft, setDraft] = useState<"file" | "folder" | null>(null);
  const [draftName, setDraftName] = useState("");
  const [draftError, setDraftError] = useState("");
  const drag = useRef(0);
  const tabs = openIds.map((id) => ({ id, name: fileName(entries, id) }));

  useEffect(() => {
    if (showPreview) setShowFiles(false);
  }, [showPreview]);

  function openFiles() {
    if (showFiles) {
      setShowFiles(false);
      return;
    }
    setShowFiles(true);
    if (showPreview) onTogglePreview();
  }

  function openPreview() {
    if (showPreview) {
      onTogglePreview();
      return;
    }
    setShowFiles(false);
    onTogglePreview();
  }

  function begin(kind: "file" | "folder") {
    setDraft(kind);
    setDraftName("");
    setDraftError("");
    if (folderId && !expanded.includes(folderId)) setExpanded((current) => [...current, folderId]);
  }

  function commitDraft() {
    if (!draft) return;
    const create = draft === "file" ? onCreateFile : onCreateFolder;
    const error = create?.(folderId, draftName);
    if (error) {
      setDraftError(error);
      return;
    }
    setDraft(null);
    setDraftName("");
    setDraftError("");
  }

  return (
    <div className={`studio ${className ?? ""}`.trim()} ref={rootRef}>
      <div className="studio-body">
        <nav className="studio-activity" aria-label="Editor views">
          <button type="button" className={showFiles ? "on" : ""} title="Explorer" aria-label="Explorer" aria-pressed={showFiles} onClick={openFiles}>
            <FilesIcon />
          </button>
          <button type="button" className={showPreview ? "on" : ""} title="Preview" aria-label="Preview" aria-pressed={showPreview} onClick={openPreview}>
            <PreviewIcon />
          </button>
        </nav>
        {showFiles ? (
          <aside className="studio-side" aria-label="Files">
            <header className="studio-side-bar">
              <span>Explorer</span>
              {readOnly ? null : (
                <span className="studio-new-actions">
                  <button type="button" title="New file" aria-label="New file" onClick={() => begin("file")}>
                    <NewFileIcon />
                  </button>
                  <button type="button" title="New folder" aria-label="New folder" onClick={() => begin("folder")}>
                    <NewFolderIcon />
                  </button>
                </span>
              )}
            </header>
            <div className="studio-folder">{folder}</div>
            {draft ? (
              <form
                className="studio-draft"
                onSubmit={(event) => {
                  event.preventDefault();
                  commitDraft();
                }}
              >
                <input
                  autoFocus
                  aria-label={draft === "file" ? "New file name" : "New folder name"}
                  placeholder={draft === "file" ? "notes.js" : "components"}
                  value={draftName}
                  onChange={(event) => setDraftName(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setDraft(null);
                  }}
                />
                {draftError ? <p>{draftError}</p> : null}
              </form>
            ) : null}
            <Tree
              nodes={entries}
              depth={0}
              active={active}
              expanded={expanded}
              folderId={folderId}
              onOpen={(id) => {
                setFolderId(parentOf(entries, id));
                onOpen(id);
              }}
              onFolder={(id) => {
                setFolderId(id);
                setExpanded((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
              }}
            />
          </aside>
        ) : null}
        <div className="studio-row" ref={row}>
          <div className="studio-editor-pane" style={{ flex: `${100 - (showPreview ? previewShare : 0)} 1 0` }}>
            <div className="studio-tabs" role="tablist" aria-label="Open files">
              {tabs.map((file) => (
                <div key={file.id} className={file.id === active ? "studio-tab on" : "studio-tab"}>
                  <button type="button" role="tab" aria-selected={file.id === active} onClick={() => onOpen(file.id)}>
                    <FileMark name={file.name} />
                    <span>{file.name}</span>
                  </button>
                  {onClose && tabs.length > 1 ? (
                    <button type="button" className="studio-tab-close" title={`Close ${file.name}`} aria-label={`Close ${file.name}`} onClick={() => onClose(file.id)}>
                      ×
                    </button>
                  ) : (
                    <span className="studio-tab-close off" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
            <div className="studio-editor">{editor}</div>
          </div>
          {showPreview ? (
            <div
              className="studio-split col"
              role="separator"
              aria-orientation="vertical"
              aria-label="Resize the editor and the preview"
              onPointerDown={(event) => {
                drag.current = event.clientX;
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerMove={(event) => {
                if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
                const width = row.current?.clientWidth ?? 1;
                const delta = event.clientX - drag.current;
                drag.current = event.clientX;
                if (delta !== 0) setPreviewShare((current) => Math.min(Math.max(current - (delta / width) * 100, 28), 68));
              }}
            />
          ) : null}
          <section className={showPreview ? "studio-preview" : "studio-preview off"} style={{ flex: `${previewShare} 1 0` }} hidden={!showPreview}>
            {preview}
          </section>
        </div>
      </div>
      <footer className="studio-status">{status}</footer>
    </div>
  );
}

function Tree({
  nodes,
  depth,
  active,
  expanded,
  folderId,
  onOpen,
  onFolder,
}: {
  nodes: StudioNode[];
  depth: number;
  active: string;
  expanded: string[];
  folderId: string | null;
  onOpen: (id: string) => void;
  onFolder: (id: string) => void;
}) {
  return nodes.map((node) =>
    node.kind === "folder" ? (
      <div key={node.id}>
        <button type="button" className={folderId === node.id ? "studio-file on" : "studio-file"} style={{ paddingLeft: 10 + depth * 14 }} onClick={() => onFolder(node.id)}>
          <i className={expanded.includes(node.id) ? "studio-chev open" : "studio-chev"} />
          <span>{node.name}</span>
        </button>
        {expanded.includes(node.id) ? (
          <Tree nodes={node.children} depth={depth + 1} active={active} expanded={expanded} folderId={folderId} onOpen={onOpen} onFolder={onFolder} />
        ) : null}
      </div>
    ) : (
      <button key={node.id} type="button" className={node.id === active ? "studio-file on" : "studio-file"} style={{ paddingLeft: 10 + depth * 14 }} onClick={() => onOpen(node.id)}>
        <FileMark name={node.name} />
        <span>{node.name}</span>
      </button>
    ),
  );
}

function FileMark({ name }: { name: string }) {
  const kind = name.endsWith(".css") ? "css" : name.endsWith(".js") ? "js" : name.endsWith(".html") ? "html" : "file";
  const letter = kind === "css" ? "#" : kind === "js" ? "JS" : kind === "html" ? "<>" : "•";
  return (
    <span className={`file-mark ${kind}`} aria-hidden="true">
      {letter}
    </span>
  );
}

function FilesIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="currentColor" d="M3 5.5A1.5 1.5 0 0 1 4.5 4h5.1l1.8 2H19.5A1.5 1.5 0 0 1 21 7.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5v-13z" />
    </svg>
  );
}

function PreviewIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="currentColor" d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2v8h14V7H5zm3 12h8v1.5H8V19z" />
    </svg>
  );
}

function NewFileIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
      <path fill="currentColor" d="M6 3h8l4 4v14H6V3zm7 1.5V8h3.5L13 4.5zM11 11h2v2h2v2h-2v2h-2v-2H9v-2h2v-2z" />
    </svg>
  );
}

function NewFolderIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
      <path fill="currentColor" d="M3 6.5A1.5 1.5 0 0 1 4.5 5H10l2 2h7.5A1.5 1.5 0 0 1 21 8.5V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V6.5zM11 12h2v-2h2v2h2v2h-2v2h-2v-2H9v-2h2z" />
    </svg>
  );
}
