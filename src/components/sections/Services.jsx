import { Asterisk } from "lucide-react";
import Container from "@/components/shared/Container";
import ServiceCard from "@/components/cards/ServiceCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { servicesByCategory, serviceTabs } from "@/data/homepage";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-20 bg-black py-16 text-center md:py-20 lg:py-28">
      <Container>
        <div className="flex items-center justify-center gap-3">
          <h2 id="services-heading" className="font-display text-2xl font-bold text-white md:text-4xl lg:text-5xl">
            Quality service you get
          </h2>
          <Asterisk size={36} strokeWidth={2.5} className="text-brand" aria-hidden="true" />
        </div>
        <p className="mx-auto mt-4 max-w-[460px] text-sm text-ink">
          At Pinnacle, we offer a wide range of services to cater to your unique needs. From residential
          construction to commercial development, we&apos;ve got you covered.
        </p>

        <Tabs defaultValue="residential" className="mt-8 items-center">
          <TabsList className="h-auto w-full flex-col gap-1 rounded-lg border border-border bg-[#141414] p-1 sm:w-fit sm:flex-row">
            {serviceTabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="h-10 w-full rounded-md border border-input px-4 text-xs text-white/80 data-active:bg-black data-active:text-white sm:h-9 sm:w-auto"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {serviceTabs.map((tab) => (
            <TabsContent
              key={tab.value}
              value={tab.value}
              className="mt-12 w-full animate-in fade-in duration-150"
            >
              <div className="grid grid-cols-1 gap-4 text-left lg:grid-cols-3">
                {servicesByCategory[tab.value].map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Container>
    </section>
  );
}
