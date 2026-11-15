import CtaBanner from "@/components/sections/CtaBanner";
import Testimonials from "@/components/sections/Testimonials";
import PageHero from "@/components/shared/PageHero";
import StoryValues from "@/components/sections/about/StoryValues";
import Achievements from "@/components/sections/about/Achievements";
import Team from "@/components/sections/about/Team";
import { hero } from "@/data/about";

export default function AboutPage() {
  return (
    <>
      <PageHero title={hero.title} description={hero.description} images={hero.images} />
      <StoryValues />
      <Achievements />
      <Testimonials />
      <Team />
      <CtaBanner />
    </>
  );
}
