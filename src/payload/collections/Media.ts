import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateMedia, revalidateMediaDelete } from "@/payload/hooks/revalidate";
import { validateFileSize } from "@/payload/hooks/validateFileSize";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Image", plural: "Image library" },
  admin: {
    group: GROUPS.content,
    useAsTitle: "filename",
    defaultColumns: ["filename", "alt", "width", "height", "updatedAt"],
    listSearchableFields: ["filename", "alt"],
    description: "Every picture used on the site. JPG, PNG, WebP or AVIF, up to 8 MB. Main images look best at 1600 px wide or more.",
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    beforeValidate: [validateFileSize],
    afterChange: [revalidateMedia],
    afterDelete: [revalidateMediaDelete],
  },
  upload: {
    // Used only when Vercel Blob is not configured (see payload.config.ts).
    staticDir: "public/media",
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    focalPoint: true,
    adminThumbnail: "thumbnail",
    imageSizes: [
      { name: "thumbnail", width: 400, formatOptions: { format: "webp", options: { quality: 80 } } },
      { name: "card", width: 800, formatOptions: { format: "webp", options: { quality: 80 } } },
      { name: "hero", width: 1600, formatOptions: { format: "webp", options: { quality: 80 } } },
      { name: "full", width: 2400, formatOptions: { format: "webp", options: { quality: 80 } } },
    ],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      label: "Description",
      admin: {
        placeholder: "Stone and timber house at dusk",
        description: "Say what is in the picture. Screen readers and Google rely on it.",
      },
    },
  ],
};
