import { Button } from "@/components/ui/button";
import Container from "@/components/shared/Container";
import SubServiceBlock from "@/components/sections/services/SubServiceBlock";

export default function ServiceDetail({ service }) {
  const [firstWord, ...rest] = service.title.split(" ");
  const secondLine = rest.join(" ");

  return (
    <section aria-labelledby="service-title" className="bg-black py-16 md:py-20 lg:py-28">
      <Container className="lg:grid lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <h2 id="service-title" className="font-display text-2xl font-bold text-white md:text-4xl lg:text-5xl">
            {firstWord}
            <br className="md:hidden lg:block" /> {secondLine}
          </h2>
          <Button
            variant="primary"
            className="mt-6 h-11 w-auto px-4 text-sm md:h-10 lg:mt-10 lg:h-14 lg:w-full lg:text-base"
            render={<a href="#inquiry" />}
          >
            {service.ctaLabel}
          </Button>
        </div>

        <div className="mt-8 lg:col-span-7 lg:col-start-6 lg:mt-0">
          <p className="text-sm leading-relaxed text-ink lg:text-base">{service.intro}</p>

          <div className="mt-10 space-y-10 lg:mt-12 lg:space-y-14">
            {service.subServices.map((subService) => (
              <SubServiceBlock key={subService.id} subService={subService} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
