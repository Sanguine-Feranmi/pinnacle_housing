import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";
import { validateOptionalUrl } from "@/payload/fields/link";

const social = (name: string, label: string, placeholder: string) => ({
  name,
  type: "text" as const,
  label,
  validate: validateOptionalUrl,
  admin: { placeholder },
});

export const SiteSettings: GlobalConfig = {
  slug: "siteSettings",
  label: "Site settings",
  admin: { group: GROUPS.settings, description: "Details used across the whole website." },
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("settings")],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Contact details",
          fields: [
            {
              name: "contact",
              type: "group",
              label: false,
              admin: { hideGutter: true },
              fields: [
                { name: "email", type: "email", required: true, admin: { description: "Public. Shown on the Contact page." } },
                {
                  type: "row",
                  fields: [
                    {
                      name: "phone",
                      type: "text",
                      required: true,
                      label: "Phone, as shown",
                      admin: { width: "50%", placeholder: "+234 (902) 969-4787" },
                    },
                    {
                      name: "phoneE164",
                      type: "text",
                      required: true,
                      label: "Phone, as dialled",
                      validate: (value: unknown) =>
                        (typeof value === "string" && /^\+[1-9]\d{6,14}$/.test(value)) ||
                        "Start with + and the country code, digits only: +2349029694787",
                      admin: { width: "50%", placeholder: "+2349029694787", description: "Used when someone taps the number." },
                    },
                  ],
                },
                { name: "address", type: "text", required: true, label: "Office address" },
                {
                  name: "mapsUrl",
                  type: "text",
                  label: "Google Maps link",
                  validate: validateOptionalUrl,
                  admin: { description: "Optional. Empty = a search for the address above." },
                },
              ],
            },
          ],
        },
        {
          label: "Social media",
          description: "An icon only appears on the website when its link is filled in.",
          fields: [
            {
              name: "socials",
              type: "group",
              label: false,
              admin: { hideGutter: true },
              fields: [
                social("facebook", "Facebook", "https://facebook.com/pinnacle"),
                social("x", "X (Twitter)", "https://x.com/pinnacle"),
                social("linkedin", "LinkedIn", "https://linkedin.com/company/pinnacle"),
                social("instagram", "Instagram", "https://instagram.com/pinnacle"),
                social("youtube", "YouTube", "https://youtube.com/@pinnacle"),
              ],
            },
          ],
        },
        {
          label: "Inquiry form",
          fields: [
            {
              name: "inquiryRecipients",
              type: "array",
              label: "Email new inquiries to",
              labels: { singular: "Address", plural: "Addresses" },
              // Staff addresses: this global is otherwise readable by anyone.
              access: { read: ({ req }) => Boolean(req.user) },
              admin: { components: { RowLabel: "/payload/admin/RowLabel#RowLabel" } },
              fields: [{ name: "email", type: "email", required: true }],
            },
            {
              name: "inquiryForm",
              type: "group",
              label: "Choices in the form",
              admin: { description: "The services in the form come from Content, Services." },
              fields: [
                {
                  name: "budgets",
                  type: "array",
                  labels: { singular: "Budget", plural: "Budgets" },
                  admin: { components: { RowLabel: "/payload/admin/RowLabel#RowLabel" } },
                  fields: [{ name: "label", type: "text", required: true }],
                },
                {
                  name: "locations",
                  type: "array",
                  label: "Preferred locations",
                  labels: { singular: "Location", plural: "Locations" },
                  admin: { components: { RowLabel: "/payload/admin/RowLabel#RowLabel" } },
                  fields: [{ name: "label", type: "text", required: true }],
                },
              ],
            },
          ],
        },
        {
          label: "Footer",
          fields: [
            {
              name: "footerCopyrightTemplate",
              type: "text",
              label: "Copyright line",
              defaultValue: "@{year} Pinnacle. All Rights Reserved.",
              admin: { description: "{year} becomes the current year." },
            },
          ],
        },
      ],
    },
  ],
};
