// All Blog / News copy and placeholder data. Mirrors the shape lib/api/blog.js
// will later read from a real backend instead of this file.

const POST_IMAGE = ["/images/services.png", "/images/featured-project-1.png", "/images/featured-project-2.png", "/images/featured-project-3.png", "/images/featured-project-4.png", "/images/featured-project-5.png", "/images/featured-project-6.png"];
const DEFAULT_AUTHOR = { name: "Mira", avatar: "https://placehold.co/64x64/1A1A1A/FFFFFF?text=M"};

// Segmented filter options shown on the listing. "value" is what a post's
// filterTags entries reference.
export const categories = [
  { value: "all", label: "ALL" },
  { value: "home-design", label: "Home Design" },
  { value: "sustainability", label: "Sustainability" },
  { value: "renovation", label: "Renovation" },
];

// Maps a post's badge category label to the filter tag(s) it belongs under.
// TODO: confirm this mapping with the client
export const categoryFilterMap = {
  "Green Building": ["sustainability"],
  "Home Improvement": ["renovation"],
  "Home Design": ["home-design"],
  "Smart Tech": ["home-design"],
  "Smart Homes": ["sustainability"],
};

// Cards cycle through POST_IMAGE in order. The pick must be the same on the
// server and in the browser (so no Math.random()), or images swap on load.
let postCount = 0;

function post({
  id,
  title,
  category,
  excerpt,
  date,
  featured = false,
  intro,
  author = DEFAULT_AUTHOR,
  image = POST_IMAGE[postCount++ % POST_IMAGE.length],
  // The detail page hero is the card's own image unless a post sets one.
  heroImage = image,
  heroImageAlt,
  sections,
}) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return {
    id,
    slug,
    title,
    excerpt,
    category,
    filterTags: categoryFilterMap[category] ?? [],
    date,
    image,
    imageAlt: title,
    featured,
    href: `/news/${slug}`,

    intro: intro ?? excerpt,
    author,
    heroImage,
    heroImageAlt: heroImageAlt ?? `${title} hero`,
    sections: sections ?? [
      {
        id: "overview",
        heading: "Overview",
        paragraphs: [excerpt],
      },
    ],
  };
}

