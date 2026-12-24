// Opens the page as it would look with unpublished changes. The route checks
// that the person is signed in before showing a draft.
export function previewUrl(type: "projects" | "posts" | "services", doc: Record<string, unknown>): string | null {
  if (typeof doc?.slug !== "string" || !doc.slug) return null;
  return `/preview?type=${type}&slug=${encodeURIComponent(doc.slug)}`;
}
