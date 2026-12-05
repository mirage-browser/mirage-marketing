// Wraps each markdown table in a region that can take keyboard focus, so a table wider than the screen can be
// scrolled with the arrow keys (WCAG 2.1.1, axe scrollable-region-focusable). The region is named
// after the nearest heading above the table, so a screen reader says which table it is on.

/** @param {any} node */
function text(node) {
  if (node.type === "text") return node.value;
  return (node.children ?? []).map(text).join("");
}

/** @param {{ fallback?: string }} [options] */
export default function rehypeScrollableTables(options = {}) {
  const fallback = options.fallback ?? "Table";
  /** @param {any} tree */
  return (tree) => {
    let heading = "";
    /** @param {any} parent */
    const visit = (parent) => {
      const children = parent.children ?? [];
      for (let i = 0; i < children.length; i++) {
        const node = children[i];
        if (node.type !== "element") continue;
        if (/^h[1-6]$/.test(node.tagName)) {
          heading = text(node).trim();
          continue;
        }
        if (node.tagName === "table") {
          children[i] = {
            type: "element",
            tagName: "div",
            properties: {
              className: ["table-wrap"],
              tabIndex: 0,
              role: "region",
              ariaLabel: heading || fallback,
            },
            children: [node],
          };
          continue;
        }
        visit(node);
      }
    };
    visit(tree);
  };
}
