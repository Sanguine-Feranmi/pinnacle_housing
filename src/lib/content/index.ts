import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload, type CollectionSlug, type Payload } from "payload";
import config from "@/payload/payload.config";
import { readBlocks, toId } from "@/lib/richtext/readLexical";
import type { PageContent } from "./types";
import { image, lines, options, toPost, toProject, toService } from "./map";

import * as about from "@/data/about";
import { posts } from "@/data/blog";
import * as form from "@/data/formOptions";
import * as home from "@/data/homepage";
import { privacyPolicy } from "@/data/legal/privacyPolicy";
import { terms } from "@/data/legal/terms";
import { notFound } from "@/data/notFound";
import { blogPage, contactPage, homeSections, projectsPage } from "@/data/pages";
import * as projectData from "@/data/projects";
import { services } from "@/data/services";
import * as site from "@/data/site";

// Everything the public website shows comes through getContent(key).
//
// Each entry is read from the admin's database and cached until someone saves
// a change there (the hooks in payload/hooks/revalidate.ts clear the tags
// below). While a collection is empty or a page has never been saved, the
// built-in content in src/data is shown instead, so a section never goes
// blank before it has been filled in.

type Source = {
  tags: string[];
  // Returns null when there is nothing in the admin yet.
  load: (payload: Payload) => Promise<unknown>;
  fallback: () => unknown;
};

async function isEmpty(payload: Payload, collection: CollectionSlug) {
  return (await payload.count({ collection })).totalDocs === 0;
}

const published = { _status: { equals: "published" } } as const;

// A global that was never saved has no updatedAt.
const saved = <T extends { updatedAt?: string | null }>(doc: T): T | null => (doc.updatedAt ? doc : null);

const SOCIALS = [
  { id: "facebook", key: "facebook", label: "Facebook" },
  { id: "linkedin", key: "linkedin", label: "LinkedIn" },
  { id: "twitter", key: "x", label: "Twitter" },
  { id: "youtube", key: "youtube", label: "YouTube" },
  { id: "instagram", key: "instagram", label: "Instagram" },
] as const;

const fallbackServices = () =>
  home.serviceTabs.map((tab) => {
    const cards = home.servicesByCategory[tab.value as keyof typeof home.servicesByCategory];
    const slug = cards[0].href.split("/").pop() as keyof typeof services;
    const service = services[slug];
    return {
      ...service,
      homeTabLabel: tab.label,
      subServices: service.subServices.map((part, i) => ({ ...part, card: cards[i] })),
    };
  });

const copyright = (template: string) => template.replace("{year}", String(new Date().getUTCFullYear()));

