import type { GlobalConfig, Field } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";

const linkField: Field = {
  name: "cta",
  type: "group",
  fields: [
    { name: "label", type: "text", required: true },
    { name: "href", type: "text", required: true },
  ],
};

const sectionHeadingFields: Field[] = [
  { name: "title", type: "text", required: true },
  { name: "description", type: "textarea" },
];

export const HomePage: GlobalConfig = {
  slug: "homePage",
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("home")],
  },
  fields: [
    {
      name: "hero",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea", required: true },
        { ...linkField, name: "primaryCta" },
        { ...linkField, name: "secondaryCta" },
        { name: "image", type: "upload", relationTo: "media", required: true },
        {
          name: "floatingReviews",
          type: "array",
          maxRows: 2,
          fields: [
            { name: "avatar", type: "upload", relationTo: "media" },
            { name: "rating", type: "number", min: 0, max: 5 },
            { name: "text", type: "text", required: true },
            { name: "name", type: "text", required: true },
            { name: "role", type: "text" },
          ],
        },
      ],
    },
    {
      name: "aboutBanner",
      type: "group",
      fields: [
        { name: "titleStart", type: "text", required: true },
        { name: "titleEnd", type: "text", required: true },
        { name: "description", type: "textarea", required: true },
        { ...linkField },
        {
          name: "decorativeImages",
          type: "array",
          maxRows: 2,
          fields: [{ name: "image", type: "upload", relationTo: "media", required: true }],
        },
      ],
    },
    {
      name: "ratingSummary",
      type: "group",
      fields: [
        { name: "score", type: "number", required: true },
        { name: "outOf", type: "number", defaultValue: 5 },
        { name: "label", type: "text", required: true },
        {
          name: "avatars",
          type: "array",
          maxRows: 4,
          fields: [{ name: "image", type: "upload", relationTo: "media", required: true }],
        },
      ],
    },
    { name: "featuredProjectsSection", type: "group", fields: sectionHeadingFields },
    { name: "servicesSection", type: "group", fields: sectionHeadingFields },
    { name: "testimonialsSection", type: "group", fields: sectionHeadingFields },
    { name: "latestNewsSection", type: "group", fields: sectionHeadingFields },
    { name: "faqSection", type: "group", fields: sectionHeadingFields },
    {
      name: "ctaBanner",
      type: "group",
      fields: [
        { name: "titleLine1", type: "text", required: true },
        { name: "titleLine2", type: "text" },
        { ...linkField },
      ],
    },
  ],
};
