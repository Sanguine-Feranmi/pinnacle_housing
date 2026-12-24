import { APIError, type CollectionBeforeValidateHook } from "payload";

const MAX_BYTES = 8 * 1024 * 1024;

export const validateFileSize: CollectionBeforeValidateHook = ({ req, data }) => {
  const size = req.file?.size;
  if (typeof size === "number" && size > MAX_BYTES) {
    // APIError with isPublic: the admin shows this text to the editor.
    throw new APIError(
      `This file is ${(size / 1024 / 1024).toFixed(1)} MB. Images can be up to 8 MB, so please resize it and try again.`,
      400,
      undefined,
      true
    );
  }
  return data;
};
