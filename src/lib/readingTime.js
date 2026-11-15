const WORDS_PER_MINUTE = 200;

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
