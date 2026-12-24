import { plain } from "@/lib/richtext/readLexical";

const WORDS_PER_MINUTE = 200;

// All the text of an article's sections, whichever shape they come in.
export function sectionsText(sections) {
  return sections.flatMap((section) =>
    section.blocks
      ? section.blocks.flatMap((block) => (block.items ? block.items.map(plain) : [plain(block.children)]))
      : [...section.paragraphs, ...(section.list?.items ?? [])]
  );
}

// Minutes to read the given text(s), 200 wpm, minimum 1.
export function readingTime(...texts) {
  const words = texts
    .flat()
    .filter(Boolean)
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
