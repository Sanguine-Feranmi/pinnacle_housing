import type { Field } from "payload";

export const seoField: Field = {
  name: "seo",
  type: "group",
  admin: {
    position: "sidebar",
  },
  fields: [
    { name: "metaTitle", type: "text" },
    { name: "metaDescription", type: "textarea" },
    { name: "ogImage", type: "upload", relationTo: "media" },
  ],
};
