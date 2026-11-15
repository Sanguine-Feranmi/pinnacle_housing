import type { Metadata } from "next";
import BlogPage from "@/pages-components/BlogPage";

export const metadata: Metadata = {
  title: "News | Pinnacle",
  description:
    "Insights, tips and trends in the construction and real estate industries from the Pinnacle team.",
};

export default function Page() {
  return <BlogPage />;
}
