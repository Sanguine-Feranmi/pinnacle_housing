import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms & Conditions | Pinnacle",
  description: "The terms that govern your use of the Pinnacle website.",
};

export default async function Page() {
  return <LegalPage content={await getContent("terms")} />;
}
