import type { Metadata } from "next";
import ContactPage from "@/pages-components/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us | Pinnacle",
  description: "Get in touch with Pinnacle — reach us by phone, email, or send us a project inquiry.",
};

export default function Page() {
  return <ContactPage />;
}
