import Hero from "@/components/sections/Hero";
import AboutBanner from "@/components/sections/AboutBanner";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import LatestNews from "@/components/sections/LatestNews";
import FAQ from "@/components/sections/FAQ";
import CtaBanner from "@/components/sections/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutBanner />
      <FeaturedProjects />
      <Services />
      <Testimonials />
      <LatestNews />
      <FAQ />
      <CtaBanner />
    </>
  );
}
