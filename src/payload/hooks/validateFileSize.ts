import type { CollectionBeforeValidateHook } from "payload";

const MAX_BYTES = 8 * 1024 * 1024;

export const validateFileSize: CollectionBeforeValidateHook = ({ req, data }) => {
  const size = req.file?.size;
  if (typeof size === "number" && size > MAX_BYTES) {
    throw new Error("File exceeds the 8 MB upload limit.");
  }
  return data;
};
