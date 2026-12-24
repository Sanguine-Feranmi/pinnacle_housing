// Idempotent seed script: imports all current placeholder content from
// src/data/* into Payload (Postgres). Safe to re-run — every doc is
// upserted by a stable key (slug, title, or unique field) rather than
// blindly created.
//
// Usage: npm run seed  (refuses to run in production unless --force)

import { readFile } from "node:fs/promises";
import path from "node:path";
import { getPayload } from "payload";
import config from "@/payload/payload.config";
import { paragraph, heading, list, lexicalDoc } from "@/lib/richtext/buildLexical.js";

import { hero as aboutHero, story, achievements, team } from "@/data/about";
import { categoryFilterMap, posts as blogPosts } from "@/data/blog";
import { budgets as formBudgets } from "@/data/formOptions";
import {
  hero as homeHero,
  aboutBanner,
  ratingSummary,
  faqs as homeFaqs,
  footerColumns,
} from "@/data/homepage";
import { notFound } from "@/data/notFound";
import { locations as projectLocations, costRanges as projectCostRanges, projects as allProjects } from "@/data/projects";
import { services as allServices } from "@/data/services";
import { contact, socials } from "@/data/site";
import { privacyPolicy } from "@/data/legal/privacyPolicy";
import { terms } from "@/data/legal/terms";

if (process.env.NODE_ENV === "production" && !process.argv.includes("--force")) {
  console.error("Refusing to seed in production without --force");
  process.exit(1);
}

const SERVICE_HOME_TAB: Record<string, string> = {
  "residential-construction": "Residential",
  "commercial-construction": "Commercial",
  "property-management": "Property Management",
  "development-services": "Development",
};

// Projects whose cards appear in the homepage Featured Projects carousel
// (the other placeholder entries in data/homepage.js link to /projects,
// not a real slug, so they aren't real "featured" docs).
const FEATURED_PROJECT_SLUGS = [
  "the-grand-estate",
  "the-business-hub",
  "the-village",
  "the-grand-estate-ii",
  "the-business-hub-ii",
  "the-village-commons",
];

const COST_RANGE_BOUNDS: Record<string, { min: number; max?: number }> = {
  "under-500k": { min: 0, max: 500_000 },
  "500k-1m": { min: 500_000, max: 1_000_000 },
  "over-1m": { min: 1_000_000 },
};

