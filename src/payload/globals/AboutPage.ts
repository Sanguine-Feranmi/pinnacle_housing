import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";
import { legalEditor } from "@/payload/fields/richText";

export const AboutPage: GlobalConfig = {
  slug: "aboutPage",
  label: "About page",
  admin: { group: GROUPS.pages, description: "Team members are edited under Content." },
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("about")],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Top of page",
          fields: [
            {
              name: "hero",
              type: "group",
              label: false,
              admin: { hideGutter: true },
              fields: [
                { name: "title", type: "textarea", required: true, label: "Headline", admin: { rows: 2, description: "Press Enter to start a new line on the site." } },
                { name: "description", type: "textarea", required: true },
                {
                  name: "images",
                  type: "array",
                  labels: { singular: "Picture", plural: "Pictures" },
                  minRows: 2,
                  maxRows: 2,
                  admin: { description: "The first is wide, the second is narrow." },
                  fields: [{ name: "image", type: "upload", relationTo: "media", required: true }],
                },
              ],
            },
          ],
        },
        {
          label: "Story and values",
          fields: [
            {
              name: "story",
              type: "group",
              label: false,
              admin: { hideGutter: true },
              fields: [
                { name: "title", type: "textarea", required: true, label: "Heading", defaultValue: "Our Story\n& Values", admin: { rows: 2, description: "Press Enter to start a new line on the site." } },
                {
                  name: "paragraphs",
                  type: "richText",
                  editor: legalEditor,
                  required: true,
                  label: "Story",
                  admin: { description: "The founder's quote appears after the first paragraph." },
                },
                {
                  name: "founderQuote",
                  type: "group",
                  label: "Founder's quote",
                  fields: [
                    { name: "text", type: "textarea", required: true, label: "Quote" },
                    {
                      type: "row",
                      fields: [
                        { name: "name", type: "text", required: true, admin: { width: "50%" } },
                        { name: "role", type: "text", label: "Job title", admin: { width: "50%" } },
                      ],
                    },
                    { name: "avatar", type: "upload", relationTo: "media", label: "Photo" },
                  ],
                },
                { name: "valuesIntro", type: "textarea", label: "Introduction to the values" },
                {
                  name: "values",
                  type: "array",
                  labels: { singular: "Value", plural: "Values" },
                  admin: { initCollapsed: true, components: { RowLabel: "/payload/admin/RowLabel#RowLabel" } },
                  fields: [
                    { name: "name", type: "text", required: true },
                    { name: "description", type: "textarea", required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Achievements",
          fields: [
            {
              name: "achievements",
              type: "group",
              label: false,
              admin: { hideGutter: true },
              fields: [
                { name: "title", type: "text", required: true, label: "Heading" },
                { name: "description", type: "textarea" },
                {
                  name: "stats",
                  type: "array",
                  label: "Numbers",
                  labels: { singular: "Number", plural: "Numbers" },
                  maxRows: 4,
                  admin: { components: { RowLabel: "/payload/admin/RowLabel#RowLabel" } },
                  fields: [
                    {
                      type: "row",
                      fields: [
                        { name: "value", type: "text", required: true, admin: { width: "50%", placeholder: "500" } },
                        { name: "label", type: "text", required: true, admin: { width: "50%", placeholder: "Projects" } },
                      ],
                    },
                  ],
                },
                {
                  name: "awards",
                  type: "array",
                  labels: { singular: "Award", plural: "Awards" },
                  maxRows: 3,
                  admin: { components: { RowLabel: "/payload/admin/RowLabel#RowLabel" } },
                  fields: [
                    {
                      type: "row",
                      fields: [
                        { name: "year", type: "text", required: true, admin: { width: "30%" } },
                        { name: "label", type: "text", required: true, label: "Award", admin: { width: "70%" } },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Team heading",
          fields: [
            {
              name: "team",
              type: "group",
              label: false,
              admin: { hideGutter: true },
              fields: [
                { name: "title", type: "text", required: true, label: "Heading" },
                { name: "description", type: "textarea" },
              ],
            },
          ],
        },
      ],
    },
  ],
};
