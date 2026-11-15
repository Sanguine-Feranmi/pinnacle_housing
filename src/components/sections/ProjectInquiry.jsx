import Container from "@/components/shared/Container";
import StepBlocksIcon from "@/components/shared/icons/StepBlocksIcon";
import ProjectInquiryForm from "@/components/forms/ProjectInquiryForm";
import { cn } from "@/lib/utils";

// `bare` skips the outer <section>/<Container>/max-width wrapper so the
// title + form can sit directly inside a caller-provided grid column (the
// Contact page's ContactSection); the id="inquiry" scroll target moves to
// the outer element in both cases. `formProps` passes through to
// ProjectInquiryForm (e.g. `fields`, `variant`).
export default function ProjectInquiry({
  title = "Have a project in your mind?",
  defaultService,
  headingLevel: Heading = "h2",
  titleClassName = "font-display text-2xl font-bold text-white md:text-4xl lg:text-5xl",
  className,
  bare = false,
  formProps,
}) {
  const content = (
    <div className={bare ? undefined : "lg:mx-auto lg:max-w-[880px]"}>
      <div className="flex items-center gap-3">
        <StepBlocksIcon />
        <Heading id="inquiry-heading" className={titleClassName}>
          {title}
        </Heading>
      </div>

      <div className="mt-8">
        <ProjectInquiryForm defaultService={defaultService} {...formProps} />
      </div>
    </div>
  );

  if (bare) {
    return (
      <div id="inquiry" aria-labelledby="inquiry-heading" className={cn("scroll-mt-24", className)}>
        {content}
      </div>
    );
  }

  return (
    <section
      id="inquiry"
      aria-labelledby="inquiry-heading"
      className={cn("scroll-mt-24 bg-black py-16 md:py-20 lg:py-28", className)}
    >
      <Container>{content}</Container>
    </section>
  );
}
