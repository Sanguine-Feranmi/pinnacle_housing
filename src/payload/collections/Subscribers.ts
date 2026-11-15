import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { denyAll } from "@/payload/access/denyAll";

export const Subscribers: CollectionConfig = {
  slug: "subscribers",
  admin: {
    useAsTitle: "email",
    defaultColumns: ["email", "status", "createdAt"],
  },
  access: {
    // Created/updated only via the custom /api/newsletter route handlers.
    create: denyAll,
    read: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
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
      options: ["subscribed", "unsubscribed"],
    },
    { name: "consentAt", type: "date", required: true },
    { name: "source", type: "text" },
    {
      name: "unsubscribeToken",
      type: "text",
      unique: true,
      index: true,
      admin: { hidden: true },
    },
  ],
};
