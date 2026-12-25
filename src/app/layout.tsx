import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { getContent } from "@/lib/content";
import { SiteProvider } from "@/lib/content/SiteContext";
import { footerColumns } from "@/data/homepage";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title: "Pinnacle | Creating a Better Tomorrow, One Home at a Time",
  description:
    "Pinnacle is a leader in the real estate and construction industry, delivering exceptional residential and commercial developments.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [settings, home, services] = await Promise.all([
    getContent("settings"),
    getContent("home"),
    getContent("services"),
  ]);

  const serviceLinks = services.map(({ title, slug }) => ({ label: title, href: `/services/${slug}` }));
  const site = {
    ...settings,
    ctaBanner: home.ctaBanner,
    services: services.map(({ title, slug }) => ({ label: title, value: slug })),
    footerColumns: footerColumns.map((column) =>
      column.heading === "Services" ? { ...column, links: serviceLinks } : column
    ),
  };

  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "scroll-smooth",
        "motion-reduce:scroll-auto",
        "antialiased",
        "font-sans",
        "bg-background",
        "text-foreground"
      )}
    >
      <body className="min-h-full flex flex-col">
        <SiteProvider value={site}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SiteProvider>
      </body>
    </html>
  );
}