const SOURCES: Record<keyof PageContent, Source> = {
  projects: {
    tags: ["projects", "locations", "costRanges", "media"],
    load: async (payload) => {
      if (await isEmpty(payload, "projects")) return null;
      const { docs } = await payload.find({
        collection: "projects",
        where: published,
        sort: "_order",
        pagination: false,
        depth: 2,
      });
      return docs.map(toProject);
    },
    fallback: () => {
      const featured = new Set(home.projects.map(({ href }) => href));
      return projectData.projects.map((project) => {
        const href = `/projects/${project.slug}`;
        return { ...project, href, featured: featured.has(href) };
      });
    },
  },

  projectFilters: {
    tags: ["locations", "costRanges"],
    load: async (payload) => {
      const [locations, costs] = await Promise.all([
        payload.find({ collection: "locations", sort: "_order", pagination: false }),
        payload.find({ collection: "costRanges", sort: "_order", pagination: false }),
      ]);
      if (!locations.totalDocs && !costs.totalDocs) return null;
      return {
        locations: locations.docs.map(({ slug, name }) => ({ value: slug, label: name })),
        types: projectData.types,
        costRanges: costs.docs.map(({ label }) => ({ value: toId(label), label })),
      };
    },
    fallback: () => ({
      locations: projectData.locations,
      types: projectData.types,
      costRanges: projectData.costRanges,
    }),
  },

  posts: {
    tags: ["posts", "postCategories", "authors", "media"],
    load: async (payload) => {
      if (await isEmpty(payload, "posts")) return null;
      const { docs } = await payload.find({
        collection: "posts",
        where: published,
        sort: "-publishedAt",
        pagination: false,
        depth: 2,
      });
      return docs.map(toPost);
    },
    fallback: () => posts,
  },

  services: {
    tags: ["services", "media"],
    load: async (payload) => {
      if (await isEmpty(payload, "services")) return null;
      const { docs } = await payload.find({
        collection: "services",
        where: published,
        sort: "_order",
        pagination: false,
        depth: 1,
      });
      return docs.map(toService);
    },
    fallback: fallbackServices,
  },

  testimonials: {
    tags: ["testimonials", "media"],
    load: async (payload) => {
      if (await isEmpty(payload, "testimonials")) return null;
      const { docs } = await payload.find({ collection: "testimonials", sort: "_order", pagination: false, depth: 1 });
      return docs.map((doc) => ({
        id: String(doc.id),
        quote: doc.quote,
        name: doc.name,
        role: doc.role,
        company: doc.company,
        avatar: image(doc.avatar, "thumbnail").src,
        desktopOnly: Boolean(doc.desktopOnly),
        onHome: Boolean(doc.showOnHome),
        onAbout: Boolean(doc.showOnAbout),
      }));
    },
    fallback: () => home.testimonials.map((item) => ({ ...item, onHome: true, onAbout: true })),
  },

  team: {
    tags: ["team", "media"],
    load: async (payload) => {
      if (await isEmpty(payload, "teamMembers")) return null;
      const { docs } = await payload.find({ collection: "teamMembers", sort: "_order", pagination: false, depth: 1 });
      return docs.map((doc) => ({
        id: String(doc.id),
        name: doc.name,
        role: doc.role,
        bio: doc.bio ?? "",
        photo: image(doc.photo, "card").src,
      }));
    },
    fallback: () => about.team.members,
  },

  faqs: {
    tags: ["faqs"],
    load: async (payload) => {
      if (await isEmpty(payload, "faqs")) return null;
      const { docs } = await payload.find({ collection: "faqs", sort: "_order", pagination: false });
      return docs.map(({ id, question, answer }) => ({ id: String(id), question, answer }));
    },
    fallback: () => home.faqs,
  },

  home: {
    tags: ["home", "media"],
    load: async (payload) => {
      const doc = saved(await payload.findGlobal({ slug: "homePage", depth: 1 }));
      if (!doc) return null;
      const hero = image(doc.hero.image, "hero");
      const [first, second] = doc.aboutBanner.decorativeImages ?? [];
      return {
        hero: {
          title: lines(doc.hero.title),
          description: doc.hero.description,
          primaryCta: doc.hero.primaryCta,
          secondaryCta: doc.hero.secondaryCta,
          image: hero.src,
          imageAlt: hero.alt,
          reviews: (doc.hero.floatingReviews ?? []).map((review, i) => ({
            id: review.id ?? String(i),
            avatar: image(review.avatar, "thumbnail").src,
            avatarAlt: review.name,
            rating: review.rating ?? 5,
            quote: review.text,
            name: review.name,
            role: review.role,
          })),
        },
        aboutBanner: {
          titleStart: doc.aboutBanner.titleStart,
          titleEnd: doc.aboutBanner.titleEnd,
          description: doc.aboutBanner.description,
          cta: doc.aboutBanner.cta,
          interiorImage1: image(first?.image, "card").src,
          interiorImage2: image(second?.image, "card").src,
        },
        rating: {
          avatars: (doc.ratingSummary.avatars ?? []).map((row) => image(row.image, "thumbnail").src).filter(Boolean),
          rating: doc.ratingSummary.score,
          label: `${doc.ratingSummary.score}/${doc.ratingSummary.outOf ?? 5} ${doc.ratingSummary.label}`,
        },
        sections: {
          projects: doc.featuredProjectsSection,
          services: doc.servicesSection,
          testimonials: doc.testimonialsSection,
          news: doc.latestNewsSection,
          faq: doc.faqSection,
        },
        ctaBanner: doc.ctaBanner,
      };
    },
    fallback: () => ({
      hero: home.hero,
      aboutBanner: home.aboutBanner,
      rating: home.ratingSummary,
      sections: homeSections,
      ctaBanner: home.ctaBanner,
    }),
  },

  about: {
    tags: ["about", "media"],
    load: async (payload) => {
      const doc = saved(await payload.findGlobal({ slug: "aboutPage", depth: 1 }));
      if (!doc) return null;
      const { founderQuote } = doc.story;
      return {
        hero: {
          title: lines(doc.hero.title),
          description: doc.hero.description,
          images: (doc.hero.images ?? []).map((row) => image(row.image, "hero")),
        },
        story: {
          title: lines(doc.story.title),
          blocks: readBlocks(doc.story.paragraphs),
          quote: {
            text: founderQuote.text,
            name: founderQuote.name,
            role: founderQuote.role,
            avatar: image(founderQuote.avatar, "thumbnail").src,
          },
          valuesIntro: doc.story.valuesIntro,
          values: doc.story.values ?? [],
        },
        achievements: {
          title: doc.achievements.title,
          description: doc.achievements.description,
          stats: doc.achievements.stats ?? [],
          awards: doc.achievements.awards ?? [],
        },
        team: { title: doc.team.title, description: doc.team.description },
      };
    },
    fallback: () => ({
      hero: about.hero,
      story: {
        ...about.story,
        blocks: about.story.paragraphs.map((text) => ({ type: "p", children: [{ type: "text", text }] })),
      },
      achievements: about.achievements,
      team: { title: about.team.title, description: about.team.description },
    }),
  },

  projectsPage: {
    tags: ["projectsPage", "media"],
    load: async (payload) => {
      const doc = saved(await payload.findGlobal({ slug: "projectsPage", depth: 1 }));
      if (!doc) return null;
      return { mapImage: image(doc.mapImage, "hero"), title: doc.sectionTitle, description: doc.sectionDescription };
    },
    fallback: () => projectsPage,
  },

  blogPage: {
    tags: ["blogPage"],
    load: async (payload) => {
      const doc = saved(await payload.findGlobal({ slug: "blogPage" }));
      if (!doc) return null;
      return { title: doc.heroTitle, description: doc.heroDescription, listingTitle: doc.listingTitle };
    },
    fallback: () => blogPage,
  },

  contactPage: {
    tags: ["contactPage", "media"],
    load: async (payload) => {
      const doc = saved(await payload.findGlobal({ slug: "contactPage", depth: 1 }));
      if (!doc) return null;
      return { title: lines(doc.hero.title), description: doc.hero.description, images: [image(doc.hero.image, "hero")] };
    },
    fallback: () => contactPage,
  },

  notFoundPage: {
    tags: ["notFoundPage"],
    load: async (payload) => {
      const doc = saved(await payload.findGlobal({ slug: "notFoundPage" }));
      if (!doc) return null;
      return { code: doc.code, title: doc.title, ctaLabel: doc.ctaLabel, ctaHref: doc.ctaHref };
    },
    fallback: () => notFound,
  },

  privacy: {
    tags: ["legal"],
    load: async (payload) => {
      const doc = saved(await payload.findGlobal({ slug: "legalPrivacy" }));
      return doc && { title: doc.title, lastUpdated: doc.lastUpdated, blocks: readBlocks(doc.body) };
    },
    fallback: () => privacyPolicy,
  },

  terms: {
    tags: ["legal"],
    load: async (payload) => {
      const doc = saved(await payload.findGlobal({ slug: "legalTerms" }));
      return doc && { title: doc.title, lastUpdated: doc.lastUpdated, blocks: readBlocks(doc.body) };
    },
    fallback: () => terms,
  },

  settings: {
    tags: ["settings"],
    load: async (payload) => {
      const doc = saved(await payload.findGlobal({ slug: "siteSettings", depth: 0 }));
      if (!doc) return null;
      const { contact } = doc;
      const budgets = options(doc.inquiryForm?.budgets);
      const locations = options(doc.inquiryForm?.locations);
      return {
        contact: { email: contact.email, phone: contact.phone, phoneTel: contact.phoneE164, address: contact.address },
        mapsUrl:
          contact.mapsUrl ||
          `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`,
        socials: SOCIALS.flatMap(({ id, key, label }) => {
          const href = doc.socials?.[key];
          return href ? [{ id, label, href }] : [];
        }),
        // The form requires both answers, so they can never be left without choices.
        budgets: budgets.length ? budgets : form.budgets,
        locations: locations.length ? locations : form.locations,
        copyright: copyright(doc.footerCopyrightTemplate || home.footerCopyright),
      };
    },
    fallback: () => ({
      contact: site.contact,
      mapsUrl: site.mapsUrl,
      socials: site.socials,
      budgets: form.budgets,
      locations: form.locations,
      copyright: copyright(home.footerCopyright),
    }),
  },
};

