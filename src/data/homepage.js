// All homepage copy and placeholder data. Section components accept this
// shape via props so it can later be swapped for data fetched from the
// Next.js API routes without touching the UI.

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "News", href: "/news" },
];

export const hero = {
  title: ["Creating a Better", "Tomorrow, One", "Home at a Time"],
  description:
    "We've built a reputation for delivering exceptional results and exceeding our clients' expectations. From luxurious residential homes to state-of-the-art commercial properties, our team of experts is dedicated to bringing your vision to life.",
  image: "/images/tower.png",
  imageAlt: "Ornate golden skyscraper tower",
  primaryCta: { label: "Schedule a Call", href: "/contact#inquiry" },
  secondaryCta: { label: "View Our Projects", href: "/projects" },
  reviews: [
    {
      id: "r1",
      avatar: "https://placehold.co/64x64/1A1A1A/FFFFFF?text=A",
      avatarAlt: "Amanda",
      rating: 5,
      quote: "I highly recommend. My home exactly what I wanted",
      name: "Amanda",
      role: "Actor",
    },
    {
      id: "r2",
      avatar: "https://placehold.co/64x64/1A1A1A/FFFFFF?text=J",
      avatarAlt: "James",
      rating: 4.5,
      quote: "Pinnacle is my GO-TO when it comes to real estate",
      name: "James",
      role: "CEO of Crazy Bank",
    },
  ],
};

export const aboutBanner = {
  titleStart: "We’re",
  titleEnd: "building communities.",
  description:
    "With a commitment to excellence and a focus on innovation, we've established ourselves as a leader in the real estate and construction industry.",
  cta: { label: "Learn More About Us...", href: "/about" },
  interiorImage1: "/images/we-are-building-faded.png",
  interiorImage2: "/images/we-are-building-faded.png",
};

export const ratingSummary = {
  avatars: [
    "/images/john-doe.png",
    "/images/jane-doe.png",
    "/images/john-doe.png",
    "/images/jane-doe.png",
  ],
  rating: 4.3,
  label: "4.3/5 Rated by 300+ Professionals",
};

const PROJECT_IMAGE = [
  "/images/featured-project-1.png", "/images/featured-project-2.png", "/images/featured-project-3.png", "/images/featured-project-4.png", "/images/featured-project-5.png", "/images/featured-project-6.png","/images/featured-project-1.png", "/images/featured-project-2.png", "/images/featured-project-3.png", "/images/featured-project-4.png", "/images/featured-project-5.png", "/images/featured-project-6.png",
];

export const projects = [
  {
    id: "p1",
    title: "The Grand Estate",
    description:
      "The Grand Estate is a luxurious residential development featuring 12 bespoke homes, each with its own unique design and premium finishes throughout.",
    location: "Upper Macungie Township, PA",
    tag: "Movie theater",
    image: PROJECT_IMAGE[0],
    imageAlt: "Stone and timber luxury house",
    href: "/projects/the-grand-estate",
  },
  {
    id: "p2",
    title: "The Business Hub",
    description:
      "The Business Hub is a state-of-the-art commercial office space designed to meet the needs of modern businesses with flexible floor plans and smart systems.",
    location: "Upper Macungie Township, PA",
    tag: "High-speed Wi-Fi",
    image: PROJECT_IMAGE[1],
    imageAlt: "Glass office building",
    href: "/projects/the-business-hub",
  },
  {
    id: "p3",
    title: "The Village",
    description:
      "The Village is a community development featuring a mix of residential and commercial spaces, designed around shared green space and walkability.",
    location: "Upper Macungie Township, PA",
    tag: "Green spaces",
    image: PROJECT_IMAGE[2],
    imageAlt: "Apartment complex with pool",
    href: "/projects/the-village",
  },
  {
    id: "p4",
    title: "The Grand Estate II",
    description:
      "A second phase of The Grand Estate, adding 8 more bespoke homes with the same commitment to design and premium finishes throughout.",
    location: "Upper Macungie Township, PA",
    tag: "Movie theater",
    image: PROJECT_IMAGE[3],
    imageAlt: "Stone and timber luxury house",
    href: "/projects/the-grand-estate-ii",
  },
  {
    id: "p5",
    title: "The Business Hub II",
    description:
      "An expansion of The Business Hub, offering additional commercial office space with flexible floor plans and smart building systems.",
    location: "Upper Macungie Township, PA",
    tag: "High-speed Wi-Fi",
    image: PROJECT_IMAGE[4],
    imageAlt: "Glass office building",
    href: "/projects/the-business-hub-ii",
  },
  {
    id: "p6",
    title: "The Village Commons",
    description:
      "A companion development to The Village, featuring additional residential units centered around a shared community courtyard.",
    location: "Upper Macungie Township, PA",
    tag: "Green spaces",
    image: PROJECT_IMAGE[5],
    imageAlt: "Apartment complex with pool",
    href: "/projects/the-village-commons",
  },
  {
    id: "p7",
    title: "The Grand Estate III",
    description:
      "The final phase of The Grand Estate, rounding out the development with 6 additional bespoke homes and private landscaped gardens.",
    location: "Upper Macungie Township, PA",
    tag: "Movie theater",
    image: PROJECT_IMAGE[6],
    imageAlt: "Stone and timber luxury house",
    href: "/projects",
  },
  {
    id: "p8",
    title: "The Business Hub III",
    description:
      "A third commercial tower joining The Business Hub campus, built to the same modern standard with added rooftop amenities.",
    location: "Upper Macungie Township, PA",
    tag: "High-speed Wi-Fi",
    image: PROJECT_IMAGE[7],
    imageAlt: "Glass office building",
    href: "/projects",
  },
  {
    id: "p9",
    title: "The Village Heights",
    description:
      "The Village Heights brings additional residential and commercial space to the development, with elevated views over the shared green space.",
    location: "Upper Macungie Township, PA",
    tag: "Green spaces",
    image: PROJECT_IMAGE[8],
    imageAlt: "Apartment complex with pool",
    href: "/projects",
  },
];

