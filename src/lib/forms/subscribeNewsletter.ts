// Opens the visitor's email client with a pre-filled subscribe request
// instead of posting to a backend. Replaces the old /api/forms/newsletter route.

export function buildNewsletterMailto(to: string, email: string) {
  const subject = "Newsletter signup";
  const body = `Please subscribe this address to the newsletter: ${email}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function subscribeNewsletter(to: string, email: string) {
  window.location.href = buildNewsletterMailto(to, email);
}
