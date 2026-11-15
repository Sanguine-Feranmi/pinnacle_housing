import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { validateFileSize } from "@/payload/hooks/validateFileSize";

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    beforeValidate: [validateFileSize],
  },
  upload: {
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    focalPoint: true,
    imageSizes: [
      { name: "thumbnail", width: 400, formatOptions: { format: "webp", options: { quality: 80 } } },
      { name: "card", width: 800, formatOptions: { format: "webp", options: { quality: 80 } } },
      { name: "hero", width: 1600, formatOptions: { format: "webp", options: { quality: 80 } } },
      { name: "full", width: 2400, formatOptions: { format: "webp", options: { quality: 80 } } },
    ],
  },
  fields: [
    { name: "alt", type: "text", required: true },
    { name: "caption", type: "text" },
  ],
};
