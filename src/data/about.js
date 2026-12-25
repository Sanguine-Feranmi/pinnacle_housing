// All About page copy and placeholder data. Mirrors the shape Next.js API
// routes can later supply (see each section component's prop defaults).

export const hero = {
  title: ["We're building", "communities."],
  description:
    "With a commitment to quality, innovation, and customer satisfaction, we've established ourselves as a trusted leader in the construction and real estate industry. We're passionate about building exceptional homes and communities that exceed our clients' expectations.",
  images: [
    {
      src: "/images/team-meeting.jpg",
      alt: "Pinnacle team collaborating in a meeting",
    },
    {
      src: "/images/team-meet.jpg",
      alt: "Modern living room interior by Pinnacle",
    },
  ],
};

export const story = {
  title: ["Our Story", "& Values"],
  paragraphs: [
    "Pinnacle was founded in 2005 by John Doe, a seasoned entrepreneur with a vision to create a company that would revolutionize the way homes are built and lived in. As Pinnacle's founder and CEO, John Doe has led the company to new heights, driven by his unwavering commitment to excellence.",
    "Since its inception, Pinnacle has grown to become a leading player in the industry, completing over 500 projects and serving thousands of satisfied clients. Today, the company employs a team of over 200 professionals, each with a unique set of skills and expertise.",
  ],
  quote: {
    text: "\"At Pinnacle, we believe that every home we build should be a masterpiece - a reflection of our clients' dreams and aspirations. That's why we're dedicated to pushing the boundaries of what's possible in construction and real estate.\"",
    name: "Prof. Kurt",
    role: "Founder and CEO",
    avatar: "/images/founder.png",
  },
  valuesIntro:
    "At Pinnacle, we're guided by a set of core values that shape our approach to every project we undertake. These values include:",
  values: [
    {
      name: "Quality",
      description:
        "We're committed to delivering exceptional quality in every aspect of our work, from design to construction to customer service.",
    },
    {
      name: "Innovation",
      description:
        "We're always looking for new and innovative ways to improve our processes, products, and services, ensuring that our clients receive the best possible experience.",
    },
    {
      name: "Customer Satisfaction",
      description:
        "We're dedicated to exceeding our clients' expectations, providing them with a personalized and tailored experience that meets their unique needs and preferences.",
    },
    {
      name: "Sustainability",
      description:
        "We're committed to building sustainable homes and communities that minimize our impact on the environment and promote a healthier, more sustainable future.",
    },
  ],
};

export const achievements = {
  title: "Our Achievements",
  description:
    "With the company now serving over 100 countries and available in 19 different languages. Our customer base is diverse and global, with a strong presence in Europe, Asia, and the Americas.",
  stats: [
    { value: "10K", label: "Clients" },
    { value: "500", label: "Projects" },
    { value: "19", label: "Languages" },
    { value: "1K+", label: "Employees" },
  ],
  awards: [
    { year: "2021", label: '"Sustainable Design Award" from (USGBC)' },
    { year: "2020", label: '"Builder of the Year" award' },
    { year: "2022", label: '"Top 50 Fastest-Growing Companies"' },
  ],
};

const TEAM_PHOTO = ["/images/founder.png", "/images/vp-operation.png", "/images/director-of-design.png", "/images/jane-doe.png", "/images/john-doe.png", "/images/emily-smith.png", "/images/sarah-K.png","/images/jane-doe.png","/images/john-doe.png","/images/emily-smith.png","/images/sarah-K.png"];

export const team = {
  title: "Our experienced team",
  description:
    "With a diverse range of skills and expertise, our team is dedicated to delivering exceptional results and exceeding our clients' expectations.",
  members: [
    {
      id: "m1",
      name: "John Doe",
      role: "Founder and CEO",
      bio: "With over 20 years of experience in the construction and real estate industry, he has built a reputation for his unwavering commitment to quality and innovation.",
      photo: TEAM_PHOTO[0],
    },
    {
      id: "m2",
      name: "Jane Smith",
      role: "VP of Operations",
      bio: "Jane Smith is the driving force behind Pinnacle's day-to-day operations. Her ability to navigate complex challenges and find creative solutions has been instrumental in our growth.",
      photo: TEAM_PHOTO[1],
    },
    {
      id: "m3",
      name: "Michael Johnson",
      role: "Director of Design",
      bio: "He has a unique ability to transform even the most ambitious visions into reality. His innovative approach and attention to detail have earned him the respect of our clients.",
      photo: TEAM_PHOTO[3],
    },
    {
      id: "m4",
      // TODO: confirm copy
      name: "Sarah Williams",
      role: "Lead Architect",
      bio: "Sarah brings a meticulous design sensibility to every Pinnacle project, balancing client vision with structural practicality.",
      photo: TEAM_PHOTO[2],
    },
    {
      id: "m5",
      // TODO: confirm copy
      name: "Robert Brown",
      role: "Construction Manager",
      bio: "Robert keeps every build on schedule and on budget, coordinating closely with crews and subcontractors on site.",
      photo: TEAM_PHOTO[5],
    },
    {
      id: "m6",
      // TODO: confirm copy
      name: "Laura Davis",
      role: "Head of Property Management",
      bio: "Laura oversees Pinnacle's managed portfolio, ensuring every tenant and owner gets a responsive, well-run experience.",
      photo: TEAM_PHOTO[4],
    },
    {
      id: "m7",
      // TODO: confirm copy
      name: "Daniel Miller",
      role: "Development Director",
      bio: "Daniel leads Pinnacle's development pipeline, from site acquisition through entitlement and groundbreaking.",
      photo: TEAM_PHOTO[6],
    },
    {
      id: "m8",
      // TODO: confirm copy
      name: "Emma Wilson",
      role: "Marketing Director",
      bio: "Emma shapes how Pinnacle tells its story, from project launches to the brand's community presence.",
      photo: TEAM_PHOTO[7]
    },
    {
      id: "m9",
      // TODO: confirm copy
      name: "James Taylor",
      role: "Finance Director",
      bio: "James manages Pinnacle's financial planning and investment partnerships across every active development.",
      photo: TEAM_PHOTO[8],
    },
  ],
};
