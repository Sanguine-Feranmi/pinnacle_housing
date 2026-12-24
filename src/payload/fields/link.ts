// Links typed by staff end up in href attributes, so only real destinations
// are accepted (never "javascript:").
export const validateLink = (value: unknown): string | true => {
  if (typeof value !== "string" || !value) return "Enter where the button goes, such as /projects.";
  if (/^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i.test(value)) return true;
  return "Start with / for a page on this site (like /projects) or https:// for another site.";
};

export const validateOptionalUrl = (value: unknown): string | true => {
  if (!value) return true;
  if (typeof value === "string" && /^https?:\/\/[^\s.]+\.\S+$/i.test(value)) return true;
  return "Paste the full address, starting with https://";
};
