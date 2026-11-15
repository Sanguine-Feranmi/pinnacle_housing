import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";
import { legalEditor } from "@/payload/fields/richText";

export const AboutPage: GlobalConfig = {
  slug: "aboutPage",
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("about")],
  },
  fields: [
    {
      name: "hero",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea", required: true },
        {
          name: "images",
          type: "array",
          minRows: 2,
          maxRows: 2,
          fields: [{ name: "image", type: "upload", relationTo: "media", required: true }],
        },
      ],
    },
    {
      name: "story",
      type: "group",
      fields: [
        { name: "paragraphs", type: "richText", editor: legalEditor, required: true },
        {
          name: "founderQuote",
          type: "group",
          fields: [
            { name: "text", type: "textarea", required: true },
            { name: "name", type: "text", required: true },
            { name: "role", type: "text" },
            { name: "avatar", type: "upload", relationTo: "media" },
          ],
        },
        { name: "valuesIntro", type: "textarea" },
        {
          name: "values",
          type: "array",
          fields: [
            { name: "name", type: "text", required: true },
            { name: "description", type: "textarea", required: true },
          ],
        },
      ],
    },
    {
      name: "achievements",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea" },
        {
          name: "stats",
          type: "array",
          maxRows: 4,
          fields: [
            { name: "value", type: "text", required: true },
            { name: "label", type: "text", required: true },
          ],
        },
        {
          name: "awards",
          type: "array",
          maxRows: 3,
          fields: [
            { name: "year", type: "text", required: true },
            { name: "label", type: "text", required: true },
          ],
        },
      ],
    },
    {
      name: "team",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea" },
      ],
    },
  ],
};
