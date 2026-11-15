import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonClassName } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function BackLink({ href = "/projects", label = "Back to all Projects", className }) {
  return (
    <Link
      href={href}
      className={buttonClassName({
        variant: "dark",
        className: cn("h-10 gap-2 rounded-md px-4 text-xs lg:h-12 lg:text-sm", className),
      })}
    >
      <ArrowLeft size={16} aria-hidden="true" />
      {label}
    </Link>
  );
}
