import type { Metadata } from "next";
import { Suspense } from "react";
import ProjectsPage from "@/pages-components/ProjectsPage";

export const metadata: Metadata = {
  title: "Our Exceptional Projects | Pinnacle",
  description: "Explore Pinnacle's portfolio of residential, commercial and mixed-use developments.",
};

export default function Page() {
  return (
    <Suspense>
      <ProjectsPage />
    </Suspense>
  );
}
