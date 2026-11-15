import { Card } from "@/components/ui/card";

export default function TeamMemberCard({ member }) {
  return (
    <Card className="group flex h-full flex-col rounded-xl border border-border bg-card p-4 ring-0 transition-colors duration-200 hover:border-[#333333]">
      <div className="overflow-hidden rounded-lg">
        <img
          src={member.photo}
          alt={`${member.name}, ${member.role}`}
          loading="lazy"
          className="aspect-[5/4] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div className="mt-6 flex flex-wrap items-baseline gap-x-2">
        <h3 className="font-display text-lg text-white">{member.name}</h3>
        <span className="text-white">/</span>
        <span className="text-xs text-ink">{member.role}</span>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink md:line-clamp-4 lg:line-clamp-none">{member.bio}</p>
    </Card>
  );
}
