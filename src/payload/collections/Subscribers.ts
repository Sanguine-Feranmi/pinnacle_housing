import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { denyAll } from "@/payload/access/denyAll";
import { GROUPS } from "@/payload/admin/groups";
import { csvExportEndpoint } from "@/payload/endpoints/csvExport";

export const Subscribers: CollectionConfig = {
  slug: "subscribers",
  labels: { singular: "Newsletter subscriber", plural: "Newsletter subscribers" },
  defaultSort: "-createdAt",
  admin: {
    group: GROUPS.leads,
    useAsTitle: "email",
    defaultColumns: ["email", "status", "createdAt"],
    description: "People who signed up in the website footer.",
    components: {
      beforeListTable: ["/payload/admin/ExportButton#ExportButton"],
    },
  },
  access: {
    // Created only by the footer form (app/(frontend)/api/forms/newsletter).
    create: denyAll,
    read: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  endpoints: [
    csvExportEndpoint({
      collection: "subscribers",
      searchFields: ["email"],
      columns: [
        ["Email", (d) => d.email],
        ["Status", (d) => d.status],
        ["Signed up", (d) => d.consentAt],
        ["Source", (d) => d.source],
      ],
    }),
  ],
  fields: [
    {
      name: "email",
      type: "email",
      required: true,
      unique: true,
      index: true,
      hooks: {
        beforeValidate: [({ value }) => (typeof value === "string" ? value.toLowerCase() : value)],
      },
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "subscribed",
      options: [
        { label: "Subscribed", value: "subscribed" },
        { label: "Unsubscribed", value: "unsubscribed" },
      ],
    },
    {
      name: "consentAt",
      type: "date",
      required: true,
      label: "Signed up on",
      admin: { readOnly: true, position: "sidebar" },
    },
    { name: "source", type: "text", admin: { readOnly: true, position: "sidebar" } },
    {
      name: "unsubscribeToken",
      type: "text",
      unique: true,
      index: true,
      admin: { hidden: true },
      // A bearer secret: anyone holding it could unsubscribe the person.
      access: { read: () => false },
    },
  ],
};
