import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const isProd = process.env.NODE_ENV === "production";

// `next dev` only answers localhost by default. A phone opens the site through
// this computer's network address, gets its scripts refused, and ends up with a
// page whose buttons (the mobile menu included) do nothing. Allow this
// computer's own addresses; they are read at startup, so a new Wi-Fi network
// only needs a dev server restart. Has no effect on production.
const lanAddresses = Object.values(networkInterfaces())
  .flat()
  .filter((net) => net && net.family === "IPv4" && !net.internal)
  .map((net) => net!.address);

// Frontend CSP: self + Vercel Blob (media), Turnstile and Google Fonts.
// 'unsafe-inline' on style-src is required by Tailwind's injected <style>
// tags and the Google Fonts stylesheet. 'unsafe-inline' on script-src is
// required by the inline scripts Next.js itself emits to hydrate the page
// (the alternative is per-request nonces, which rules out static pages);
// 'unsafe-eval' is only needed by React's debugging tools in development.
const frontendCsp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"} https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https://*.public.blob.vercel-storage.com https://placehold.co",
  "connect-src 'self' https://challenges.cloudflare.com",
  "frame-src https://challenges.cloudflare.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const frontendHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: frontendCsp },
  ...(isProd
    ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }]
    : []),
];

// Admin needs SAMEORIGIN (live preview iframes itself) and a looser CSP for
// its own bundle (inline styles, websockets for HMR in dev, Blob images).
const adminHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  ...(isProd
    ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }]
    : []),
];

const nextConfig: NextConfig = {
  allowedDevOrigins: lanAddresses,
  cacheComponents: true,
  partialPrefetching: true,
  // Every route awaits draftMode() and shared content in the root layout
  // before rendering, so none of them can produce the static "instant" shell
  // this experimental validator checks for. Only validate segments that opt
  // in explicitly (none do), instead of flagging every page by default.
  experimental: {
    instantInsights: {
      validationLevel: "manual-warning",
    },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "placehold.co" },
    ],
  },
  async headers() {
    return [
      { source: "/admin/:path*", headers: adminHeaders },
      { source: "/((?!admin).*)", headers: frontendHeaders },
    ];
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
