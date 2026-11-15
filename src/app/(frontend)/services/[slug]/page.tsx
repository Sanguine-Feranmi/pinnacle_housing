import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/pages-components/ServicePage";
import { getServiceBySlug, serviceSlugs } from "@/data/services";

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found | Pinnacle" };
  }

  return {
    title: `${service.title} | Pinnacle`,
    description: service.intro,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServicePage service={service} />;
}
