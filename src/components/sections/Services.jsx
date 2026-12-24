import { Asterisk } from "lucide-react";
import Container from "@/components/shared/Container";
import ServiceCard from "@/components/cards/ServiceCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function Services({ heading, services }) {
  if (services.length === 0) return null;

  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-20 bg-black py-16 text-center md:py-20 lg:py-28">
      <Container>
        <div className="flex items-center justify-center gap-3">
          <h2 id="services-heading" className="font-display text-2xl font-bold text-white md:text-4xl lg:text-5xl">
            {heading.title}
          </h2>
          <Asterisk size={36} strokeWidth={2.5} className="text-brand" aria-hidden="true" />
        </div>
        <p className="mx-auto mt-4 max-w-[460px] text-sm text-ink">
          {heading.description}
        </p>

        <Tabs defaultValue={services[0].slug} className="mt-8 items-center">
          <TabsList className="h-auto w-full flex-col gap-1 rounded-lg border border-border bg-[#141414] p-1 sm:w-fit sm:flex-row">
            {services.map((service) => (
              <TabsTrigger
                key={service.slug}
                value={service.slug}
                className="h-10 w-full rounded-md border border-input px-4 text-xs text-white/80 data-active:bg-black data-active:text-white sm:h-9 sm:w-auto"
              >
                {service.homeTabLabel}
              </TabsTrigger>
            ))}
          </TabsList>

          {services.map((service) => (
            <TabsContent
              key={service.slug}
              value={service.slug}
              className="mt-12 w-full animate-in fade-in duration-150"
            >
              <div className="grid grid-cols-1 gap-4 text-left lg:grid-cols-3">
                {service.subServices.map(({ card }) => (
                  <ServiceCard key={card.id} service={card} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Container>
    </section>
  );
}