export const posts = [
  post({
    id: "featured-1",
    title: "The Future of Smart Homes",
    category: "Smart Tech",
    excerpt:
      "From voice-controlled assistants to automated lighting systems, we'll dive into the latest trends and innovations that are making our homes smarter and more convenient. In this blog post, we explore the latest advancements in smart home technology and how it's changing the way we live.",
    date: "2022-05-10",
    featured: true,
  }),
  post({
    id: "featured-2",
    title: "Benefits of Energy-Efficient Homes",
    category: "Smart Homes",
    excerpt:
      "In this blog post, we'll discuss how energy-efficient homes can benefit both the environment and your wallet. We'll explore the latest technologies and strategies for making your home more efficient, from insulation to solar panels.",
    date: "2022-05-10",
    featured: true,
    intro:
      "In this blog post, we discuss the importance of energy-efficient homes and how they can benefit both the environment and your wallet. We'll explore the latest energy-efficient technologies and provide tips on how to make your home more energy-efficient, from insulation to solar panels.",
    heroImageAlt:
      "Modern living room with a sage-green sectional sofa, a round timber coffee table and vertical wood slats",
    sections: [
      {
        id: "intro-1",
        paragraphs: [
          "As the world becomes increasingly aware of the importance of sustainability and reducing our carbon footprint, energy-efficient homes have become a top priority for many homeowners and builders. But what exactly are the benefits of energy-efficient homes, and how can you incorporate them into your own home?",
          "In this blog post, we'll explore the benefits of energy-efficient homes, from cost savings to environmental benefits, and provide tips on how to make your home more energy-efficient.",
        ],
      },
      {
        id: "cost-of-living",
        heading: "Cost of living",
        paragraphs: [
          "One of the most significant benefits of energy-efficient homes is the cost savings they provide. By reducing energy consumption, you can lower your utility bills and save money on your energy costs. According to the U.S. Department of Energy, energy-efficient homes can save homeowners up to 30% on their energy bills.",
        ],
      },
      {
        id: "environmental-benefits",
        heading: "Environmental Benefits",
        paragraphs: [
          "Energy-efficient homes also have a significant impact on the environment. By reducing energy consumption, you can help reduce greenhouse gas emissions and contribute to a cleaner, healthier environment. In fact, the U.S. Environmental Protection Agency estimates that energy-efficient homes can reduce carbon dioxide emissions by up to 2.5 million tons per year.",
        ],
      },
      {
        id: "improved-health-and-comfort",
        heading: "Improved Health and Comfort",
        paragraphs: [
          "Energy-efficient homes can also improve your health and comfort. By reducing energy consumption, you can create a healthier and more comfortable living space. This is because energy-efficient homes are designed to reduce indoor air pollution and provide better ventilation, which can help reduce the risk of respiratory problems and other health issues.",
        ],
      },
      {
        id: "tips-for-making-your-home-more-energy-efficient",
        heading: "Tips for Making Your Home More Energy-Efficient",
        paragraphs: ["So, how can you make your home more energy-efficient? Here are some tips to get you started:"],
        list: {
          ordered: true,
          items: [
            "Seal Air Leaks: One of the simplest ways to make your home more energy-efficient is to seal air leaks. This can be done by caulking and weatherstripping around doors and windows, and by installing door sweeps and threshold seals.",
            "Upgrade to Energy-Efficient Appliances: Energy-efficient appliances can help reduce energy consumption and save you money on your utility bills. Look for appliances with the ENERGY STAR label, which indicates that they meet energy efficiency standards set by the U.S. Environmental Protection Agency.",
            "Install Solar Panels: Solar panels can help reduce your energy consumption and provide a sustainable source of energy. In fact, the U.S. Department of Energy estimates that solar panels can save homeowners up to 50% on their energy bills.",
            "Improve Insulation: Proper insulation can help reduce energy consumption and keep your home warm in the winter and cool in the summer. Look for insulation with a high R-value, which indicates its ability to resist heat flow.",
            "Use Energy-Efficient Lighting: Energy-efficient lighting, such as LED bulbs, can help reduce energy consumption and provide a sustainable source of lighting. Look for lighting with the ENERGY STAR label, which indicates that it meets energy efficiency standards set by the U.S. Environmental Protection Agency.",
          ],
        },
      },
      {
        id: "conclusion",
        heading: "Conclusion",
        paragraphs: [
          "In conclusion, energy-efficient homes offer a range of benefits, from cost savings to environmental benefits, and can even increase your property value. By incorporating energy-efficient features into your home, you can create a healthier, more comfortable, and more sustainable living space. Whether you're a homeowner or a builder, there are many ways to make your home more energy-efficient, and we hope this blog post has provided you with some valuable tips and insights to get you started.",
        ],
      },
    ],
  }),
  post({
    id: "featured-3",
    // TODO: confirm copy — placeholder, not visible in the design
    title: "Designing for Multigenerational Living",
    category: "Home Design",
    // TODO: confirm copy
    excerpt:
      "More families are building homes that work for multiple generations under one roof. We look at the layout choices, shared spaces, and privacy considerations that make multigenerational homes work.",
    date: "2022-06-02",
    featured: true,
  }),

  post({
    id: "post-1",
    title: "The Benefits of Sustainable Building Practices",
    category: "Green Building",
    // TODO: confirm copy
    excerpt:
      "Sustainable building practices aren't just good for the planet - they can also lower long-term costs and improve the health of everyone who lives or works in the building.",
    date: "2023-02-20",
  }),
  post({
    id: "post-2",
    title: "5 Ways to Increase Your Home's Value",
    category: "Home Improvement",
    // TODO: confirm copy
    excerpt:
      "A few targeted upgrades can meaningfully raise your home's resale value. We walk through five of the most effective improvements homeowners can make.",
    date: "2022-05-10",
  }),
  post({
    id: "post-3",
    // TODO: confirm copy — "build" kept lowercase as shown in the design
    title: "How to Plan and build Your Dream Home",
    category: "Home Design",
    // TODO: confirm copy
    excerpt:
      "Planning a custom home starts long before the first wall goes up. Here's how to approach the process so the finished home matches your vision.",
    date: "2023-01-15",
  }),
  post({
    id: "post-4",
    // TODO: confirm copy
    title: "Smart Lighting Ideas for Every Room",
    category: "Smart Tech",
    // TODO: confirm copy
    excerpt:
      "Smart lighting can change the mood of a room at the tap of a button. We round up ideas for every room in the house.",
    date: "2023-03-04",
  }),
  post({
    id: "post-5",
    // TODO: confirm copy
    title: "Reducing Your Home's Carbon Footprint",
    category: "Green Building",
    // TODO: confirm copy
    excerpt:
      "Small changes add up. Here are the upgrades that make the biggest dent in your home's carbon footprint.",
    date: "2023-04-11",
  }),
  post({
    id: "post-6",
    // TODO: confirm copy
    title: "Kitchen Renovation Trends for 2023",
    category: "Home Improvement",
    // TODO: confirm copy
    excerpt:
      "From warm wood tones to statement lighting, these are the kitchen renovation trends we're seeing the most this year.",
    date: "2023-05-22",
  }),
  post({
    id: "post-7",
    // TODO: confirm copy
    title: "Open-Concept vs. Defined Rooms",
    category: "Home Design",
    // TODO: confirm copy
    excerpt:
      "Open floor plans aren't right for every household. We compare the tradeoffs against more traditionally defined rooms.",
    date: "2023-06-18",
  }),
  post({
    id: "post-8",
    // TODO: confirm copy
    title: "Automating Your Home's Climate Control",
    category: "Smart Homes",
    // TODO: confirm copy
    excerpt:
      "A smart thermostat and a bit of automation can cut your energy bill while keeping every room comfortable.",
    date: "2023-07-09",
  }),
  post({
    id: "post-9",
    // TODO: confirm copy
    title: "Choosing Sustainable Building Materials",
    category: "Green Building",
    // TODO: confirm copy
    excerpt:
      "Not all sustainable materials are created equal. Here's what to weigh when choosing what to build with.",
    date: "2023-08-14",
  }),
  post({
    id: "post-10",
    // TODO: confirm copy
    title: "Bathroom Remodels That Pay Off",
    category: "Home Improvement",
    // TODO: confirm copy
    excerpt:
      "A well-planned bathroom remodel is one of the most reliable ways to add value to a home.",
    date: "2023-09-02",
  }),
  post({
    id: "post-11",
    // TODO: confirm copy
    title: "Designing a Home Office That Works",
    category: "Home Design",
    // TODO: confirm copy
    excerpt:
      "Remote work is here to stay. We cover the layout and lighting choices that make a home office actually usable.",
    date: "2023-10-05",
  }),
  post({
    id: "post-12",
    // TODO: confirm copy
    title: "The Rise of Smart Security Systems",
    category: "Smart Tech",
    // TODO: confirm copy
    excerpt:
      "Smart locks, cameras, and sensors have made whole-home security more accessible than ever.",
    date: "2023-11-01",
  }),
];
