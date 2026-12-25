// Built-in headings and copy for each page. The website shows these until the
// matching page has been saved in the admin (see lib/content), and the seed
// script copies them there.

export const homeSections = {
  projects: {
    title: "Featured Projects",
    description:
      "we've built a reputation for delivering exceptional results and exceeding our clients' expectations. From luxurious residential homes to state-of-the-art commercial properties, our team of experts is dedicated to bringing your vision to life.",
  },
  services: {
    title: "Quality service you get",
    description:
      "At Pinnacle, we offer a wide range of services to cater to your unique needs. From residential construction to commercial development, we've got you covered.",
  },
  testimonials: {
    title: "What Our Clients Say",
    description:
      "At Pinnacle, we're not just building structures - we're building relationships. Here's what some of our satisfied clients have to say about their experience with us.",
  },
  news: {
    title: "Latest News",
    description:
      "We've built a reputation for delivering exceptional results and exceeding our clients' expectations. From luxurious residential homes to state-of-the-art commercial properties, our team of experts is dedicated to bringing your vision to life.",
  },
  faq: { title: "Frequently Asked Questions" },
};

export const projectsPage = {
  mapImage: { src: "/images/project-home.png", alt: "Aerial map of Pinnacle project locations" },
  title: "Our Exceptional Projects",
  description:
    "Explore our portfolio to see the breadth and quality of our work, and get inspired to start your own dream project.",
};

export const blogPage = {
  title: "Get the Latest News",
  description:
    "At Pinnacle, we're passionate about sharing our knowledge and expertise with our audience. Our blog is dedicated to providing valuable insights, tips, and trends in the construction and real estate industries.",
  listingTitle: "Latest News",
};

export const contactPage = {
  title: ["Contact Us"],
  description:
    "We value your feedback and would love to hear from you. Whether you have a question, a comment, or a suggestion, we're here to listen and help in any way we can.",
  images: [{ src: "/images/contact.png", alt: "Outdoor lounge designed by Pinnacle" }],
};
