import Link from "next/link";
import { buttonClassName } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function SidebarCta({ className }) {
  return (
    <div className={cn("mt-10", className)}>
      <h2 className="font-display text-lg font-semibold text-white lg:text-xl">Have a project in your mind?</h2>
      <Link href="/contact#inquiry" className={buttonClassName({ variant: "primary", className: "mt-4 h-14 w-full text-base" })}>
        Schedule a free call
      </Link>
    </div>
  );
}
