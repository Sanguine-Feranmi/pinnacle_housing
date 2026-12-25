type Link = { label: string; href: string };
type Picture = { src: string | undefined; alt: string };
type Heading = { title: string; description?: string | null };
export type Option = { value: string; label: string };

type Inline = { type: string; text?: string; href?: string; children?: Inline[] };
export type Block = { type: string; children?: Inline[]; text?: string; id?: string; items?: (string | Inline[])[] };

type ArticleSection = {
  id: string;
  heading?: string;
  paragraphs?: string[];
  list?: { ordered: boolean; items: string[] };
  images?: { layout: string; items: Picture[]; aspectClassName?: string };
};

type Seo = { title?: string; description?: string; image?: string };

type ProjectItem = {
  id: string;
  slug: string;
  title: string;
  description: string;
  location: string;
  locationValue: string;
  tag: string;
  type: string;
  costRange: string;
  image: string;
  imageAlt: string;
  pin: { base: { x: number; y: number } | null; md: { x: number; y: number }; lg: { x: number; y: number } } | null;
  href: string;
  featured: boolean;
  category: string;
  address: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  amenities: string[];
  sections: ArticleSection[];
  seo?: Seo;
};

type PostItem = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  filterTags: string[];
  date: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  href: string;
  intro: string;
  author: { name: string; avatar?: string };
  heroImage: string;
  heroImageAlt: string;
  sections: ArticleSection[];
  seo?: Seo;
};

type SubService = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  card: { id: string; title: string; description: string; image: string; imageAlt: string; href: string };
};

type ServiceItem = {
  slug: string;
  hero: { title: string[]; description: string; images: Picture[] };
  title: string;
  ctaLabel: string;
  intro: string;
  homeTabLabel: string;
  subServices: SubService[];
  seo?: Seo;
};

export type PageContent = {
  projects: ProjectItem[];
  projectFilters: { locations: Option[]; types: Option[]; costRanges: Option[] };
  posts: PostItem[];
  services: ServiceItem[];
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
