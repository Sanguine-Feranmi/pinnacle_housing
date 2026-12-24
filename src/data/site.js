// Single source of contact details and social links, used by the Footer and
// by the Contact page's ContactInfo block.

// TODO: confirm real contact details
export const contact = {
  email: "feranmibayeri@gmail.com",
  phone: "+234 (902) 969-4787",
  phoneTel: "+2349029694787",
  address: "Olodo, Ibadan, Oyo state, Nigeria",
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
