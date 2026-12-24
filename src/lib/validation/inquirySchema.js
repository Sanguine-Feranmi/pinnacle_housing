import { z } from "zod";
import { parsePhoneNumberWithError } from "libphonenumber-js";

// Shared between the client form (react-hook-form + zodResolver) and the
// /api/forms/inquiry route handler, so both sides validate the same payload.

const required = {
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  countryCode: z
    .string()
    .regex(/^\+\d{1,4}$/, "Invalid country code")
    .default("+234"),
  phone: z.string().trim().min(6, "Enter a valid phone number").max(20, "Enter a valid phone number"),
  email: z
    .string()
    .trim()
    .min(1, "Business email is required")
    .max(254, "Email is too long")
    .email("Enter a valid email address")
    .transform((value) => value.toLowerCase()),
  budget: z.string().min(1, "Please select a budget"),
  location: z.string().min(1, "Please select a preferred location"),
  service: z.string().min(1, "Please select a service"),
};

const optionalString = z.string().optional();

const message = z.string().max(1000, "Message must be 1000 characters or fewer").optional().default("");

const consent = z.boolean().refine((value) => value === true, {
  message: "You must agree to the Terms of Use and Privacy Policy",
});

export const ALL_FIELDS = ["name", "phone", "email", "budget", "location", "service", "message", "consent"];

// `fields` controls which keys are actually required: a key not listed is
// still accepted on the payload (so unused form state doesn't trip
// validation) but isn't enforced. `relaxLocation`, used by the Contact
// page's compact form (Preferred Location is mobile-only there), always
// keeps `location` optional regardless of `fields`.
export function createInquirySchema(fields = ALL_FIELDS, { relaxLocation = false } = {}) {
  const includesPhone = fields.includes("phone");

  return z.object({
    name: fields.includes("name") ? required.name : optionalString,
    countryCode: includesPhone ? required.countryCode : optionalString,
    phone: includesPhone ? required.phone : optionalString,
    email: fields.includes("email") ? required.email : optionalString,
    budget: fields.includes("budget") ? required.budget : optionalString,
    location: fields.includes("location") && !relaxLocation ? required.location : optionalString,
    service: fields.includes("service") ? required.service : optionalString,
    message,
    consent,
    source: z.enum(["services-page", "contact-page", "other"]).optional(),
    sourcePath: z.string().max(200).optional(),
    website: z.string().max(200).optional().default(""),
    turnstileToken: z.string().optional(),
  });
}

export const inquirySchema = createInquirySchema(ALL_FIELDS);

export const inquiryDefaultValues = {
  name: "",
  countryCode: "+234",
  phone: "",
  email: "",
  budget: "",
  location: "",
  service: "",
  message: "",
  consent: false,
  website: "",
};

// Server-only: validates the phone number against the chosen country and
// normalizes it to E.164. Returns null when invalid so the caller can turn
// it into a field error without throwing.
export function normalizePhone(phone, countryCode) {
  try {
    // Accepts both local (0803...) and international (+234803...) forms.
    const parsed = parsePhoneNumberWithError(phone, { defaultCallingCode: countryCode.replace("+", "") });
    if (!parsed.isValid()) return null;
    return parsed.format("E.164");
  } catch {
    return null;
  }
}
