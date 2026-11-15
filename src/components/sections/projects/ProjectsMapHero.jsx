import Container from "@/components/shared/Container";
import WireArcs from "@/components/shared/WireArcs";
import MapPin from "@/components/sections/projects/MapPin";
import PropertySearchBar from "@/components/sections/projects/PropertySearchBar";

const MAP_IMAGE = {
  src: "https://placehold.co/1600x820/0A0A0A/FF5A00?text=City+Map",
  alt: "Aerial map of Pinnacle project locations",
};

export default function ProjectsMapHero({ projects, initialValues, onSearch }) {
  const pinned = projects.filter((project) => project.pin);

  return (
    <section className="relative overflow-hidden bg-black pt-12 pb-16 md:pb-20 lg:pt-16 lg:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-0 size-[400px] rounded-full bg-brand/40 blur-[120px]"
      />
      <WireArcs className="top-0 left-[40%] z-0 h-[420px] w-[55%]" stroke="#FF5A00" opacity={0.35} />
      <WireArcs className="top-0 right-0 z-0 h-[320px] w-[45%]" stroke="#FF5A00" opacity={0.5} />
      <WireArcs
        className="bottom-[20%] right-0 z-0 hidden h-[200px] w-[30%] md:block"
        stroke="#FF5A00"
        opacity={0.25}
      />

      <Container className="relative z-10">
        <div className="relative overflow-hidden rounded-2xl md:rounded-xl">
          <img
            src={MAP_IMAGE.src}
            alt={MAP_IMAGE.alt}
            loading="eager"
            className="aspect-[5/7] w-full object-cover md:aspect-[6/5] lg:aspect-[1.95/1]"
          />
          <nav aria-label="Project locations on map" className="absolute inset-0">
            {pinned.map((project) => (
              <MapPin key={project.id} project={project} />
            ))}
          </nav>
        </div>

        <div className="relative z-20 mx-[5%] -mt-16 md:mx-[4.5%]">
          <PropertySearchBar
            key={`${initialValues.q}|${initialValues.location}|${initialValues.type}|${initialValues.cost}`}
            initialValues={initialValues}
            onSearch={onSearch}
          />
        </div>
      </Container>
    </section>
  );
}
