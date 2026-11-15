// Single source of contact details and social links, used by the Footer and
// by the Contact page's ContactInfo block.

// TODO: confirm real contact details
export const contact = {
  email: "info@pinnacle.com",
  phone: "+1 (123) 456-7890",
  phoneTel: "+11234567890",
  address: "123 Main St, Anytown, USA 12345",
};

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`;

// TODO: confirm real social URLs. `id: "twitter"` is rendered with the
// Twitter icon in the Footer and with the X logo (labelled "X") on the
// Contact page, per that page's spec.
export const socials = [
  { id: "facebook", label: "Facebook", href: "#" },
  { id: "linkedin", label: "LinkedIn", href: "#" },
  { id: "twitter", label: "Twitter", href: "#" },
  { id: "youtube", label: "YouTube", href: "#" },
  { id: "instagram", label: "Instagram", href: "#" },
];
