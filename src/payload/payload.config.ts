import path from "path";
import { fileURLToPath } from "url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { resendAdapter } from "@payloadcms/email-resend";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { buildConfig } from "payload";
import sharp from "sharp";

import { Users } from "./collections/Users";
import { Media } from "./collections/Media";
import { Projects } from "./collections/Projects";
import { Posts } from "./collections/Posts";
import { PostCategories } from "./collections/PostCategories";
import { Authors } from "./collections/Authors";
import { Services } from "./collections/Services";
import { Testimonials } from "./collections/Testimonials";
import { TeamMembers } from "./collections/TeamMembers";
import { Faqs } from "./collections/Faqs";
import { Locations } from "./collections/Locations";
import { CostRanges } from "./collections/CostRanges";
import { Inquiries } from "./collections/Inquiries";
import { Subscribers } from "./collections/Subscribers";

import { SiteSettings } from "./globals/SiteSettings";
import { HomePage } from "./globals/HomePage";
import { AboutPage } from "./globals/AboutPage";
import { ProjectsPage } from "./globals/ProjectsPage";
import { BlogPage } from "./globals/BlogPage";
import { ContactPage } from "./globals/ContactPage";
import { LegalPrivacy } from "./globals/LegalPrivacy";
import { LegalTerms } from "./globals/LegalTerms";
import { NotFoundPage } from "./globals/NotFoundPage";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const emailAdapter = process.env.RESEND_API_KEY
  ? resendAdapter({
      defaultFromAddress: process.env.EMAIL_FROM?.match(/<(.+)>/)?.[1] ?? "hello@pinnacle.test",
      defaultFromName: process.env.EMAIL_FROM?.replace(/<.*>/, "").trim() || "Pinnacle",
      apiKey: process.env.RESEND_API_KEY,
    })
  : undefined;

// Only a real https address is fixed as the site's URL. With localhost here,
// the admin opened from a phone would send every request to the phone itself.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://")
  ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
  : undefined;

// Supabase requires SSL. With the CA cert we verify the server; without it
// (local/dev only) we fall back to sslmode=require-style trust and warn,
// since rejectUnauthorized: false must never be the production default.
function supabaseSsl() {
  if (process.env.SUPABASE_DB_CA_CERT) {
    return {
      rejectUnauthorized: true,
      ca: Buffer.from(process.env.SUPABASE_DB_CA_CERT, "base64").toString("utf8"),
    };
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "SUPABASE_DB_CA_CERT is required in production (base64-encoded Supabase CA certificate).",
    );
  }
  console.warn(
    "[payload.config] SUPABASE_DB_CA_CERT not set — connecting without certificate verification. " +
      "Development only; production requires SUPABASE_DB_CA_CERT.",
  );
  return { rejectUnauthorized: false };
}

export default buildConfig({
  serverURL: siteUrl,
  csrf: siteUrl ? [siteUrl] : [],
  cors: siteUrl ? [siteUrl] : [],
  admin: {
    user: Users.slug,
    dateFormat: "d MMM yyyy, HH:mm",
    meta: {
      titleSuffix: " | Pinnacle Admin",
      icons: [{ rel: "icon", type: "image/x-icon", url: "/favicon.ico" }],
    },
    components: {
      graphics: {
        Logo: "/payload/admin/Brand#Logo",
        Icon: "/payload/admin/Brand#Icon",
      },
      beforeNavLinks: ["/payload/admin/NavLinks#NavLinks"],
      beforeDashboard: ["/payload/admin/Dashboard#Dashboard"],
    },
    importMap: {
      baseDir: path.resolve(dirname, ".."),
    },
  },
  // The order here is the order in the sidebar (see admin/groups.ts).
  collections: [
    Inquiries,
    Subscribers,
    Projects,
    Posts,
    Services,
    Testimonials,
    TeamMembers,
    Faqs,
    Media,
    Locations,
    CostRanges,
    PostCategories,
    Authors,
    Users,
  ],
  globals: [
    HomePage,
    AboutPage,
    ProjectsPage,
    BlogPage,
    ContactPage,
    LegalPrivacy,
    LegalTerms,
    NotFoundPage,
    SiteSettings,
  ],
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET ?? "",
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    schemaName: "payload",
    migrationDir: path.resolve(dirname, "migrations"),
    // Push mode does concurrent per-table schema introspection on every
    // init, which can out-run a hosted pooler's connection limit (observed
    // against Supabase's free-tier session pooler) and leak idle
    // connections when it does. Now that a migration is committed, always
    // apply schema changes via `npm run migrate:create` + `npm run migrate`
    // instead — opt back into push only for a genuinely local Postgres.
    push: process.env.PAYLOAD_PUSH === "true",
    pool: {
      connectionString: process.env.DATABASE_URL,
      max: process.env.NODE_ENV === "production" ? 5 : 10,
      // In production (serverless) idle connections should recycle quickly.
      // Locally, migrations/seed interleave slow non-DB work (media
      // fetch/processing) between queries, which a short idle timeout
      // mistakes for a dead connection — disable it there.
      idleTimeoutMillis: process.env.NODE_ENV === "production" ? 10_000 : 0,
      connectionTimeoutMillis: 10_000,
      // Without these, a connection the pooler silently drops just hangs
      // the next query forever instead of erroring (observed against
      // Supabase's session pooler) — keepAlive detects the dead socket,
      // query_timeout bounds how long a stuck query can block.
      keepAlive: true,
      keepAliveInitialDelayMillis: 5_000,
      query_timeout: 30_000,
      ssl: supabaseSsl(),
    },
  }),
  email: emailAdapter,
  graphQL: {
    disable: true,
  },
  plugins: [
    ...(process.env.BLOB_READ_WRITE_TOKEN
      ? [
          vercelBlobStorage({
            collections: { media: true },
            token: process.env.BLOB_READ_WRITE_TOKEN,
          }),
        ]
      : []),
  ],
});
