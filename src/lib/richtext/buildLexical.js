// Minimal Lexical JSON builders for the seed script — only the node shapes
// our content actually needs (paragraphs with optional inline links,
// headings, bullet/ordered lists). Matches the shape Lexical's own editor
// produces so @payloadcms/richtext-lexical can render it normally.

function textNode(text, format = 0) {
  return { type: "text", version: 1, text, format, detail: 0, mode: "normal", style: "" };
}

function linkNode(text, url, { external = false } = {}) {
  return {
    type: "link",
    version: 2,
    children: [textNode(text)],
    direction: "ltr",
    format: "",
    indent: 0,
    fields: {
      linkType: "custom",
      url,
      newTab: external,
    },
  };
}

// `segments`: array of either a plain string, or { text, href, external }.
export function paragraph(segments) {
  const children = (Array.isArray(segments) ? segments : [segments]).map((segment) =>
    typeof segment === "string" ? textNode(segment) : linkNode(segment.text, segment.href, segment)
  );

  return { type: "paragraph", version: 1, children, direction: "ltr", format: "", indent: 0, textFormat: 0 };
}

export function heading(tag, text, id) {
  return {
    type: "heading",
    version: 1,
    tag,
    children: [textNode(text)],
    direction: "ltr",
    format: "",
    indent: 0,
    ...(id ? { fields: { id } } : {}),
  };
}

function listItem(segments) {
  const children = (Array.isArray(segments) ? segments : [segments]).map((segment) =>
    typeof segment === "string" ? textNode(segment) : linkNode(segment.text, segment.href, segment)
  );
  return { type: "listitem", version: 1, children, direction: "ltr", format: "", indent: 0, value: 1 };
}

export function list(items, ordered = false) {
  return {
    type: "list",
    version: 1,
    listType: ordered ? "number" : "bullet",
    tag: ordered ? "ol" : "ul",
    start: 1,
    children: items.map((item) => listItem(item)),
    direction: "ltr",
    format: "",
    indent: 0,
  };
}

// Wraps a list of top-level block nodes (paragraph/heading/list) into a
// full Lexical editor state, as stored in a Payload richText field.
/** @returns {{ root: { type: string, version: number, children: any[], direction: "ltr", format: "", indent: number } }} */
export function lexicalDoc(children) {
  return {
    root: {
      type: "root",
      version: 1,
      children,
      direction: "ltr",
      format: "",
      indent: 0,
    },
  };
}

// Convenience: an array of plain paragraph strings -> a full doc.
export function paragraphsDoc(paragraphs) {
  return lexicalDoc(paragraphs.map((text) => paragraph(text)));
}
