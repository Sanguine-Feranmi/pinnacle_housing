import type { Metadata } from "next";
import NotFoundPage from "@/pages-components/NotFoundPage";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "404 – Page Not Found | Pinnacle",
  robots: { index: false, follow: false },
};

export default async function NotFound() {
  return <NotFoundPage content={await getContent("notFoundPage")} />;
}
