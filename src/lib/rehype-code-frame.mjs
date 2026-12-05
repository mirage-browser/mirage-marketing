// Frames each highlighted code block with its language and a copy button. The button stays hidden
// until the page script gives it a label, so a page without JavaScript shows no dead control.

/** Labels people know the languages by; unknown ones show no label. */
const LANGUAGES = {
  ts: "TypeScript",
  typescript: "TypeScript",
  js: "JavaScript",
  javascript: "JavaScript",
  python: "Python",
  py: "Python",
  sh: "Shell",
  bash: "Shell",
  shell: "Shell",
  json: "JSON",
  yaml: "YAML",
  yml: "YAML",
  csv: "CSV",
  toml: "TOML",
  ini: "INI",
  dockerfile: "Dockerfile",
};

export default function rehypeCodeFrame() {
  /** @param {any} tree */
  return (tree) => {
    /** @param {any} parent */
    const visit = (parent) => {
      const children = parent.children ?? [];
      for (let i = 0; i < children.length; i++) {
        const node = children[i];
        if (node.type !== "element") continue;
        if (node.tagName !== "pre") {
          visit(node);
          continue;
        }
        const lang = String(node.properties?.dataLanguage ?? "").toLowerCase();
        /** @type {any[]} */
        const caption = [];
        const label = LANGUAGES[/** @type {keyof typeof LANGUAGES} */ (lang)];
        if (label)
          caption.push({
            type: "element",
            tagName: "span",
            properties: {},
            children: [{ type: "text", value: label }],
          });
        caption.push({
          type: "element",
          tagName: "button",
          properties: { type: "button", dataCopy: "", hidden: true },
          children: [],
        });
        children[i] = {
          type: "element",
          tagName: "figure",
          properties: { className: ["code-frame"] },
          children: [{ type: "element", tagName: "figcaption", properties: {}, children: caption }, node],
        };
      }
    };
    visit(tree);
  };
}
