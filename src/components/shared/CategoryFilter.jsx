"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Segmented filter control, styled like the Homepage Services tabs. 2x2 full-
// width grid on mobile, a single row elsewhere.
export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <Tabs value={value} onValueChange={onChange}>
      <TabsList
        aria-label="Filter posts by category"
        className="grid w-full grid-cols-2 gap-2 rounded-lg border border-border bg-[#141414] p-1 md:flex md:w-fit md:grid-cols-none md:gap-1"
      >
        {categories.map((category) => (
          <TabsTrigger
            key={category.value}
            value={category.value}
            className="h-10 w-full rounded-md border border-input px-5 text-xs text-white/80 data-active:bg-black data-active:text-white md:w-auto lg:text-sm"
          >
            {category.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
