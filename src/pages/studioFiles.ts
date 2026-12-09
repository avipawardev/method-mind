import type { EditorLang } from "./CodeEditor";

export type StudioNode =
  | { kind: "file"; id: string; name: string }
  | { kind: "folder"; id: string; name: string; children: StudioNode[] };

export type StudioModel = {
  nodes: StudioNode[];
  texts: Record<string, string>;
  open: string[];
};

const coreIds = new Set(["html", "css", "js"]);

export const starterModel = (): StudioModel => ({
  nodes: [
    { kind: "file", id: "html", name: "index.html" },
    { kind: "file", id: "css", name: "style.css" },
    { kind: "file", id: "js", name: "script.js" },
  ],
  texts: {},
  open: ["html", "css", "js"],
});

export function parseStudio(raw: string | undefined): StudioModel | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as { nodes?: unknown; texts?: unknown; open?: unknown };
    const nodes = readNodes(parsed.nodes);
    if (!nodes || !hasCore(nodes)) return null;
    const texts: Record<string, string> = {};
    if (parsed.texts && typeof parsed.texts === "object") {
      for (const [key, value] of Object.entries(parsed.texts)) {
        if (typeof value === "string" && value.length <= 20_000 && !coreIds.has(key)) texts[key] = value;
      }
    }
    const known = new Set(flatten(nodes).map((file) => file.id));
    const open = Array.isArray(parsed.open) ? parsed.open.filter((id): id is string => typeof id === "string" && known.has(id)) : [];
    return { nodes, texts, open: open.length > 0 ? open : ["html"] };
  } catch {
    return null;
  }
}

export function serializeStudio(model: StudioModel): string {
  return JSON.stringify({ nodes: model.nodes, texts: model.texts, open: model.open });
}

export function fileName(nodes: StudioNode[], id: string): string {
  return flatten(nodes).find((file) => file.id === id)?.name ?? "index.html";
}

export function languageFor(name: string): EditorLang {
  const lower = name.toLowerCase();
  if (lower.endsWith(".html") || lower.endsWith(".htm")) return "html";
  if (lower.endsWith(".css")) return "css";
  if (lower.endsWith(".ts") || lower.endsWith(".tsx")) return "typescript";
  if (lower.endsWith(".py")) return "python";
  if (lower.endsWith(".java")) return "java";
  if (lower.endsWith(".c") || lower.endsWith(".h")) return "c";
  if (lower.endsWith(".cpp") || lower.endsWith(".cc") || lower.endsWith(".hpp")) return "cpp";
  return "javascript";
}

export function parentOf(nodes: StudioNode[], id: string): string | null {
  return findParent(nodes, id, null);
}

export function addEntry(model: StudioModel, parentId: string | null, kind: "file" | "folder", name: string): StudioModel | string {
  const clean = cleanName(name);
  if (!clean) return "Use a short name with letters, numbers, dots, or dashes.";
  if (countNodes(model.nodes) >= 40) return "This page already has 40 files and folders.";
  const siblings = parentId ? childrenOf(model.nodes, parentId) : model.nodes;
  if (!siblings) return "Open a folder first.";
  if (siblings.some((entry) => entry.name === clean)) return "That name is already in this folder.";
  const id = `${kind === "folder" ? "d" : "f"}${Date.now().toString(36)}${Math.floor(Math.random() * 36).toString(36)}`;
  const node: StudioNode = kind === "folder" ? { kind, id, name: clean, children: [] } : { kind, id, name: clean };
  const nodes = insert(model.nodes, parentId, node);
  if (!nodes) return "Open a folder first.";
  return {
    nodes,
    texts: kind === "file" ? { ...model.texts, [id]: "" } : model.texts,
    open: kind === "file" ? [...model.open, id] : model.open,
  };
}

export function closeTab(model: StudioModel, id: string): { model: StudioModel; active: string } | null {
  if (model.open.length <= 1 || !model.open.includes(id)) return null;
  const index = model.open.indexOf(id);
  const open = model.open.filter((item) => item !== id);
  const neighbor = open[Math.min(index, open.length - 1)] ?? open[0];
  return { model: { ...model, open }, active: neighbor };
}

