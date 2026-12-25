import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy | Pinnacle",
  description: "Pinnacle's policies and procedures on the collection, use and disclosure of your information.",
};

export default async function Page() {
  return <LegalPage content={await getContent("privacy")} />;
}
