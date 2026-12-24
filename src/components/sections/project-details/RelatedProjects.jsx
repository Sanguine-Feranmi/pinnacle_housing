import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import BackLink from "@/components/detail/BackLink";
import SlashBar from "@/components/shared/icons/SlashBar";
import ProjectCard from "@/components/cards/ProjectCard";

export default function RelatedProjects({ projects }) {
  if (projects.length === 0) return null;

  return (
    <section className="mt-24 bg-black pb-20 lg:mt-36 lg:pb-32">
      <Container>
        <div className="border-t border-[#2A2A2A]" />
      </Container>

      <Container className="pt-16 lg:pt-20">
        <div className="mb-8 lg:hidden">
          <BackLink />
        </div>

        <SectionHeader
          icon={<SlashBar />}
          title="You may also like"
          description="You may also want to check the following projects we worked on."
          descriptionClassName="mt-4 max-w-[540px] text-sm leading-relaxed text-ink lg:text-base"
          action={<BackLink className="hidden lg:inline-flex" />}
        />

        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <li key={project.id} className={i === 2 ? "hidden lg:block" : undefined}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
