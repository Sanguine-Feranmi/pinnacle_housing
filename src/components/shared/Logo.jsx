import Link from "next/link";
import LatticeMark from "@/components/shared/icons/LatticeMark";

export default function Logo({ className = "" }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <LatticeMark className="size-6" />
      <span className="font-display text-xl font-semibold text-white">Pinnacle</span>
    </Link>
  );
}
