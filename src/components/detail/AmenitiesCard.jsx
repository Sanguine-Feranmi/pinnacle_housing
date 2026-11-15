import { Card } from "@/components/ui/card";

export default function AmenitiesCard({ amenities }) {
  return (
    <Card className="rounded-lg border border-border bg-black p-6 ring-0">
      <h2 className="font-display text-lg font-semibold text-white lg:text-xl">Amenities</h2>
      <div className="mt-4 mb-5 border-b border-[#2A2A2A]" />
      <ul className="space-y-3 lg:space-y-4">
        {amenities.map((item) => (
          <li key={item} className="text-base text-ink lg:text-lg">
            {item}
          </li>
        ))}
      </ul>
    </Card>
  );
}
