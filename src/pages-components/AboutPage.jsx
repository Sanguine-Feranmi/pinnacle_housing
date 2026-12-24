import CtaBanner from "@/components/sections/CtaBanner";
import Testimonials from "@/components/sections/Testimonials";
import PageHero from "@/components/shared/PageHero";
import StoryValues from "@/components/sections/about/StoryValues";
import Achievements from "@/components/sections/about/Achievements";
import Team from "@/components/sections/about/Team";

export default function AboutPage({ content, members, testimonials, testimonialsHeading, rating }) {
  const { hero, story, achievements, team } = content;

  return (
    <>
      <PageHero title={hero.title} description={hero.description} images={hero.images} />
      <StoryValues story={story} />
      <Achievements achievements={achievements} />
      <Testimonials heading={testimonialsHeading} testimonials={testimonials} rating={rating} />
      <Team heading={team} members={members} />
      <CtaBanner />
    </>
  );
}
