// All Service detail page copy, keyed by slug. The same ServicePage template
// renders every entry; only `residential-construction` has full design copy.

const SUB_SERVICE_IMAGE = "https://placehold.co/900x430/0A0A0A/FF5A00?text=Service";

export const services = {
  "residential-construction": {
    slug: "residential-construction",
    hero: {
      title: ["Bringing Your", "Vision to Life"],
      description:
        "Pinnacle's commitment to excellence extends beyond just constructing buildings - it's about crafting exceptional spaces that inspire and delight.",
      images: [
        {
          src: "https://placehold.co/1200x585/0A0A0A/FF5A00?text=Residential+Build",
          alt: "Residential home under construction by Pinnacle",
        },
      ],
    },
    title: "Residential Construction",
    ctaLabel: "Schedule a Call",
    intro:
      "Pinnacle has a long history of delivering exceptional residential construction services, from custom homes to community developments to renovations. Our team of experts works closely with our clients to understand their unique needs and preferences, ensuring that every project we undertake is a reflection of their personal style and vision.",
    subServices: [
      {
        id: "custom-homes",
        title: "Custom Homes",
        description:
          "At Pinnacle, we specialize in designing and building custom homes that are tailored to our clients' specific needs and preferences. Our team of architects and designers work closely with our clients to create a home that is both beautiful and functional, incorporating the latest technologies and materials to ensure that it is energy-efficient, durable, and comfortable.",
        image: "https://placehold.co/900x430/0A0A0A/FF5A00?text=Custom+Homes",
        imageAlt: "Row of terraced houses with orange tiled roofs and roses",
      },
      {
        id: "community-development",
        title: "Community Development",
        description:
          "Pinnacle has a proven track record of developing vibrant, sustainable communities that offer a high quality of life for residents. Our team of experts works closely with local authorities and stakeholders to create communities that are well-planned, well-designed, and well-connected, with a range of amenities and services that cater to the needs of residents.",
        image: "https://placehold.co/900x430/0A0A0A/FF5A00?text=Community+Development",
        imageAlt: "Facade of a residential tower covered in trees and greenery",
      },
      {
        id: "renovations",
        title: "Renovations",
        description:
          "Whether you're looking to update a single room or transform an entire property, Pinnacle has the expertise and experience to get the job done right. Our team of renovation specialists works closely with our clients to develop a plan that meets their needs and budget, while ensuring that the finished product is both beautiful and functional.",
        image: "https://placehold.co/900x430/0A0A0A/FF5A00?text=Renovations",
        imageAlt: "Interior under renovation with a painter and a small white dog",
      },
    ],
  },

  // TODO: copy
  "commercial-construction": {
    slug: "commercial-construction",
    hero: {
      title: ["Building Spaces", "That Work"],
      description:
        "From office build-outs to full commercial towers, Pinnacle delivers construction that's built around how your business runs.",
      images: [
        {
          src: "https://placehold.co/1200x585/0A0A0A/FF5A00?text=Commercial+Build",
          alt: "Commercial building under construction by Pinnacle",
        },
      ],
    },
    title: "Commercial Construction",
    ctaLabel: "Schedule a Call",
    intro:
      // TODO: copy
      "Pinnacle delivers commercial construction projects of every scale, partnering closely with business owners to build spaces that support how they work.",
    subServices: [
      {
        id: "office-build-outs",
        title: "Office Build-Outs",
        description:
          // TODO: copy
          "We deliver modern office build-outs designed around how your business actually works.",
        image: SUB_SERVICE_IMAGE,
        imageAlt: "Modern office interior under construction",
      },
      {
        id: "retail-spaces",
        title: "Retail Spaces",
        description:
          // TODO: copy
          "From concept to opening day, we build retail spaces that are ready for customers.",
        image: SUB_SERVICE_IMAGE,
        imageAlt: "Retail storefront under construction",
      },
      {
        id: "mixed-use",
        title: "Mixed-Use",
        description:
          // TODO: copy
          "We plan and build mixed-use developments that bring together commercial and residential space.",
        image: SUB_SERVICE_IMAGE,
        imageAlt: "Mixed-use building exterior",
      },
    ],
  },

  // TODO: copy
  "property-management": {
    slug: "property-management",
    hero: {
      title: ["Managed With", "Care"],
      description:
        "Pinnacle's property management team keeps every building we manage running smoothly for owners and tenants alike.",
      images: [
        {
          src: "https://placehold.co/1200x585/0A0A0A/FF5A00?text=Property+Management",
          alt: "Pinnacle property manager reviewing a building",
        },
      ],
    },
    title: "Property Management",
    ctaLabel: "Schedule a Call",
    intro:
      // TODO: copy
      "Pinnacle manages a diverse portfolio of residential and commercial properties, handling everything from tenant relations to maintenance and reporting.",
    subServices: [
      {
        id: "tenant-relations",
        title: "Tenant Relations",
        description:
          // TODO: copy
          "We manage tenant relations end to end, from leasing and move-in to day-to-day support.",
        image: SUB_SERVICE_IMAGE,
        imageAlt: "Property manager greeting a tenant",
      },
      {
        id: "maintenance",
        title: "Maintenance",
        description:
          // TODO: copy
          "Our in-house maintenance teams keep every property we manage running smoothly year round.",
        image: SUB_SERVICE_IMAGE,
        imageAlt: "Maintenance technician at work",
      },
      {
        id: "portfolio-reporting",
        title: "Portfolio Reporting",
        description:
          // TODO: copy
          "We provide transparent, detailed reporting so owners always know how their portfolio is performing.",
        image: SUB_SERVICE_IMAGE,
        imageAlt: "Portfolio performance report on a laptop screen",
      },
    ],
  },

  // TODO: copy
  "development-services": {
    slug: "development-services",
    hero: {
      title: ["From Concept", "To Groundbreaking"],
      description:
        "Pinnacle's development team guides every project from site selection through entitlement and into construction.",
      images: [
        {
          src: "https://placehold.co/1200x585/0A0A0A/FF5A00?text=Development",
          alt: "Pinnacle development team reviewing site plans",
        },
      ],
    },
    title: "Development Services",
    ctaLabel: "Schedule a Call",
    intro:
      // TODO: copy
      "Pinnacle partners with investors and landowners on new developments, managing every stage from feasibility through delivery.",
    subServices: [
      {
        id: "site-planning",
        title: "Site Planning",
        description:
          // TODO: copy
          "We handle site planning and entitlements to get your project ready to break ground.",
        image: SUB_SERVICE_IMAGE,
        imageAlt: "Site plan drawings on a table",
      },
      {
        id: "ground-up-construction",
        title: "Ground-Up Construction",
        description:
          // TODO: copy
          "Our development team manages ground-up construction from the first shovel to final walkthrough.",
        image: SUB_SERVICE_IMAGE,
        imageAlt: "Ground-up construction site",
      },
      {
        id: "investment-partnerships",
        title: "Investment Partnerships",
        description:
          // TODO: copy
          "We partner with investors on new developments from initial feasibility through delivery.",
        image: SUB_SERVICE_IMAGE,
        imageAlt: "Investors reviewing a development proposal",
      },
    ],
  },
};

export const serviceSlugs = Object.keys(services);
export const defaultServiceSlug = "residential-construction";

export function getServiceBySlug(slug) {
  return services[slug];
}
