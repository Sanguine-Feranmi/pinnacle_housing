import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import ServicePage from "@/pages-components/ServicePage";
import { getContent, getDraft } from "@/lib/content";

export async function generateStaticParams() {
  const services = await getContent("services");
  // Next.js needs at least one page to build; with nothing published, this
  // one simply answers "not found".
  return services.length ? services.map(({ slug }) => ({ slug })) : [{ slug: "none" }];
}

// Reading `params` counts as dynamic under `cacheComponents`. The content is
// cached, so there is nothing slow to stream behind a fallback: block instead.
export const instant = false;

async function load(slug: string) {
  const { isEnabled } = await draftMode();
  const draft = isEnabled ? await getDraft("services", slug) : null;
  return draft ?? (await getContent("services")).find((service) => service.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = await load((await params).slug);
  if (!service) return { title: "Service Not Found | Pinnacle" };

  const title = service.seo?.title ?? `${service.title} | Pinnacle`;
  const description = service.seo?.description ?? service.intro;
  const images = service.seo?.image ? [service.seo.image] : undefined;
  return { title, description, openGraph: { title, description, images } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await load(slug);
  if (!service) notFound();

  return <ServicePage service={service} />;
}
