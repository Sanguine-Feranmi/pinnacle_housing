import type { Field, GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { GROUPS } from "@/payload/admin/groups";
import { validateLink } from "@/payload/fields/link";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";

const button = (name: string, label: string): Field => ({
  name,
  type: "group",
  label,
  admin: { hideGutter: true },
  fields: [
    {
      type: "row",
      fields: [
        { name: "label", type: "text", required: true, label: "Text", admin: { width: "50%" } },
        {
          name: "href",
          type: "text",
          required: true,
          label: "Goes to",
          validate: validateLink,
          admin: { width: "50%", placeholder: "/projects" },
        },
      ],
    },
  ],
});

const section = (name: string, label: string, hasDescription = true): Field => ({
  type: "collapsible",
  label,
  fields: [
    {
      name,
      type: "group",
      label: false,
      admin: { hideGutter: true },
      fields: [
        { name: "title", type: "text", required: true, label: "Heading" },
        ...(hasDescription ? [{ name: "description", type: "textarea" } as Field] : []),
      ],
    },
  ],
});

export const HomePage: GlobalConfig = {
  slug: "homePage",
  label: "Home page",
  admin: { group: GROUPS.pages, description: "Words and pictures on the Home page. Projects, services, testimonials, posts and FAQs are edited under Content." },
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("home")],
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
                { name: "title", type: "textarea", required: true, label: "Headline", admin: { rows: 3, description: "Press Enter to start a new line on the site." } },
                { name: "description", type: "textarea", required: true },
                button("primaryCta", "Orange button"),
                button("secondaryCta", "Dark button"),
                {
                  name: "image",
                  type: "upload",
                  relationTo: "media",
                  required: true,
                  label: "Tower picture",
                  admin: { description: "Use a tall PNG with a transparent background." },
                },
                {
                  name: "floatingReviews",
                  type: "array",
                  label: "Reviews over the picture",
                  labels: { singular: "Review", plural: "Reviews" },
                  maxRows: 2,
                  admin: { components: { RowLabel: "/payload/admin/RowLabel#RowLabel" } },
                  fields: [
                    { name: "text", type: "text", required: true, label: "Quote", admin: { description: "Up to about 50 characters fits the card." } },
                    {
                      type: "row",
                      fields: [
                        { name: "name", type: "text", required: true, admin: { width: "34%" } },
                        { name: "role", type: "text", label: "Job title", admin: { width: "33%" } },
                        { name: "rating", type: "number", min: 0, max: 5, defaultValue: 5, label: "Stars", admin: { width: "33%", step: 0.5 } },
                      ],
                    },
                    { name: "avatar", type: "upload", relationTo: "media", label: "Photo" },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Orange banner",
          fields: [
            {
              name: "aboutBanner",
              type: "group",
              label: false,
              admin: { hideGutter: true },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "titleStart", type: "text", required: true, label: "Headline before the pill shape", admin: { width: "50%" } },
                    { name: "titleEnd", type: "text", required: true, label: "Headline after the pill shape", admin: { width: "50%" } },
                  ],
                },
                { name: "description", type: "textarea", required: true },
                button("cta", "Button"),
                {
                  name: "decorativeImages",
                  type: "array",
                  label: "Side pictures",
                  labels: { singular: "Picture", plural: "Pictures" },
                  maxRows: 2,
                  admin: { description: "First is bottom left, second is top right. Computers only." },
                  fields: [{ name: "image", type: "upload", relationTo: "media", required: true }],
                },
              ],
            },
            {
              name: "ratingSummary",
              type: "group",
              label: "Star rating",
              admin: { description: "Also shown above the testimonials." },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "score", type: "number", required: true, min: 0, max: 5, admin: { width: "25%", step: 0.1 } },
                    { name: "outOf", type: "number", defaultValue: 5, label: "Out of", admin: { width: "25%" } },
                    { name: "label", type: "text", required: true, label: "Text after the score", admin: { width: "50%" } },
                  ],
                },
                {
                  name: "avatars",
                  type: "array",
                  label: "Faces",
                  labels: { singular: "Face", plural: "Faces" },
                  maxRows: 4,
                  fields: [{ name: "image", type: "upload", relationTo: "media", required: true }],
                },
              ],
            },
          ],
        },
        {
          label: "Section headings",
          fields: [
            section("featuredProjectsSection", "Featured projects"),
            section("servicesSection", "Services"),
            section("testimonialsSection", "Testimonials"),
            section("latestNewsSection", "Latest news"),
            section("faqSection", "FAQs", false),
          ],
        },
        {
          label: "Bottom banner",
          description: "Appears at the end of most pages.",
          fields: [
            {
              name: "ctaBanner",
              type: "group",
              label: false,
              admin: { hideGutter: true },
              fields: [
                { name: "titleLine1", type: "text", required: true, label: "Headline, first line" },
                { name: "titleLine2", type: "text", label: "Headline, second line" },
                button("cta", "Button"),
              ],
            },
          ],
        },
      ],
    },
  ],
};
