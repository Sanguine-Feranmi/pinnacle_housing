import HomePage from "@/pages-components/HomePage";
import { getContent } from "@/lib/content";

export default async function Page() {
  const [home, projects, services, testimonials, posts, faqs] = await Promise.all([
    getContent("home"),
    getContent("projects"),
    getContent("services"),
    getContent("testimonials"),
    getContent("posts"),
    getContent("faqs"),
  ]);

  return (
    <HomePage
      content={home}
      projects={projects.filter((project) => project.featured)}
      services={services}
      testimonials={testimonials.filter((testimonial) => testimonial.onHome)}
      posts={posts.slice(0, 6).map(({ sections: _, ...post }) => post)}
      faqs={faqs}
    />
  );
}
