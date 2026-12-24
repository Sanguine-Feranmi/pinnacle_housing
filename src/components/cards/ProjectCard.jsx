import Link from "next/link";
import { MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonClassName } from "@/components/ui/button";

export default function ProjectCard({ project }) {
  return (
    <Card className="group flex h-full flex-col rounded-xl border border-border bg-card p-4 ring-0 transition-colors duration-200 hover:border-[#333333]">
      <div className="overflow-hidden rounded-lg">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="aspect-[4/3] w-full scale-100 object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <h3 className="mt-6 font-display text-lg text-white">{project.title}</h3>
      <p className="mt-2 line-clamp-2 text-xs text-ink lg:text-sm">{project.description}</p>
      <div className="mt-4 flex items-center gap-1.5">
        <MapPin size={12} className="text-muted-foreground" aria-hidden="true" />
        <span className="text-[11px] text-muted-foreground">{project.location}</span>
      </div>
      {project.tag && (
        <Badge
          variant="outline"
          className="mt-3 w-fit rounded-md border-input bg-secondary px-2 py-1 text-[10px] text-white"
        >
          {project.tag}
        </Badge>
      )}
      <Link href={project.href} className={buttonClassName({ variant: "primary", className: "mt-4 h-11 w-full" })}>
        View Property
      </Link>
    </Card>
  );
}