const SERVICE_IMAGE = ["/images/services.png", "/images/featured-project-1.png", "/images/featured-project-2.png", "/images/featured-project-3.png", "/images/featured-project-4.png", "/images/featured-project-5.png", "/images/featured-project-6.png"];

export const servicesByCategory = {
  residential: [
    {
      id: "s-res-1",
      title: "Custom Homes",
      description:
        "We design and build custom homes that reflect your personal style and meet your specific needs.",
      image: SERVICE_IMAGE[0],
      imageAlt: "Night-lit modern apartment block",
      href: "/services/residential-construction",
    },
    {
      id: "s-res-2",
      title: "Community Dev",
      description:
        "We develop and manage community projects, including single-family homes, townhomes, and condominiums.",
      image: SERVICE_IMAGE[1],
      imageAlt: "Night-lit modern apartment block",
      href: "/services/residential-construction",
    },
    {
      id: "s-res-3",
      title: "Renovations",
      description:
        "We specialize in residential renovations, from minor updates to major overhauls.",
      image: SERVICE_IMAGE[2],
      imageAlt: "Night-lit modern apartment block",
      href: "/services/residential-construction",
    },
  ],
  propertyManagement: [
    {
      id: "s-pm-1",
      title: "Tenant Relations",
      // TODO: confirm copy
      description:
        "We manage tenant relations end to end, from leasing and move-in to day-to-day support.",
      image: SERVICE_IMAGE[3],
      imageAlt: "Night-lit modern apartment block",
      href: "/services/property-management",
    },
    {
      id: "s-pm-2",
      title: "Maintenance",
      // TODO: confirm copy
      description:
        "Our in-house maintenance teams keep every property we manage running smoothly year round.",
      image: SERVICE_IMAGE[4],
      imageAlt: "Night-lit modern apartment block",
      href: "/services/property-management",
    },
    {
      id: "s-pm-3",
      title: "Portfolio Reporting",
      // TODO: confirm copy
      description:
        "We provide transparent, detailed reporting so owners always know how their portfolio is performing.",
      image: SERVICE_IMAGE[5],
      imageAlt: "Night-lit modern apartment block",
      href: "/services/property-management",
    },
  ],
  commercial: [
    {
      id: "s-com-1",
      title: "Office Build-Outs",
      // TODO: confirm copy
      description:
        "We deliver modern office build-outs designed around how your business actually works.",
      image: SERVICE_IMAGE[6],
      imageAlt: "Night-lit modern apartment block",
      href: "/services/commercial-construction",
    },
    {
      id: "s-com-2",
      title: "Retail Spaces",
      // TODO: confirm copy
      description:
        "From concept to opening day, we build retail spaces that are ready for customers.",
      image: SERVICE_IMAGE[5],
      imageAlt: "Night-lit modern apartment block",
      href: "/services/commercial-construction",
    },
    {
      id: "s-com-3",
      title: "Mixed-Use",
      // TODO: confirm copy
      description:
        "We plan and build mixed-use developments that bring together commercial and residential space.",
      image: SERVICE_IMAGE[2],
      imageAlt: "Night-lit modern apartment block",
      href: "/services/commercial-construction",
    },
  ],
  development: [
    {
      id: "s-dev-1",
      title: "Site Planning",
      // TODO: confirm copy
      description:
        "We handle site planning and entitlements to get your project ready to break ground.",
      image: SERVICE_IMAGE[0],
      imageAlt: "Night-lit modern apartment block",
      href: "/services/development-services",
    },
    {
      id: "s-dev-2",
      title: "Ground-Up Construction",
      // TODO: confirm copy
      description:
        "Our development team manages ground-up construction from the first shovel to final walkthrough.",
      image: SERVICE_IMAGE[1],
      imageAlt: "Night-lit modern apartment block",
      href: "/services/development-services",
    },
    {
      id: "s-dev-3",
      title: "Investment Partnerships",
      // TODO: confirm copy
      description:
        "We partner with investors on new developments from initial feasibility through delivery.",
      image: SERVICE_IMAGE[2],
      imageAlt: "Night-lit modern apartment block",
      href: "/services/development-services",
    },
  ],
};

