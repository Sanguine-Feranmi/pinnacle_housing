import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from "payload";
import { revalidateTag as nextRevalidateTag } from "next/cache";

// { expire: 0 } means "never serve stale" — an admin save/delete must flip
// the public page immediately, not after a stale-while-revalidate window.
const IMMEDIATE = { expire: 0 };

// Scripts such as `npm run seed` run these hooks outside a Next.js server,
// where there is no cache to revalidate and Next throws. Ignore only that.
function revalidateTag(tag: string, profile: typeof IMMEDIATE) {
  try {
    nextRevalidateTag(tag, profile);
  } catch (error) {
    if (error instanceof Error && error.message.includes("static generation store missing")) return;
    throw error;
  }
}

// Revalidates the doc's own tag + the collection's list tag, and the old
// slug's tag too when a slug changes (so stale pages at the previous URL
// also refresh). Drafts never reach here for the public read paths, but we
// revalidate on every change (including drafts) since publishing a draft
// is itself a change that must flip the public page over.
export function revalidateDocTag(listTag: string): CollectionAfterChangeHook {
  return ({ doc, previousDoc }) => {
    revalidateTag(listTag, IMMEDIATE);
    if (doc?.slug) revalidateTag(`${listTag.replace(/s$/, "")}:${doc.slug}`, IMMEDIATE);
    if (previousDoc?.slug && previousDoc.slug !== doc?.slug) {
      revalidateTag(`${listTag.replace(/s$/, "")}:${previousDoc.slug}`, IMMEDIATE);
    }
    return doc;
  };
}

export function revalidateDocDeleteTag(listTag: string): CollectionAfterDeleteHook {
  return ({ doc }) => {
    revalidateTag(listTag, IMMEDIATE);
    if (doc?.slug) revalidateTag(`${listTag.replace(/s$/, "")}:${doc.slug}`, IMMEDIATE);
    return doc;
  };
}

// Images are embedded in many pages, so a change to alt text, crop or file
// refreshes everything tagged "media".
export const revalidateMedia: CollectionAfterChangeHook = ({ doc, operation }) => {
  if (operation === "update") revalidateTag("media", IMMEDIATE);
  return doc;
};

export const revalidateMediaDelete: CollectionAfterDeleteHook = ({ doc }) => {
  revalidateTag("media", IMMEDIATE);
  return doc;
};

export function revalidateGlobalTag(tag: string): GlobalAfterChangeHook {
  return ({ doc }) => {
    revalidateTag(tag, IMMEDIATE);
    return doc;
  };
}
