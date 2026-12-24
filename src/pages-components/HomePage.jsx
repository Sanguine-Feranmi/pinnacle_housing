import Hero from "@/components/sections/Hero";
import AboutBanner from "@/components/sections/AboutBanner";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import LatestNews from "@/components/sections/LatestNews";
import FAQ from "@/components/sections/FAQ";
import CtaBanner from "@/components/sections/CtaBanner";

export default function HomePage({ content, projects, services, testimonials, posts, faqs }) {
  const { sections } = content;

  return (
    <>
      <Hero hero={content.hero} />
      <AboutBanner banner={content.aboutBanner} rating={content.rating} />
      <FeaturedProjects heading={sections.projects} projects={projects} />
      <Services heading={sections.services} services={services} />
      <Testimonials heading={sections.testimonials} testimonials={testimonials} rating={content.rating} />
      <LatestNews heading={sections.news} news={posts} />
      <FAQ title={sections.faq.title} faqs={faqs} />
      <CtaBanner />
    </>
  );
}
