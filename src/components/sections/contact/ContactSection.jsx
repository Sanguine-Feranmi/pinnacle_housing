import Container from "@/components/shared/Container";
import ContactInfo from "@/components/sections/contact/ContactInfo";
import ProjectInquiry from "@/components/sections/ProjectInquiry";

const COMPACT_FIELDS = ["name", "phone", "email", "budget", "service", "message", "consent"];

export default function ContactSection() {
  return (
    <section id="contact" aria-label="Contact information and inquiry form" className="bg-black py-16 md:py-20 lg:py-28">
      <Container>
        <div className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-4">
            <ContactInfo />
          </div>

          <div className="mt-14 md:mt-16 lg:col-span-8 lg:mt-0">
            <ProjectInquiry
              bare
              headingLevel="h2"
              titleClassName="font-display text-2xl font-bold text-white md:text-4xl lg:text-[40px]"
              formProps={{
                fields: COMPACT_FIELDS,
                variant: "compact",
                source: "contact-page",
              }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
