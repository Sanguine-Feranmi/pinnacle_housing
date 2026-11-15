import type { Metadata } from "next";
import PrivacyPolicyPage from "@/pages-components/PrivacyPolicyPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Pinnacle",
  description: "Pinnacle's policies and procedures on the collection, use and disclosure of your information.",
};

export default function Page() {
  return <PrivacyPolicyPage />;
}
