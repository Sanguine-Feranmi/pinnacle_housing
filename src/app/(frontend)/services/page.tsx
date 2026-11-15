import { redirect } from "next/navigation";
import { defaultServiceSlug } from "@/data/services";

export default function Page() {
  redirect(`/services/${defaultServiceSlug}`);
}