export function extraFiles(nodes: StudioNode[], texts: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  walk(nodes, "", texts, out);
  return out;
}

function walk(nodes: StudioNode[], prefix: string, texts: Record<string, string>, out: Record<string, string>) {
  for (const node of nodes) {
    const path = prefix ? `${prefix}/${node.name}` : node.name;
    if (node.kind === "folder") walk(node.children, path, texts, out);
    else if (!coreIds.has(node.id)) out[path] = texts[node.id] ?? "";
  }
}

function cleanName(name: string): string | null {
  const trimmed = name.trim();
  if (!/^[\w.-]{1,40}$/.test(trimmed) || trimmed === "." || trimmed === "..") return null;
  return trimmed;
}

function flatten(nodes: StudioNode[]): { id: string; name: string }[] {
  const files: { id: string; name: string }[] = [];
  for (const node of nodes) {
    if (node.kind === "file") files.push({ id: node.id, name: node.name });
    else files.push(...flatten(node.children));
  }
  return files;
}

function countNodes(nodes: StudioNode[]): number {
  return nodes.reduce((sum, node) => sum + 1 + (node.kind === "folder" ? countNodes(node.children) : 0), 0);
}

function childrenOf(nodes: StudioNode[], id: string): StudioNode[] | null {
  for (const node of nodes) {
    if (node.kind === "folder" && node.id === id) return node.children;
    if (node.kind === "folder") {
      const found = childrenOf(node.children, id);
      if (found) return found;
    }
  }
  return null;
}

function insert(nodes: StudioNode[], parentId: string | null, node: StudioNode): StudioNode[] | null {
  if (!parentId) return [...nodes, node];
  let placed = false;
  const next = nodes.map((entry) => {
    if (entry.kind !== "folder") return entry;
    if (entry.id === parentId) {
      placed = true;
      return { ...entry, children: [...entry.children, node] };
    }
    const children = insert(entry.children, parentId, node);
    if (!children) return entry;
    placed = true;
    return { ...entry, children };
  });
  return placed ? next : null;
}

function findParent(nodes: StudioNode[], id: string, parent: string | null): string | null {
  for (const node of nodes) {
    if (node.id === id) return parent;
    if (node.kind === "folder") {
      const found = findParent(node.children, id, node.id);
      if (found !== undefined && (found !== null || contains(node.children, id))) return found;
    }
  }
  return null;
}

function contains(nodes: StudioNode[], id: string): boolean {
  return nodes.some((node) => node.id === id || (node.kind === "folder" && contains(node.children, id)));
}

function hasCore(nodes: StudioNode[]): boolean {
  const ids = new Set(flatten(nodes).map((file) => file.id));
  return [...coreIds].every((id) => ids.has(id));
}

function readNodes(value: unknown): StudioNode[] | null {
  if (!Array.isArray(value) || value.length > 40) return null;
  const nodes: StudioNode[] = [];
  for (const entry of value) {
    const node = readNode(entry, 0);
    if (!node) return null;
    nodes.push(node);
  }
  return countNodes(nodes) <= 40 ? nodes : null;
}

function readNode(value: unknown, depth: number): StudioNode | null {
  if (!value || typeof value !== "object" || depth > 6) return null;
  const row = value as { kind?: unknown; id?: unknown; name?: unknown; children?: unknown };
  if ((row.kind !== "file" && row.kind !== "folder") || typeof row.id !== "string" || typeof row.name !== "string") return null;
  if (!/^[\w.-]{1,40}$/.test(row.name) || row.id.length > 40) return null;
  if (row.kind === "file") return { kind: "file", id: row.id, name: row.name };
  if (!Array.isArray(row.children)) return null;
  const children: StudioNode[] = [];
  for (const child of row.children) {
    const node = readNode(child, depth + 1);
    if (!node) return null;
    children.push(node);
  }
  return { kind: "folder", id: row.id, name: row.name, children };
}
