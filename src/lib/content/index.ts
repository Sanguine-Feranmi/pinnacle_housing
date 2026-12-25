import { cacheLife } from "next/cache";
import type { PageContent } from "./types";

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

// Everything the public website shows comes from src/data/*. Each entry below
// shapes that built-in content into what the page components expect.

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

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getUTCFullYear();
}

const copyright = async (template: string) => template.replace("{year}", String(await currentYear()));

const BUILDERS: { [K in keyof PageContent]: () => PageContent[K] | Promise<PageContent[K]> } = {
  projects: () => {
    const featured = new Set(home.projects.map(({ href }) => href));
    return projectData.projects.map((project) => {
      const href = `/projects/${project.slug}`;
      return { ...project, href, featured: featured.has(href) } as PageContent["projects"][number];
    });
  },

  projectFilters: () => ({
    locations: projectData.locations,
    types: projectData.types,
    costRanges: projectData.costRanges,
  }),

  posts: () => posts as PageContent["posts"],

  services: () => fallbackServices() as PageContent["services"],

  testimonials: () => home.testimonials.map((item) => ({ ...item, onHome: true, onAbout: true })),

  team: () => about.team.members,

  faqs: () => home.faqs,

  home: () => ({
    hero: home.hero,
    aboutBanner: home.aboutBanner,
    rating: home.ratingSummary,
    sections: homeSections,
    ctaBanner: home.ctaBanner,
  }),

  about: () => ({
    hero: about.hero,
    story: {
      ...about.story,
      blocks: about.story.paragraphs.map((text) => ({ type: "p", children: [{ type: "text", text }] })),
    },
    achievements: about.achievements,
    team: { title: about.team.title, description: about.team.description },
  }),

  projectsPage: () => projectsPage,

  blogPage: () => blogPage,

  contactPage: () => contactPage,

  notFoundPage: () => notFound,

  privacy: () => privacyPolicy,

  terms: () => terms,

  settings: async () => ({
    contact: site.contact,
    mapsUrl: site.mapsUrl,
    socials: site.socials,
    budgets: form.budgets,
    locations: form.locations,
    copyright: await copyright(home.footerCopyright),
  }),
};

export async function getContent<K extends keyof PageContent>(key: K): Promise<PageContent[K]> {
  return BUILDERS[key]() as PageContent[K];
}
