import type { Metadata } from "next";
import AboutPage from "@/pages-components/AboutPage";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us | Pinnacle",
  description:
    "Learn about Pinnacle's story, values, achievements and the experienced team behind our real estate and construction projects.",
};

export default async function Page() {
  const [about, home, testimonials, team] = await Promise.all([
    getContent("about"),
    getContent("home"),
    getContent("testimonials"),
    getContent("team"),
  ]);

  return (
    <AboutPage
      content={about}
      members={team}
      testimonials={testimonials.filter((testimonial) => testimonial.onAbout)}
      testimonialsHeading={home.sections.testimonials}
      rating={home.rating}
    />
  );
}
