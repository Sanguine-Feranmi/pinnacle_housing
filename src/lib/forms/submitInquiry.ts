// Opens the visitor's email client with a pre-filled message instead of
// posting to a backend. Replaces the old /api/forms/inquiry route.

const FIELD_LABELS = {
  name: "Name",
  phone: "Phone",
  email: "Email",
  budget: "Budget",
  location: "Preferred location",
  service: "Service",
  message: "Message",
};

export function buildInquiryMailto(to: string, values: Record<string, string>) {
  const lines = Object.entries(FIELD_LABELS)
    .map(([key, label]) => {
      if (key === "phone" && values.phone) return `${label}: ${values.countryCode ?? ""}${values.phone}`;
      const value = values[key];
      return value ? `${label}: ${value}` : null;
    })
    .filter(Boolean);

  const subject = `Project inquiry from ${values.name || "website visitor"}`;
  const body = lines.join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function submitInquiry(to: string, values: Record<string, string>) {
  window.location.href = buildInquiryMailto(to, values);
}
