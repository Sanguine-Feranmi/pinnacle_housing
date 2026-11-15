import LegalPage from "@/components/legal/LegalPage";
import { privacyPolicy } from "@/data/legal/privacyPolicy";

export default function PrivacyPolicyPage() {
  return <LegalPage content={privacyPolicy} />;
}
