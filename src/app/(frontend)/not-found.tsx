import type { Metadata } from "next";
import NotFoundPage from "@/pages-components/NotFoundPage";

export const metadata: Metadata = {
  title: "404 – Page Not Found | Pinnacle",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundPage />;
}
