import type { CollectionBeforeChangeHook } from "payload";

const WPM = 200;

function lexicalToText(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  const n = node as { text?: string; children?: unknown[] };
  let text = n.text ?? "";
  if (Array.isArray(n.children)) {
    text += " " + n.children.map(lexicalToText).join(" ");
  }
  return text;
}

type Section = { heading?: string; body?: { root?: unknown } };

export const computeReadingTime: CollectionBeforeChangeHook = ({ data }) => {
  const sections = (data?.sections ?? []) as Section[];
  const wordCount = sections.reduce((count, section) => {
    const text = lexicalToText(section.body?.root);
    return count + text.split(/\s+/).filter(Boolean).length;
  }, 0);

  return {
    ...data,
    readingTime: Math.max(1, Math.round(wordCount / WPM)),
  };
};
