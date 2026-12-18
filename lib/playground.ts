import type { RunRecord } from "./workspace";

// The demo supports named properties, array indices and wildcards.
const pathPattern = /^\$(?:\.[A-Za-z_][A-Za-z0-9_]*|\[(?:0|[1-9]\d*|\*|"[^"\\]+"|'[^'\\]+')\])*$/;
export function responseError(field: string, path: string) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(field))
    return "Response field must start with a letter or underscore and contain only letters, digits or underscores.";
  if (!pathPattern.test(path))
    return "Use a path starting with $, for example $.data.amount or $.items[0].price.";
  return "";
}

export function removeEntry(rows: RunRecord[], id: string, persist: (next:RunRecord[])=>void) {
  const next = rows.filter(row => row.id !== id);
  if (next.length === rows.length) throw new Error("Entry no longer exists");
  persist(next);
  return next;
}
