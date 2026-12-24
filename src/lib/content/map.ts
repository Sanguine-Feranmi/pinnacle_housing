// Turns Payload documents into the shapes the site's components expect (the
// same shapes as src/data/*).
import { readBlocks, toId } from "@/lib/richtext/readLexical";
import type { Author, Location, Media, Post, PostCategory, Project, Service } from "@/payload/payload-types";

type Ref<T> = number | T | null | undefined;
type Size = "thumbnail" | "card" | "hero" | "full";

// A relationship is only an id when the linked document was deleted.
export const related = <T extends object>(ref: Ref<T>): T | null => (ref && typeof ref === "object" ? ref : null);

// The resized copy when there is one (none is made when the original is
// already smaller), as an address on this site.
export function image(ref: Ref<Media>, size: Size): { src: string | undefined; alt: string } {
  const media = related(ref);
  const url = media?.sizes?.[size]?.url ?? media?.url ?? undefined;
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  return {
    src: origin && url?.startsWith(origin + "/") ? url.slice(origin.length) : url,
    alt: media?.alt ?? "",
  };
}

export const lines = (text: string | null | undefined): string[] =>
  (text ?? "").split("\n").map((line) => line.trim()).filter(Boolean);

export const options = (rows: { label: string }[] | null | undefined) =>
  (rows ?? []).map(({ label }) => ({ value: toId(label), label }));

type CmsSection = {
  id?: string | null;
  heading?: string | null;
  body?: unknown;
  images?: { layout?: string | null; items?: { image: Ref<Media> }[] | null };
};

const IMAGE_COUNT: Record<string, number> = { single: 1, "pair-wide": 2, "pair-equal": 2 };

function sections(rows: CmsSection[] | null | undefined) {
  const used = new Set<string>();
  return (rows ?? []).map((row, i) => {
    // Anchor ids come from the heading; a repeated heading gets a number.
    const base = toId(row.heading) || `section-${i + 1}`;
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);

    const layout = row.images?.layout ?? "none";
    const pictures = (row.images?.items ?? []).map((item) => image(item.image, layout === "single" ? "hero" : "card"));
    const hasPictures = IMAGE_COUNT[layout] && pictures.filter((p) => p.src).length >= IMAGE_COUNT[layout];

    return {
      id,
      heading: row.heading || undefined,
      blocks: readBlocks(row.body),
      images: hasPictures ? { layout, items: pictures } : undefined,
    };
  });
}

type Seo = { metaTitle?: string | null; metaDescription?: string | null; ogImage?: Ref<Media> } | undefined;

const seo = (group: Seo, fallbackImage: string | undefined) => ({
  title: group?.metaTitle || undefined,
  description: group?.metaDescription || undefined,
  image: image(group?.ogImage, "hero").src ?? fallbackImage,
});

export function toProject(doc: Project) {
  const location = related<Location>(doc.location);
  const costRange = related(doc.costRange);
  const card = image(doc.cardImage, "card");
  const hero = related(doc.heroImage) ? image(doc.heroImage, "hero") : image(doc.cardImage, "hero");
  const pin = (at?: { x?: number | null; y?: number | null }) =>
    typeof at?.x === "number" && typeof at?.y === "number" ? { x: at.x, y: at.y } : null;

  // The map component needs a desktop position; without one there is no pin.
  const desktop = doc.mapPin?.showOnMap ? pin(doc.mapPin.lg) : null;

  return {
    id: String(doc.id),
    slug: doc.slug,
    title: doc.title,
    description: doc.shortDescription ?? "",
    location: location?.name ?? "",
    locationValue: location?.slug ?? "",
    tag: doc.tag ?? "",
    type: doc.type,
    costRange: toId(costRange?.label),
    image: card.src,
    imageAlt: card.alt,
    pin: desktop ? { lg: desktop, md: pin(doc.mapPin?.md) ?? desktop, base: pin(doc.mapPin?.base) } : null,
    href: `/projects/${doc.slug}`,
    featured: Boolean(doc.featuredOnHome),
    category: doc.category ?? "",
    address: doc.address ?? "",
    intro: doc.intro ?? "",
    heroImage: hero.src,
    heroImageAlt: hero.alt,
    amenities: (doc.amenities ?? []).map(({ label }) => label),
    sections: sections(doc.sections),
    seo: seo(doc.seo, hero.src),
  };
}

export function toPost(doc: Post) {
  const category = related<PostCategory>(doc.category);
  const author = related<Author>(doc.author);
  const card = image(doc.cardImage, "card");
  const hero = related(doc.heroImage) ? image(doc.heroImage, "hero") : image(doc.cardImage, "hero");

  return {
    id: String(doc.id),
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt ?? "",
    category: category?.name ?? "",
    filterTags: category ? [category.filterGroup] : [],
    date: doc.publishedAt ?? doc.createdAt,
    image: card.src,
    imageAlt: card.alt,
    featured: Boolean(doc.featured),
    href: `/news/${doc.slug}`,
    intro: doc.intro ?? "",
    author: { name: author?.name ?? "Pinnacle", avatar: image(author?.avatar, "thumbnail").src },
    heroImage: hero.src,
    heroImageAlt: hero.alt,
    sections: sections(doc.sections),
    seo: seo(doc.seo, hero.src),
  };
}

export function toService(doc: Service) {
  const hero = image(doc.hero?.image, "hero");
  return {
    slug: doc.slug,
    title: doc.title,
    ctaLabel: doc.ctaLabel || "Schedule a Call",
    intro: doc.intro ?? "",
    hero: { title: lines(doc.hero?.title), description: doc.hero?.description ?? "", images: [hero] },
    homeTabLabel: doc.homeTabLabel || doc.title,
    subServices: (doc.subServices ?? []).map((part, i) => {
      const picture = image(part.image, "hero");
      const cardPicture = related(part.homeCardImage) ? image(part.homeCardImage, "card") : image(part.image, "card");
      return {
        id: part.id ?? String(i),
        title: part.title,
        description: part.description,
        image: picture.src,
        imageAlt: picture.alt,
        card: {
          id: part.id ?? String(i),
          title: part.homeCardTitle || part.title,
          description: part.homeCardDescription || part.description,
          image: cardPicture.src,
          imageAlt: cardPicture.alt,
          href: `/services/${doc.slug}`,
        },
      };
    }),
    seo: seo(doc.seo, hero.src),
  };
}
