import type { Field } from "payload";

export const seoField: Field = {
  name: "seo",
  type: "group",
  label: "Search engines and social sharing",
  admin: {
    description: "All optional. Anything left empty uses the title, intro and main image.",
  },
  fields: [
    {
      name: "metaTitle",
      type: "text",
      label: "Search title",
      maxLength: 70,
      admin: { description: "Shown as the blue link on Google. Up to 60 characters usually fits." },
    },
    {
      name: "metaDescription",
      type: "textarea",
      label: "Search description",
      maxLength: 200,
      admin: { description: "The text under the link. Up to 160 characters usually fits." },
    },
    {
      name: "ogImage",
      type: "upload",
      relationTo: "media",
      label: "Sharing image",
      admin: { description: "Shown when the page is shared on WhatsApp, Facebook or LinkedIn. Best at 1200 x 630." },
    },
  ],
};
