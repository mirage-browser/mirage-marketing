// Front matter of content/*.md. A strict subset of YAML, so no parser dependency is needed and
// any YAML parser reads the same files: one `key: value` per line, where the value is a JSON string,
// number, boolean or array.

export interface ParsedDoc {
  data: Record<string, unknown>;
  body: string;
}

export function parseFrontmatter(text: string, file: string): ParsedDoc {
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text.replace(/\r\n/g, "\n"));
  if (!match) throw new Error(`${file}: no front matter`);
  const [, head = "", body = ""] = match;
  const data: Record<string, unknown> = {};
  for (const line of head.split("\n")) {
    if (line.trim() === "") continue;
    const pair = /^([A-Za-z][A-Za-z0-9]*): (.+)$/.exec(line);
    if (!pair) throw new Error(`${file}: front matter line is not "key: value": ${line}`);
    const [, key = "", raw = ""] = pair;
    try {
      data[key] = JSON.parse(raw) as unknown;
    } catch {
      throw new Error(`${file}: value of "${key}" must be JSON (quote strings with double quotes)`);
    }
  }
  return { data, body: body.trim() };
}
