"use client";

import { useFormFields } from "@payloadcms/ui";

// Reply buttons at the top of an inquiry.
export function LeadActions() {
  const { name, email, phone, service } = useFormFields(([fields]) => ({
    name: String(fields?.name?.value ?? ""),
    email: String(fields?.email?.value ?? ""),
    phone: String(fields?.phone?.value ?? ""),
    service: String(fields?.service?.value ?? ""),
  }));
  if (!email && !phone) return null;

  const greeting = `Hello ${name.split(" ")[0] || "there"}, thank you for contacting Pinnacle${service ? ` about ${service}` : ""}.`;
  const digits = phone.replace(/\D/g, "");

  return (
    <div className="pin-actions" aria-label="Reply to this person">
      {email && (
        <a
          className="pin-button pin-button--primary"
          href={`mailto:${email}?subject=${encodeURIComponent("Your inquiry to Pinnacle")}&body=${encodeURIComponent(greeting + "\n\n")}`}
        >
          Email
        </a>
      )}
      {digits && (
        <>
          <a className="pin-button" href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
            Call
          </a>
          <a
            className="pin-button"
            href={`https://wa.me/${digits}?text=${encodeURIComponent(greeting)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </>
      )}
      <span className="pin-muted">After replying, set the status to Contacted.</span>
    </div>
  );
}
