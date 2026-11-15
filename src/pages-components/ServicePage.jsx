import CtaBanner from "@/components/sections/CtaBanner";
import PageHero from "@/components/shared/PageHero";
import ServiceDetail from "@/components/sections/services/ServiceDetail";
import ProjectInquiry from "@/components/sections/ProjectInquiry";

export default function ServicePage({ service }) {
  return (
    <>
      <PageHero
        title={service.hero.title}
        description={service.hero.description}
        images={service.hero.images}
        descriptionMaxWidthClass="lg:max-w-[580px]"
      />
      <ServiceDetail service={service} />
      <ProjectInquiry defaultService={service.slug} />
      <CtaBanner />
    </>
  );
}
