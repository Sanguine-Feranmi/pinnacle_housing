import type { Metadata } from "next";
import AboutPage from "@/pages-components/AboutPage";

export const metadata: Metadata = {
  title: "About Us | Pinnacle",
  description:
    "Learn about Pinnacle's story, values, achievements and the experienced team behind our real estate and construction projects.",
};

export default function Page() {
  return <AboutPage />;
}
