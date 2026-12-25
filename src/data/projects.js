// All Projects listing + detail copy, map pins and filter options.

const PROJECT_IMAGE = [
  "/images/featured-project-1.png", "/images/featured-project-2.png", "/images/featured-project-3.png", "/images/featured-project-4.png", "/images/featured-project-5.png", "/images/featured-project-6.png","/images/featured-project-1.png", "/images/featured-project-2.png", "/images/featured-project-3.png", "/images/featured-project-4.png", "/images/featured-project-5.png", "/images/featured-project-6.png",
];
const ARTICLE_IMAGE = "https://placehold.co/900x500/0A0A0A/FF5A00?text=Project";

export const locations = [
  // TODO: confirm real locations
  { value: "upper-macungie", label: "Upper Macungie Township, PA" },
  { value: "new-york", label: "New York, NY" },
  { value: "los-angeles", label: "Los Angeles, CA" },
];

export const types = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "mixed-use", label: "Mixed-use" },
];

export const costRanges = [
  // TODO: confirm real cost ranges
  { value: "under-500k", label: "Under $500K" },
  { value: "500k-1m", label: "$500K - $1M" },
  { value: "over-1m", label: "Over $1M" },
];

const UPPER_MACUNGIE = "Upper Macungie Township, PA";
const UPPER_MACUNGIE_VALUE = "upper-macungie";

// Minimal placeholder detail content for every project besides the-grand-estate.
// TODO: confirm real copy for each project's detail page
function placeholderDetails(title, description, category, heroImage) {
  return {
    category,
    address: "123 Luxury Lane",
    intro: description,
    heroImage,
    heroImageAlt: `${title} exterior`,
    amenities: ["Private parking", "Gated community"],
    sections: [
      {
        id: "overview",
        heading: "Overview",
        paragraphs: [description],
      },
    ],
  };
}

