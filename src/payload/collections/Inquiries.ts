import type { CollectionBeforeChangeHook, CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { GROUPS } from "@/payload/admin/groups";
import { INQUIRY_STATUSES, statusLabel } from "@/payload/admin/inquiryStatus";
import { csvExportEndpoint } from "@/payload/endpoints/csvExport";

// Adds a line to the lead's history whenever its status or owner changes, so
// the team can see who did what without writing it down.
const recordHistory: CollectionBeforeChangeHook = async ({ data, originalDoc, operation, req }) => {
  const by = req.user?.name ?? "Website";
  const at = new Date().toISOString();

  if (operation === "create") {
    return { ...data, history: [{ event: req.user ? "Added by hand" : "Received from the website", by, at }] };
  }

  const events: string[] = [];
  if (data.status && data.status !== originalDoc?.status) {
    events.push(`Status: ${statusLabel(originalDoc?.status)} to ${statusLabel(data.status)}`);
  }

  const idOf = (value: unknown) => (value && typeof value === "object" ? (value as { id: number }).id : value) ?? null;
  if ("assignedTo" in data && idOf(data.assignedTo) !== idOf(originalDoc?.assignedTo)) {
    const id = idOf(data.assignedTo) as number | null;
    const owner = id ? await req.payload.findByID({ collection: "users", id, req, disableErrors: true }) : null;
    events.push(owner ? `Assigned to ${owner.name}` : "Unassigned");
  }

  // Always rebuilt from the stored copy, so the log can't be edited.
  return {
    ...data,
    history: [...(originalDoc?.history ?? []), ...events.map((event) => ({ event, by, at }))],
  };
};

export const Inquiries: CollectionConfig = {
  slug: "inquiries",
  labels: { singular: "Inquiry", plural: "Inquiries" },
  defaultSort: "-createdAt",
  admin: {
    group: GROUPS.leads,
    useAsTitle: "name",
    defaultColumns: ["name", "status", "service", "budget", "phone", "assignedTo", "createdAt"],
    listSearchableFields: ["name", "email", "phone", "message"],
    description: "Everyone who filled in the website form. Use \"Create new\" for people who call or walk in.",
    components: {
      beforeListTable: ["/payload/admin/ExportButton#ExportButton"],
    },
  },
  access: {
    // Staff only. Website submissions arrive through the form's own route
    // (app/(frontend)/api/forms/inquiry), never Payload's public REST API.
    create: isAdminOrEditor,
    read: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [recordHistory],
  },
  endpoints: [
    csvExportEndpoint({
      collection: "inquiries",
      searchFields: ["name", "email", "phone", "message"],
      columns: [
        ["Received", (d) => d.createdAt],
        ["Name", (d) => d.name],
        ["Email", (d) => d.email],
        ["Phone", (d) => d.phone],
        ["Service", (d) => d.service],
        ["Budget", (d) => d.budget],
        ["Preferred location", (d) => d.location],
        ["Message", (d) => d.message],
        ["Status", (d) => statusLabel(d.status as string)],
        ["Assigned to", (d) => (d.assignedTo as { name?: string } | null)?.name],
        ["Follow up on", (d) => d.followUpAt],
        ["Notes", (d) => d.internalNotes],
        ["Source", (d) => d.source],
      ],
    }),
  ],
  fields: [
    {
      name: "quickActions",
      type: "ui",
      admin: { components: { Field: "/payload/admin/LeadActions#LeadActions" } },
    },
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true, admin: { width: "34%" } },
        { name: "email", type: "email", required: true, admin: { width: "33%" } },
        {
          name: "phone",
          type: "text",
          required: true,
          admin: { width: "33%", description: "Include the country code, like +2348031234567." },
        },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "service", type: "text", required: true, label: "Interested in", admin: { width: "34%" } },
        { name: "budget", type: "text", admin: { width: "33%" } },
        { name: "location", type: "text", label: "Preferred location", admin: { width: "33%" } },
      ],
    },
    { name: "message", type: "textarea", admin: { rows: 6 } },
    {
      name: "internalNotes",
      type: "textarea",
      label: "Team notes",
      admin: { rows: 6, description: "Only staff see this." },
    },
    {
      name: "history",
      type: "array",
      admin: {
        readOnly: true,
        initCollapsed: true,
        description: "Recorded automatically.",
        condition: (data) => Boolean(data?.id),
        components: { RowLabel: "/payload/admin/RowLabel#HistoryRowLabel" },
      },
      fields: [
        { name: "event", type: "text" },
        { name: "by", type: "text" },
        { name: "at", type: "date", admin: { date: { pickerAppearance: "dayAndTime" } } },
      ],
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "new",
      index: true,
      options: INQUIRY_STATUSES.map(({ label, value }) => ({ label, value })),
      admin: {
        position: "sidebar",
        isClearable: false,
        components: { Cell: "/payload/admin/StatusCell#StatusCell" },
      },
    },
    { name: "assignedTo", type: "relationship", relationTo: "users", admin: { position: "sidebar" } },
    {
      name: "followUpAt",
      type: "date",
      label: "Follow up on",
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayOnly" },
        description: "The dashboard reminds you when this day arrives.",
      },
    },
    {
      name: "source",
      type: "select",
      required: true,
      defaultValue: "manual",
      label: "Came from",
      options: [
        { label: "Services page", value: "services-page" },
        { label: "Contact page", value: "contact-page" },
        { label: "Other page", value: "other" },
        { label: "Phone or in person", value: "manual" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "consent",
      type: "checkbox",
      defaultValue: false,
      label: "Agreed to the Terms and Privacy Policy",
      admin: { position: "sidebar" },
    },
    { name: "consentAt", type: "date", admin: { hidden: true } },
    {
      name: "emailStatus",
      type: "select",
      label: "Email alert",
      options: [
        { label: "Sent", value: "sent" },
        { label: "Failed", value: "failed" },
        { label: "Email not set up", value: "skipped" },
      ],
      admin: { readOnly: true, position: "sidebar", condition: (data) => Boolean(data?.emailStatus) },
    },
    { name: "countryCode", type: "text", admin: { hidden: true } },
    { name: "sourcePath", type: "text", admin: { hidden: true } },
    { name: "ipHash", type: "text", admin: { hidden: true } },
    { name: "userAgent", type: "text", maxLength: 300, admin: { hidden: true } },
  ],
};
