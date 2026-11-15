import path from "path";
import { fileURLToPath } from "url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { resendAdapter } from "@payloadcms/email-resend";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { buildConfig } from "payload";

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

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL,
  csrf: process.env.NEXT_PUBLIC_SITE_URL ? [process.env.NEXT_PUBLIC_SITE_URL] : [],
  cors: process.env.NEXT_PUBLIC_SITE_URL ? [process.env.NEXT_PUBLIC_SITE_URL] : [],
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname, ".."),
    },
  },
  collections: [
    Users,
    Media,
    Projects,
    Posts,
    PostCategories,
    Authors,
    Services,
    Testimonials,
    TeamMembers,
    Faqs,
    Locations,
    CostRanges,
    Inquiries,
    Subscribers,
  ],
  globals: [
    SiteSettings,
    HomePage,
    AboutPage,
    ProjectsPage,
    BlogPage,
    ContactPage,
    LegalPrivacy,
    LegalTerms,
    NotFoundPage,
  ],
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET ?? "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL,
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
