import { notFound, redirect } from "next/navigation";
import { getContent } from "@/lib/content";

export default async function Page() {
  const [first] = await getContent("services");
  if (!first) notFound();
  redirect(`/services/${first.slug}`);
}