export const serviceTabs = [
  { value: "residential", label: "Residential" },
  { value: "propertyManagement", label: "Property Management" },
  { value: "commercial", label: "Commercial" },
  { value: "development", label: "Development" },
];

export const testimonials = [
  {
    id: "t1",
    quote:
      "Pinnacle's attention to detail and commitment to excellence is unparalleled. Their team is professional, courteous, and always willing to go the extra mile.",
    name: "Jane Doe",
    role: "Owner",
    company: "Smith & Co.",
    avatar: "/images/jane-doe.png",
  },
  {
    id: "t2",
    quote:
      "I was blown away by the quality of work and the level of service provided by Pinnacle. They truly understand the importance of delivering exceptional results.",
    name: "David L. Lee",
    role: "CEO",
    company: "Lee Enterprises",
    avatar: "/images/john-doe.png",
  },
  {
    id: "t4",
    // TODO: confirm copy — placeholder reuses t2's quote per spec note
    quote:
      "I was blown away by the quality of work and the level of service provided by Pinnacle. They truly understand the importance of delivering exceptional results.",
    name: "Emily J. Smith",
    role: "Project Manager",
    company: "TODO Company",
    avatar: "/images/emily-smith.png",
    desktopOnly: true,
  },
  {
    id: "t3",
    quote:
      "Pinnacle's ability to balance budget, schedule, and quality is impressive. They're a true partner in the construction process.",
    name: "Sarah K. Johnson",
    role: "Project Manager",
    company: "Johnson Construction",
    avatar: "/images/sarah-K.png",
  },
];

// The Homepage's Latest News section now reuses the real data/blog.js
// posts catalog directly (see components/sections/LatestNews.jsx) instead
// of a separate placeholder list, so every card links to a real page, shey you hear>>>>>>>>>>>>>>????????????????.

export const faqs = [
  {
    id: "f1",
    question: "How long has Pinnacle been in business?",
    answer:
      "Pinnacle was founded in 2005, and we've been proudly serving the Mayobe area for over 15 years. During that time, we've established ourselves as a trusted leader in the construction and real estate industry, completing a wide range of projects and earning a reputation for excellence.",
  },
  {
    id: "f2",
    question: "What types of services does Pinnacle offer?",
    answer:
      "At Pinnacle, we offer a comprehensive suite of services to meet the diverse needs of our clients. Our core offerings include residential construction, commercial construction, property management, and development services. Whether you're looking to build a custom home, renovate an existing property, or manage a commercial portfolio, our team of experts has the skills and experience to get the job done right.",
  },
  {
    id: "f3",
    question: "How does Pinnacle ensure the quality of its work?",
    answer:
      "Quality is at the heart of everything we do at Pinnacle. We have a rigorous quality control process that involves regular inspections, testing, and oversight throughout the entire construction process. Additionally, our team of experienced professionals is committed to using only the highest-quality materials and adhering to the strictest industry standards. We stand behind our work with a comprehensive warranty, giving our clients the peace of mind they deserve.",
  },
  {
    id: "f4",
    question: "What is Pinnacle's approach to sustainability?",
    answer:
      "Sustainability is a key priority for Pinnacle. We believe that building and managing properties in an environmentally responsible manner is not only good for the planet, but also benefits our clients in the long run. That's why we incorporate a range of sustainable practices into our projects, from energy-efficient design and construction to the use of renewable materials and technologies. Our goal is to create buildings and communities that are not only beautiful and functional, but also environmentally responsible.",
  },
];

export const ctaBanner = {
  titleLine1: "Let’s Build Something",
  titleLine2: "Extraordinary Together",
  cta: { label: "View our projects", href: "/projects" },
};

export const footerCopyright = "@{year} Pinnacle. All Rights Reserved.";

export const footerColumns = [
  {
    heading: "Navigation",
    links: [
      { label: "Home", href: "/" },
      { label: "Properties", href: "/projects" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "FAQ's", href: "/#faq" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
  {
    heading: "About Us",
    links: [
      { label: "Our Story", href: "/about#story" },
      { label: "Our Values", href: "/about#story" },
      { label: "Our Team", href: "/about#team" },
    ],
  },
  {
    heading: "Properties",
    links: [
      { label: "Portfolio", href: "/projects" },
      { label: "Categories", href: "/projects" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Residential Construction", href: "/services/residential-construction" },
      { label: "Commercial Construction", href: "/services/commercial-construction" },
      { label: "Property Management", href: "/services/property-management" },
      { label: "Development Services", href: "/services/development-services" },
    ],
  },
  {
    heading: "Contact Us",
    links: [
      { label: "Contact Form", href: "/contact#inquiry" },
      { label: "Our Offices", href: "/contact#office" },
    ],
  },
];