export const projects = [
  {
    id: "p1",
    slug: "the-grand-estate",
    title: "The Grand Estate",
    description:
      "The Grand Estate is a luxurious residential development featuring 12 bespoke homes, each with its own unique design and premium finishes throughout.",
    location: UPPER_MACUNGIE,
    locationValue: UPPER_MACUNGIE_VALUE,
    tag: "Movie theater",
    type: "residential",
    costRange: "over-1m",
    image: PROJECT_IMAGE[0],
    imageAlt: "Stone and timber luxury house",
    pin: { base: { x: 60.2, y: 50.1 }, md: { x: 55.8, y: 46.6 }, lg: { x: 8.2, y: 50.6 } },

    category: "Residential Development",
    address: "123 Luxury Lane",
    intro:
      "The Grand Estate is a stunning residential development featuring 12 custom-built homes, each with its own unique design and high-end amenities. Nestled in a picturesque setting, this community offers residents a truly luxurious living experience.",
    heroImage: PROJECT_IMAGE[0],
    heroImageAlt: "The Grand Estate exterior",
    amenities: [
      "Private movie theater",
      "Indoor swimming pool",
      "Fitness center",
      "Private parking",
      "Gated community",
    ],
    sections: [
      {
        id: "planning-and-development",
        heading: "Planning and Development",
        paragraphs: [
          "The planning and development of the Grand Estate began several years ago, with a team of experts working tirelessly to bring this vision to life. From the initial concept to the final construction, every detail was carefully considered to ensure that the Grand Estate would be a truly exceptional community.",
        ],
        images: {
          layout: "single",
          aspectClassName: "aspect-[1.6/1] md:aspect-[1.78/1] lg:aspect-[1.78/1]",
          items: [{ src: ARTICLE_IMAGE, alt: "Top-down 3D floor plan render of The Grand Estate" }],
        },
      },
      {
        id: "design-and-architecture",
        heading: "Design and Architecture",
        paragraphs: [
          "The Grand Estate's design and architecture were inspired by the finest luxury estates around the world. Each home was designed to be a masterpiece of modern design, with clean lines, sleek surfaces, and an emphasis on natural light and ventilation.",
        ],
        images: {
          layout: "pair-wide",
          items: [
            { src: ARTICLE_IMAGE, alt: "Living room interior with a red sofa" },
            { src: ARTICLE_IMAGE, alt: "A second living room interior with a red sofa" },
          ],
        },
      },
      {
        id: "amenities",
        heading: "Amenities",
        paragraphs: ["The Grand Estate offers a range of luxurious amenities, including:"],
        list: {
          ordered: false,
          items: [
            "Private movie theater: A state-of-the-art movie theater with plush seating and a large screen.",
            "Indoor swimming pool: A sparkling indoor pool with a retractable roof, perfect for year-round swimming.",
            "Fitness center: A fully equipped fitness center with the latest exercise equipment and personal training services.",
            "Private parking: Secure, underground parking for each home, with direct access to the elevator.",
            "Gated community: A secure, gated community with 24/7 security and access control.",
          ],
        },
        images: {
          layout: "pair-equal",
          items: [
            { src: ARTICLE_IMAGE, alt: "Private cinema room with red recliners" },
            { src: ARTICLE_IMAGE, alt: "A second private cinema room with red recliners" },
          ],
        },
      },
      {
        id: "community",
        heading: "Community",
        paragraphs: [
          "The Grand Estate is more than just a collection of homes - it's a community. Residents can enjoy a range of community amenities, including:",
        ],
        list: {
          ordered: false,
          items: [
            "Community center: A state-of-the-art community center with a fully equipped kitchen, perfect for hosting events and gatherings.",
            "Parks and green spaces: Lush parks and green spaces throughout the community, providing a peaceful retreat from the hustle and bustle of city life.",
            "Walking trails: Walking trails that wind through the community, providing a scenic and peaceful way to enjoy the outdoors.",
          ],
        },
        images: {
          layout: "single",
          aspectClassName: "aspect-[1.4/1] md:aspect-[1.95/1] lg:aspect-[1.95/1]",
          items: [
            {
              src: ARTICLE_IMAGE,
              alt: "Community lounge with green sofas, a timber ceiling and floor-to-ceiling windows",
            },
          ],
        },
      },
      {
        id: "conclusion",
        heading: "Conclusion",
        paragraphs: [
          "The Grand Estate is a truly exceptional community, offering residents a luxurious living experience like no other. With its stunning design, luxurious amenities, and private outdoor spaces, this community is the perfect choice for those who demand the very best.",
        ],
      },
    ],
  },
  {
    id: "p2",
    slug: "the-business-hub",
    title: "The Business Hub",
    description:
      "The Business Hub is a state-of-the-art commercial office space designed to meet the needs of modern businesses with flexible floor plans and smart systems.",
    location: UPPER_MACUNGIE,
    locationValue: UPPER_MACUNGIE_VALUE,
    tag: "High-speed Wi-Fi",
    type: "commercial",
    costRange: "over-1m",
    image: PROJECT_IMAGE[1],
    imageAlt: "Glass office building",
    pin: { base: { x: 27.7, y: 34.5 }, md: { x: 33.7, y: 33.4 }, lg: { x: 30.6, y: 25.6 } },
    ...placeholderDetails(
      "The Business Hub",
      "The Business Hub is a state-of-the-art commercial office space designed to meet the needs of modern businesses with flexible floor plans and smart systems.",
      "Commercial Development",
      PROJECT_IMAGE[1]
    ),
  },
  {
    id: "p3",
    slug: "the-village",
    title: "The Village",
    description:
      "The Village is a community development featuring a mix of residential and commercial spaces, designed around shared green space and walkability.",
    location: UPPER_MACUNGIE,
    locationValue: UPPER_MACUNGIE_VALUE,
    tag: "Green spaces",
    type: "mixed-use",
    costRange: "500k-1m",
    image: PROJECT_IMAGE[2],
    imageAlt: "Apartment complex with pool",
    pin: { base: null, md: { x: 85.7, y: 60.3 }, lg: { x: 80.4, y: 63.3 } },
    ...placeholderDetails(
      "The Village",
      "The Village is a community development featuring a mix of residential and commercial spaces, designed around shared green space and walkability.",
      "Mixed-Use Development",
      PROJECT_IMAGE[2]
    ),
  },
  {
    id: "p4",
    slug: "the-skyline",
    title: "The Skyline",
    description:
      "The Skyline is a stunning condominium development featuring 20 high-end units with breathtaking views of the surrounding countryside.",
    location: UPPER_MACUNGIE,
    locationValue: UPPER_MACUNGIE_VALUE,
    tag: "Movie theater",
    type: "residential",
    costRange: "over-1m",
    image: PROJECT_IMAGE[3],
    imageAlt: "Rooftop terrace lounge overlooking city towers",
    pin: { base: null, md: { x: 17.5, y: 59.4 }, lg: { x: 58.3, y: 46.8 } },
    ...placeholderDetails(
      "The Skyline",
      "The Skyline is a stunning condominium development featuring 20 high-end units with breathtaking views of the surrounding countryside.",
      "Residential Development",
      PROJECT_IMAGE[3]
    ),
  },
  {
    id: "p5",
    slug: "the-old-mill",
    title: "The Old Mill",
    description:
      "A historic renovation project that has transformed a former industrial site into a vibrant, mixed-use development with retail, offices and residences.",
    location: UPPER_MACUNGIE,
    locationValue: UPPER_MACUNGIE_VALUE,
    tag: "High-speed Wi-Fi",
    type: "mixed-use",
    costRange: "500k-1m",
    image: PROJECT_IMAGE[4],
    imageAlt: "Restored brick industrial building with a courtyard café",
    pin: { base: { x: 57.7, y: 78.4 }, md: { x: 55.0, y: 79.0 }, lg: { x: 53.2, y: 86.4 } },
    ...placeholderDetails(
      "The Old Mill",
      "A historic renovation project that has transformed a former industrial site into a vibrant, mixed-use development with retail, offices and residences.",
      "Mixed-Use Development",
      PROJECT_IMAGE[4]
    ),
  },
  {
    id: "p6",
    // TODO: confirm real project — this is a design duplicate of The Village
    slug: "the-village-2",
    title: "The Village",
    description:
      "The Village is a community development featuring a mix of residential and commercial spaces, designed around shared green space and walkability.",
    location: UPPER_MACUNGIE,
    locationValue: UPPER_MACUNGIE_VALUE,
    tag: "Green spaces",
    type: "mixed-use",
    costRange: "500k-1m",
    image: PROJECT_IMAGE[5],
    imageAlt: "Landscaped residential courtyard garden",
    pin: null,
    ...placeholderDetails(
      "The Village",
      "The Village is a community development featuring a mix of residential and commercial spaces, designed around shared green space and walkability.",
      "Mixed-Use Development",
      PROJECT_IMAGE[5]
    ),
  },
  {
    id: "p7",
    // TODO: confirm copy
    slug: "the-grand-estate-ii",
    title: "The Grand Estate II",
    description:
      "A second phase of The Grand Estate, adding 8 more bespoke homes with the same commitment to design and premium finishes throughout.",
    location: UPPER_MACUNGIE,
    locationValue: UPPER_MACUNGIE_VALUE,
    tag: "Movie theater",
    type: "residential",
    costRange: "over-1m",
    image: PROJECT_IMAGE[6],
    imageAlt: "Stone and timber luxury house",
    pin: null,
    ...placeholderDetails(
      "The Grand Estate II",
      "A second phase of The Grand Estate, adding 8 more bespoke homes with the same commitment to design and premium finishes throughout.",
      "Residential Development",
      PROJECT_IMAGE[6]
    ),
  },
  {
    id: "p8",
    // TODO: confirm copy
    slug: "the-business-hub-ii",
    title: "The Business Hub II",
    description:
      "An expansion of The Business Hub, offering additional commercial office space with flexible floor plans and smart building systems.",
    location: UPPER_MACUNGIE,
    locationValue: UPPER_MACUNGIE_VALUE,
    tag: "High-speed Wi-Fi",
    type: "commercial",
    costRange: "over-1m",
    image: PROJECT_IMAGE[7],
    imageAlt: "Glass office building",
    pin: null,
    ...placeholderDetails(
      "The Business Hub II",
      "An expansion of The Business Hub, offering additional commercial office space with flexible floor plans and smart building systems.",
      "Commercial Development",
      PROJECT_IMAGE[7]
    ),
  },
  {
    id: "p9",
    // TODO: confirm copy
    slug: "the-village-commons",
    title: "The Village Commons",
    description:
      "A companion development to The Village, featuring additional residential units centered around a shared community courtyard.",
    location: UPPER_MACUNGIE,
    locationValue: UPPER_MACUNGIE_VALUE,
    tag: "Green spaces",
    type: "mixed-use",
    costRange: "500k-1m",
    image: PROJECT_IMAGE[8],
    imageAlt: "Apartment complex with pool",
    pin: null,
    ...placeholderDetails(
      "The Village Commons",
      "A companion development to The Village, featuring additional residential units centered around a shared community courtyard.",
      "Mixed-Use Development",
      PROJECT_IMAGE[8]
    ),
  },
  {
    id: "p10",
    // TODO: confirm copy
    slug: "the-skyline-ii",
    title: "The Skyline II",
    description:
      "A second tower joining The Skyline, with the same high-end finishes and sweeping countryside views.",
    location: UPPER_MACUNGIE,
    locationValue: UPPER_MACUNGIE_VALUE,
    tag: "Movie theater",
    type: "residential",
    costRange: "over-1m",
    image: PROJECT_IMAGE[1],
    imageAlt: "Rooftop terrace lounge overlooking city towers",
    pin: null,
    ...placeholderDetails(
      "The Skyline II",
      "A second tower joining The Skyline, with the same high-end finishes and sweeping countryside views.",
      "Residential Development",
      PROJECT_IMAGE[1]
    ),
  },
  {
    id: "p11",
    // TODO: confirm copy
    slug: "the-old-mill-annex",
    title: "The Old Mill Annex",
    description:
      "An annex building joining The Old Mill, continuing the same historic-industrial renovation approach.",
    location: UPPER_MACUNGIE,
    locationValue: UPPER_MACUNGIE_VALUE,
    tag: "High-speed Wi-Fi",
    type: "mixed-use",
    costRange: "500k-1m",
    image: PROJECT_IMAGE[6],
    imageAlt: "Restored brick industrial building with a courtyard café",
    pin: null,
    ...placeholderDetails(
      "The Old Mill Annex",
      "An annex building joining The Old Mill, continuing the same historic-industrial renovation approach.",
      "Mixed-Use Development",
      PROJECT_IMAGE[6]
    ),
  },
];
