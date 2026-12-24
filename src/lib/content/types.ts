import type { toPost, toProject, toService } from "./map";

type Link = { label: string; href: string };
type Picture = { src: string | undefined; alt: string };
type Heading = { title: string; description?: string | null };
export type Option = { value: string; label: string };

type Inline = { type: string; text?: string; href?: string; children?: Inline[] };
export type Block = { type: string; children?: Inline[]; text?: string; id?: string; items?: (string | Inline[])[] };

export type PageContent = {
  projects: ReturnType<typeof toProject>[];
  projectFilters: { locations: Option[]; types: Option[]; costRanges: Option[] };
  posts: ReturnType<typeof toPost>[];
  services: ReturnType<typeof toService>[];
  testimonials: {
    id: string;
    quote: string;
    name: string;
    role?: string | null;
    company?: string | null;
    avatar?: string;
    desktopOnly?: boolean;
    onHome: boolean;
    onAbout: boolean;
  }[];
  team: { id: string; name: string; role: string; bio: string; photo?: string }[];
  faqs: { id: string; question: string; answer: string }[];
  home: {
    hero: {
      title: string[];
      description: string;
      primaryCta: Link;
      secondaryCta: Link;
      image?: string;
      imageAlt: string;
      reviews: {
        id: string;
        avatar?: string;
        avatarAlt: string;
        rating: number;
        quote: string;
        name: string;
        role?: string | null;
      }[];
    };
    aboutBanner: {
      titleStart: string;
      titleEnd: string;
      description: string;
      cta: Link;
      interiorImage1?: string;
      interiorImage2?: string;
    };
    rating: { avatars: string[]; rating: number; label: string };
    sections: { projects: Heading; services: Heading; testimonials: Heading; news: Heading; faq: Heading };
    ctaBanner: { titleLine1: string; titleLine2?: string | null; cta: Link };
  };
  about: {
    hero: { title: string[]; description: string; images: Picture[] };
    story: {
      title: string[];
      blocks: Block[];
      quote: { text: string; name: string; role?: string | null; avatar?: string };
      valuesIntro?: string | null;
      values: { name: string; description: string }[];
    };
    achievements: Heading & { stats: { value: string; label: string }[]; awards: { year: string; label: string }[] };
    team: Heading;
  };
  projectsPage: Heading & { mapImage: Picture };
  blogPage: Heading & { listingTitle: string };
  contactPage: { title: string[]; description: string; images: Picture[] };
  notFoundPage: { code: string; title: string; ctaLabel: string; ctaHref: string };
  privacy: { title: string; lastUpdated: string; blocks: Block[] };
  terms: { title: string; lastUpdated: string; blocks: Block[] };
  settings: {
    contact: { email: string; phone: string; phoneTel: string; address: string };
    mapsUrl: string;
    socials: { id: string; label: string; href: string }[];
    budgets: Option[];
    locations: Option[];
    copyright: string;
  };
};