// How long built-in content is shown before looking again for content that was
// added without going through the admin (the seed script, for example).
const SOON = { stale: 60, revalidate: 60, expire: 3600 };

async function readFromAdmin(key: keyof PageContent): Promise<unknown> {
  "use cache";
  cacheTag(...SOURCES[key].tags);
  const content = await SOURCES[key].load(await getPayload({ config }));
  if (content === null) {
    cacheLife(SOON);
    return SOURCES[key].fallback();
  }
  cacheLife("hours");
  return content;
}

async function readBuiltIn(key: keyof PageContent): Promise<unknown> {
  "use cache";
  cacheTag(...SOURCES[key].tags);
  cacheLife(SOON);
  return SOURCES[key].fallback();
}

export async function getContent<K extends keyof PageContent>(key: K): Promise<PageContent[K]> {
  try {
    return (await readFromAdmin(key)) as PageContent[K];
  } catch (error) {
    // The database can't be reached and nothing is cached yet. Showing the
    // built-in content beats an error page; it tries again within a minute.
    console.error(`Could not load "${key}" from the admin database:`, error instanceof Error ? error.message : error);
    return (await readBuiltIn(key)) as PageContent[K];
  }
}

// The newest saved version, published or not. Only called in preview mode,
// which app/(frontend)/preview/route.ts turns on for signed-in staff.
export async function getDraft<K extends "projects" | "posts" | "services">(
  collection: K,
  slug: string
): Promise<PageContent[K][number] | null> {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection,
    draft: true,
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  });
  if (!docs[0]) return null;
  const convert = { projects: toProject, posts: toPost, services: toService }[collection] as (doc: unknown) => unknown;
  return convert(docs[0]) as PageContent[K][number];
}
