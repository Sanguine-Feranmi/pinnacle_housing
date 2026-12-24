// Cloudflare's published test secret (always passes) — the documented
// development fallback when TURNSTILE_SECRET_KEY isn't set to a real one.
const TEST_SECRET = "1x0000000000000000000000000000000AA";

export async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY || TEST_SECRET;

  if (!token) return false;

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token, remoteip: ip }),
    });
    const data = await res.json();
    return data.success === true;
  } catch {
    // Network failure talking to Cloudflare: fail closed.
    return false;
  }
}
