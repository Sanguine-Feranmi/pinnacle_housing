import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/pages-components/ServicePage";
import { getContent } from "@/lib/content";

export async function generateStaticParams() {
  const services = await getContent("services");
  return services.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

async function load(slug: string) {
  return (await getContent("services")).find((service) => service.slug === slug);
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
