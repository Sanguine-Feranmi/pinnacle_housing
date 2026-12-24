// Reads the rich text Payload stores (a Lexical tree) into the small shapes
// the site's components draw. Works on the server and in the browser.

const FORMAT_BOLD = 1;
const FORMAT_ITALIC = 2;

// Links are rendered into href, so anything but a real destination is dropped.
const SAFE_HREF = /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i;

function inline(nodes = []) {
  return nodes.flatMap((node) => {
    if (node.type === "text") {
      return [
        {
          type: "text",
          text: node.text,
          bold: Boolean(node.format & FORMAT_BOLD),
          italic: Boolean(node.format & FORMAT_ITALIC),
        },
      ];
    }
    if (node.type === "linebreak") return [{ type: "break" }];
    if (node.type === "link" || node.type === "autolink") {
      const href = node.fields?.url ?? "";
      const children = inline(node.children);
      if (!SAFE_HREF.test(href)) return children;
      return [{ type: "link", href, external: Boolean(node.fields?.newTab), children, text: plain(children) }];
    }
    return inline(node.children);
  });
}

export function plain(children = []) {
  return children.map((child) => (child.type === "break" ? " " : child.children ? plain(child.children) : child.text)).join("");
}

// -> [{ type: "p", children }, { type: "h2", children, text, id }, { type: "ul" | "ol", items: [children] }]
export function readBlocks(doc) {
  return (doc?.root?.children ?? []).flatMap((node) => {
    if (node.type === "list") {
      const items = (node.children ?? []).map((item) => inline(item.children)).filter((item) => plain(item).trim());
      return items.length ? [{ type: node.listType === "number" ? "ol" : "ul", items }] : [];
    }
    const children = inline(node.children);
    const text = plain(children);
    if (!text.trim()) return []; // Blank lines typed in the editor.
    if (node.type === "heading") return [{ type: node.tag, children, text, id: toId(text) }];
    return [{ type: "p", children, text }];
  });
}

export function toId(text) {
  return String(text ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
