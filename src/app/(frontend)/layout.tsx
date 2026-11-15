import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Pinnacle | Creating a Better Tomorrow, One Home at a Time",
  description:
    "Pinnacle is a leader in the real estate and construction industry, delivering exceptional residential and commercial developments.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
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
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
