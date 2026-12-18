const sensitive = /secret|private.?key|authorization|cookie|token|password|credential|api.?key/i;

export function redactSensitiveJson(input: string): string {
  try {
    const walk = (value: unknown): unknown => {
      if (Array.isArray(value)) return value.map(walk);
      if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, sensitive.test(key) ? "[REDACTED]" : walk(child)]));
      return value;
    };
    return JSON.stringify(walk(JSON.parse(input)), null, 2);
  } catch { return "{}"; }
}

export function redactUrl(input: string): string {
  try {
    const url = new URL(input);
    url.username = "";
    url.password = "";
    url.hash = "";
    for (const key of Array.from(url.searchParams.keys())) if (sensitive.test(key)) url.searchParams.set(key, "[REDACTED]");
    return url.toString();
  } catch { return "[INVALID URL]"; }
}

/** Parse only a JSON object's top-level field names, masking credential-like names. */
export function inspectFieldNames(input: string): { valid: boolean; fields: string[] } {
  try {
    const value: unknown = JSON.parse(input);
    if (!value || typeof value !== "object" || Array.isArray(value)) return { valid: true, fields: [] };
    return { valid: true, fields: Object.keys(value).map((key) => sensitive.test(key) ? "[REDACTED FIELD]" : key) };
  } catch {
    return { valid: false, fields: [] };
  }
}