const realUrl = (href?: string): string | undefined => (href && /^https?:\/\//i.test(href) ? href : undefined);

type ProjectSection = {
  heading?: string;
  paragraphs?: string[];
  list?: { ordered: boolean; items: string[] };
  images?: { layout: string; items: Array<{ src: string; alt: string }> };
};

async function main() {
  const payload = await getPayload({ config });
  const mediaCache = new Map<string, number>();

  async function upsertByField(collection: string, field: string, value: unknown, data: Record<string, unknown>): Promise<{ id: number }> {
    const existing = await payload.find({
      collection: collection as never,
      where: { [field]: { equals: value } },
      limit: 1,
      overrideAccess: true,
    });
    const current = existing.docs[0] as { id: number } | undefined;
    if (current) {
      return payload.update({
        collection: collection as never,
        id: current.id,
        data: data as never,
        overrideAccess: true,
      });
    }
    return payload.create({ collection: collection as never, data: data as never, overrideAccess: true });
  }

  async function getOrCreateMedia(url: string, alt: string): Promise<number> {
    if (mediaCache.has(url)) return mediaCache.get(url)!;

    const existing = await payload.find({
      collection: "media",
      where: { alt: { equals: alt } },
      limit: 1,
      overrideAccess: true,
    });
    if (existing.docs[0]) {
      mediaCache.set(url, existing.docs[0].id);
      return existing.docs[0].id;
    }

    let fileData: Buffer;
    let mimetype: string;
    if (url.startsWith("/")) {
      // Site-relative path: the file lives in public/.
      fileData = await readFile(path.join(process.cwd(), "public", url));
      mimetype = /\.jpe?g$/i.test(url) ? "image/jpeg" : "image/png";
    } else {
      // placehold.co defaults to SVG when no format is given, which the
      // Media collection rejects (SVGs can carry scripts); ask it for a
      // PNG instead of loosening that restriction.
      let fetchUrl = url;
      if (url.includes("placehold.co") && !/\/(png|jpe?g|webp|avif|gif)(\?|$)/i.test(url)) {
        const [base, query] = url.split("?");
        fetchUrl = query ? `${base}/png?${query}` : `${base}/png`;
      }
      const res = await fetch(fetchUrl);
      fileData = Buffer.from(await res.arrayBuffer());
      mimetype = res.headers.get("content-type") ?? "image/png";
    }
    const name = url.split("/").pop()?.split("?")[0] || "placeholder.png";

    const doc = await payload.create({
      collection: "media",
      data: { alt },
      file: {
        data: fileData,
        mimetype,
        name,
        size: fileData.byteLength,
      },
      overrideAccess: true,
    });
    mediaCache.set(url, doc.id);
    return doc.id;
  }

  // --- 1. First admin user ------------------------------------------------
  const { totalDocs: userCount } = await payload.find({ collection: "users", limit: 0, pagination: false });
  if (userCount === 0) {
    const email = process.env.SEED_ADMIN_EMAIL;
    const password = process.env.SEED_ADMIN_PASSWORD;
    if (!email || !password) {
      throw new Error("SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD must be set to create the first admin user.");
    }
    await payload.create({
      collection: "users",
      data: { name: "Admin", email, password, role: "admin" },
      overrideAccess: true,
    });
    console.log(`Created first admin user: ${email}`);
  } else {
    console.log(`Users already exist (${userCount}), skipping admin creation.`);
  }

  // --- 2. Locations --------------------------------------------------------
  const locationIds = new Map<string, number>();
  for (const [i, loc] of projectLocations.entries()) {
    const doc = await upsertByField("locations", "slug", loc.value, {
      name: loc.label,
      slug: loc.value,
      order: i,
    });
    locationIds.set(loc.value, doc.id);
  }
  console.log(`Upserted ${projectLocations.length} locations.`);

  // --- 3. Cost ranges --------------------------------------------------------
  const costRangeIds = new Map<string, number>();
  for (const [i, cost] of projectCostRanges.entries()) {
    const bounds = COST_RANGE_BOUNDS[cost.value] ?? { min: 0 };
    const doc = await upsertByField("costRanges", "label", cost.label, {
      label: cost.label,
      min: bounds.min,
      max: bounds.max,
      order: i,
    });
    costRangeIds.set(cost.value, doc.id);
  }
  console.log(`Upserted ${projectCostRanges.length} cost ranges.`);

  // --- 4. Post categories ----------------------------------------------------
  const categoryLabels = [...new Set(blogPosts.map((p) => p.category))];
  const categoryIds = new Map<string, number>();
  for (const label of categoryLabels) {
    const filterGroup = (categoryFilterMap as Record<string, string[]>)[label]?.[0] ?? "home-design";
    const slug = label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const doc = await upsertByField("postCategories", "slug", slug, { name: label, slug, filterGroup });
    categoryIds.set(label, doc.id);
  }
  console.log(`Upserted ${categoryLabels.length} post categories.`);

  // --- 5. Default author -----------------------------------------------------
  const defaultAuthorAvatar = await getOrCreateMedia(
    "https://placehold.co/64x64/1A1A1A/FFFFFF?text=M",
    "Mira avatar"
  );
  const defaultAuthor = await upsertByField("authors", "name", "Mira", {
    name: "Mira",
    avatar: defaultAuthorAvatar,
  });

  // --- 6. Services -----------------------------------------------------------
  for (const [i, [slug, service]] of Object.entries(allServices).map((entry, i) => [i, entry] as const)) {
    const heroImage = await getOrCreateMedia(service.hero.images[0].src, service.hero.images[0].alt);
    const subServices = [];
    for (const sub of service.subServices) {
      const image = await getOrCreateMedia(sub.image, sub.imageAlt);
      subServices.push({
        title: sub.title,
        description: sub.description,
        image,
        homeCardDescription: sub.description,
      });
    }

    await upsertByField("services", "slug", slug, {
      title: service.title,
      slug,
      order: i,
      hero: {
        title: service.hero.title.join(" "),
        description: service.hero.description,
        image: heroImage,
      },
      ctaLabel: service.ctaLabel,
      intro: service.intro,
      subServices,
      homeTabLabel: SERVICE_HOME_TAB[slug] ?? service.title,
      _status: "published",
    });
  }
  console.log(`Upserted ${Object.keys(allServices).length} services.`);

  // --- 7. Projects -------------------------------------------------------------
  for (const [i, project] of allProjects.entries()) {
    const cardImage = await getOrCreateMedia(project.image, project.imageAlt);
    const heroImage = await getOrCreateMedia(project.heroImage, project.heroImageAlt);

    const sections = [];
    for (const section of project.sections as ProjectSection[]) {
      const bodyChildren = [];
      for (const text of section.paragraphs ?? []) bodyChildren.push(paragraph(text));
      if (section.list) bodyChildren.push(list(section.list.items, section.list.ordered));

      let images: { layout: string; items: Array<{ image: number }> } = { layout: "none", items: [] };
      if (section.images) {
        const items = [];
        for (const img of section.images.items) {
          items.push({ image: await getOrCreateMedia(img.src, img.alt) });
        }
        images = { layout: section.images.layout, items };
      }

      sections.push({
        heading: section.heading ?? "Overview",
        body: lexicalDoc(bodyChildren),
        images,
      });
    }

    await upsertByField("projects", "slug", project.slug, {
      title: project.title,
      slug: project.slug,
      shortDescription: project.description.slice(0, 200),
      intro: project.intro,
      category: project.category,
      type: project.type,
      location: locationIds.get(project.locationValue),
      costRange: costRangeIds.get(project.costRange),
      address: project.address,
      tag: project.tag,
      cardImage,
      heroImage,
      amenities: project.amenities.map((label: string) => ({ label })),
      sections,
      featuredOnHome: FEATURED_PROJECT_SLUGS.includes(project.slug),
      order: i,
      mapPin: project.pin
        ? {
            showOnMap: true,
            lg: project.pin.lg ?? {},
            md: project.pin.md ?? {},
            base: project.pin.base ?? {},
          }
        : { showOnMap: false },
      _status: "published",
    });
  }
  console.log(`Upserted ${allProjects.length} projects.`);

  // --- 8. Posts ------------------------------------------------------------------
  for (const post of blogPosts) {
    const cardImage = await getOrCreateMedia(post.image, post.imageAlt);
    const heroImage = await getOrCreateMedia(post.heroImage, post.heroImageAlt);

    const sections = post.sections.map((section: { heading?: string; paragraphs?: string[]; list?: { ordered: boolean; items: string[] } }) => {
      const bodyChildren = [];
      for (const text of section.paragraphs ?? []) bodyChildren.push(paragraph(text));
      if (section.list) bodyChildren.push(list(section.list.items, section.list.ordered));
      return { heading: section.heading, body: lexicalDoc(bodyChildren) };
    });

    await upsertByField("posts", "slug", post.slug, {
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt.slice(0, 300),
      intro: post.intro,
      category: categoryIds.get(post.category),
      author: defaultAuthor.id,
      publishedAt: new Date(post.date).toISOString(),
      cardImage,
      heroImage,
      featured: post.featured,
      sections,
      _status: "published",
    });
  }
  console.log(`Upserted ${blogPosts.length} posts.`);

  // --- 9. Testimonials -------------------------------------------------------------
  const { testimonials: homeTestimonials } = await import("@/data/homepage");
  for (const [i, t] of homeTestimonials.entries()) {
    const avatar = await getOrCreateMedia(t.avatar, `${t.name} avatar`);
    await upsertByField("testimonials", "name", t.name, {
      quote: t.quote,
      name: t.name,
      role: t.role,
      company: t.company,
      avatar,
      order: i,
      showOnHome: true,
      showOnAbout: true,
    });
  }
  console.log(`Upserted ${homeTestimonials.length} testimonials.`);

  // --- 10. Team members --------------------------------------------------------------
  for (const [i, member] of team.members.entries()) {
    const photo = await getOrCreateMedia(member.photo, `${member.name} photo`);
    await upsertByField("teamMembers", "name", member.name, {
      name: member.name,
      role: member.role,
      bio: member.bio,
      photo,
      order: i,
    });
  }
  console.log(`Upserted ${team.members.length} team members.`);

  // --- 11. FAQs ------------------------------------------------------------------------
  for (const [i, faq] of homeFaqs.entries()) {
    await upsertByField("faqs", "question", faq.question, {
      question: faq.question,
      answer: faq.answer,
      order: i,
    });
  }
  console.log(`Upserted ${homeFaqs.length} FAQs.`);

  // --- 12. Site settings global ---------------------------------------------------------
  await payload.updateGlobal({
    slug: "siteSettings",
    data: {
      contact: {
        email: contact.email,
        phone: contact.phone,
        phoneE164: contact.phoneTel,
        address: contact.address,
      },
      // src/data/site.js's hrefs are inert "#" placeholders for front-end
      // rendering, not real URLs; the global's validation rejects "#", so
      // only pass through hrefs that look like a real link.
      socials: {
        facebook: realUrl(socials.find((s) => s.id === "facebook")?.href),
        x: realUrl(socials.find((s) => s.id === "twitter")?.href),
        linkedin: realUrl(socials.find((s) => s.id === "linkedin")?.href),
        instagram: realUrl(socials.find((s) => s.id === "instagram")?.href),
        youtube: realUrl(socials.find((s) => s.id === "youtube")?.href),
      },
      inquiryRecipients: process.env.SEED_ADMIN_EMAIL ? [{ email: process.env.SEED_ADMIN_EMAIL }] : [],
      inquiryForm: {
        budgets: formBudgets.map((b: { label: string }) => ({ label: b.label })),
      },
      footerCopyrightTemplate: "@{year} Pinnacle. All Rights Reserved.",
    },
    overrideAccess: true,
  });

  // --- 13. Home page global ---------------------------------------------------------------
  const heroImage = await getOrCreateMedia(homeHero.image, homeHero.imageAlt);
  const floatingReviews = [];
  for (const review of homeHero.reviews.slice(0, 2)) {
    const avatar = await getOrCreateMedia(review.avatar, review.avatarAlt);
    floatingReviews.push({ avatar, rating: review.rating, text: review.quote, name: review.name, role: review.role });
  }
  const aboutBannerImages = [];
  for (const src of [aboutBanner.interiorImage1, aboutBanner.interiorImage2]) {
    aboutBannerImages.push({ image: await getOrCreateMedia(src, "Interior") });
  }
  const ratingAvatars = [];
  for (const src of ratingSummary.avatars) {
    ratingAvatars.push({ image: await getOrCreateMedia(src, "Professional avatar") });
  }

  await payload.updateGlobal({
    slug: "homePage",
    data: {
      hero: {
        title: homeHero.title.join(" "),
        description: homeHero.description,
        primaryCta: { label: "Schedule a Call", href: "/contact#inquiry" },
        secondaryCta: { label: "View Our Projects", href: "/projects" },
        image: heroImage,
        floatingReviews,
      },
      aboutBanner: {
        titleStart: "We're",
        titleEnd: "building communities.",
        description: aboutBanner.description,
        cta: { label: aboutBanner.cta, href: "/about" },
        decorativeImages: aboutBannerImages,
      },
      ratingSummary: {
        score: 4.3,
        outOf: 5,
        label: "Rated by 300+ Professionals",
        avatars: ratingAvatars,
      },
      featuredProjectsSection: {
        title: "Featured Projects",
        description:
          "we've built a reputation for delivering exceptional results and exceeding our clients' expectations. From luxurious residential homes to state-of-the-art commercial properties, our team of experts is dedicated to bringing your vision to life.",
      },
      servicesSection: {
        title: "Quality service you get",
        description:
          "At Pinnacle, we offer a wide range of services to cater to your unique needs. From residential construction to commercial development, we've got you covered.",
      },
      testimonialsSection: {
        title: "What Our Clients Say",
        description:
          "At Pinnacle, we're not just building structures - we're building relationships. Here's what some of our satisfied clients have to say about their experience with us.",
      },
      latestNewsSection: {
        title: "Latest News",
        description:
          "We've built a reputation for delivering exceptional results and exceeding our clients' expectations. From luxurious residential homes to state-of-the-art commercial properties, our team of experts is dedicated to bringing your vision to life.",
      },
      faqSection: {
        title: "Frequently Asked Questions",
      },
      ctaBanner: {
        titleLine1: "Let's Build Something",
        titleLine2: "Extraordinary Together",
        cta: { label: "View our projects", href: "/projects" },
      },
    },
    overrideAccess: true,
  });

  // --- 14. About page global ------------------------------------------------------------------
  const aboutHeroImages = [];
  for (const img of aboutHero.images) aboutHeroImages.push({ image: await getOrCreateMedia(img.src, img.alt) });
  const founderAvatar = await getOrCreateMedia(story.quote.avatar, `${story.quote.name} avatar`);

  await payload.updateGlobal({
    slug: "aboutPage",
    data: {
      hero: {
        title: aboutHero.title.join(" "),
        description: aboutHero.description,
        images: aboutHeroImages,
      },
      story: {
        paragraphs: lexicalDoc(story.paragraphs.map((text: string) => paragraph(text))),
        founderQuote: {
          text: story.quote.text,
          name: story.quote.name,
          role: story.quote.role,
          avatar: founderAvatar,
        },
        valuesIntro: story.valuesIntro,
        values: story.values,
      },
      achievements: {
        title: achievements.title,
        description: achievements.description,
        stats: achievements.stats,
        awards: achievements.awards,
      },
      team: {
        title: team.title,
        description: team.description,
      },
    },
    overrideAccess: true,
  });

  // --- 15. Projects / Blog / Contact page globals -----------------------------------------------
  const mapImage = await getOrCreateMedia(
    "https://placehold.co/1400x900/0A0A0A/FF5A00?text=Map",
    "Map of Pinnacle project locations"
  );
  await payload.updateGlobal({
    slug: "projectsPage",
    data: {
      mapImage,
      sectionTitle: "Our Exceptional Projects",
      sectionDescription: "Explore Pinnacle's portfolio of residential, commercial and mixed-use developments.",
    },
    overrideAccess: true,
  });

  await payload.updateGlobal({
    slug: "blogPage",
    data: {
      heroTitle: "News",
      heroDescription: "Insights, tips and trends in the construction and real estate industries from the Pinnacle team.",
      listingTitle: "All Articles",
    },
    overrideAccess: true,
  });

  const contactHeroImage = await getOrCreateMedia(
    "https://placehold.co/1200x545/0A0A0A/FF5A00?text=Patio+Lounge",
    "Outdoor lounge designed by Pinnacle"
  );
  await payload.updateGlobal({
    slug: "contactPage",
    data: {
      hero: {
        title: "Contact Us",
        description:
          "We value your feedback and would love to hear from you. Whether you have a question, a comment, or a suggestion, we're here to listen and help in any way we can.",
        image: contactHeroImage,
      },
    },
    overrideAccess: true,
  });

  // --- 16. Legal pages --------------------------------------------------------------------------
  const privacyBlocks = [];
  for (const block of privacyPolicy.blocks) {
    if (block.type === "p" && block.children) {
      privacyBlocks.push(
        paragraph(
          block.children.map((child: { type: string; text: string; href?: string; external?: boolean }) =>
            child.type === "link" ? { text: child.text, href: child.href, external: child.external } : child.text
          )
        )
      );
    } else if (block.type === "p") {
      privacyBlocks.push(paragraph(block.text));
    } else if (["h2", "h3", "h4"].includes(block.type)) {
      privacyBlocks.push(heading(block.type as "h2" | "h3" | "h4", block.text, block.id));
    }
  }

  await payload.updateGlobal({
    slug: "legalPrivacy",
    data: {
      title: privacyPolicy.title,
      lastUpdated: new Date(privacyPolicy.lastUpdated).toISOString(),
      body: lexicalDoc(privacyBlocks),
    },
    overrideAccess: true,
  });

  await payload.updateGlobal({
    slug: "legalTerms",
    data: {
      title: terms.title,
      lastUpdated: new Date(terms.lastUpdated).toISOString(),
      body: lexicalDoc(terms.blocks.map((block) => paragraph(block.text))),
    },
    overrideAccess: true,
  });

  // --- 17. Not-found page global -----------------------------------------------------------------
  await payload.updateGlobal({
    slug: "notFoundPage",
    data: {
      code: notFound.code,
      title: notFound.title,
      ctaLabel: notFound.ctaLabel,
      ctaHref: notFound.ctaHref,
    },
    overrideAccess: true,
  });

  console.log("\nSeed complete.");
  console.log(`- Footer navigation columns in data/homepage.js (${footerColumns.length}) are rendered from code, not a collection.`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
