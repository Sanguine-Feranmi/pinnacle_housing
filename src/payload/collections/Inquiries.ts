import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin, isAdminFieldLevel } from "@/payload/access/isAdmin";
import { denyAll } from "@/payload/access/denyAll";

export const Inquiries: CollectionConfig = {
  slug: "inquiries",
  defaultSort: "-createdAt",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "service", "status", "createdAt"],
  },
  access: {
    // Created only via the custom /api/inquiries route handler, using the
    // Local API with overrideAccess: true — never through Payload's own
    // public REST API.
    create: denyAll,
    read: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "countryCode", type: "text" },
    { name: "phone", type: "text", required: true },
    { name: "email", type: "text", required: true },
    { name: "budget", type: "text" },
    { name: "location", type: "text" },
    { name: "service", type: "text", required: true },
    { name: "message", type: "textarea" },
    { name: "consent", type: "checkbox", required: true },
    { name: "consentAt", type: "date", required: true },
    {
      name: "source",
      type: "select",
      required: true,
      options: ["services-page", "contact-page", "other"],
    },
    { name: "sourcePath", type: "text" },
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      options: ["new", "contacted", "qualified", "closed"],
    },
    { name: "internalNotes", type: "textarea", access: { read: isAdminFieldLevel, update: isAdminFieldLevel } },
    { name: "ipHash", type: "text", admin: { readOnly: true } },
    { name: "userAgent", type: "text", maxLength: 300, admin: { readOnly: true } },
    { name: "emailStatus", type: "select", defaultValue: "sent", options: ["sent", "failed"], admin: { readOnly: true } },
  ],
};
