"use client";

import { useState } from "react";
import { Flag, Building2, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import IconField from "@/components/forms/IconField";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const INPUT_CLASS =
  "h-11 w-full rounded-md border border-[#2A2A2A] bg-black px-4 text-sm text-white placeholder:text-[#BFBFBF] transition-colors duration-150 focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand md:h-12 lg:h-12 lg:text-base";

// SelectTrigger sets its own height via data-[size=default], so the height
// here has to use the same variant to win.
const SELECT_TRIGGER_CLASS =
  "data-[size=default]:h-11 w-full justify-between rounded-md border border-[#2A2A2A] bg-[#141414] pr-3 pl-10 text-sm text-white/90 hover:bg-[#141414] data-placeholder:text-[#BFBFBF] focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand md:data-[size=default]:h-12 lg:text-base";

export default function PropertySearchBar({ options, initialValues, onSearch }) {
  const { locations, types, costRanges } = options;
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const isTabletUp = useMediaQuery("(min-width: 768px)");

  const [q, setQ] = useState(initialValues.q);
  const [location, setLocation] = useState(initialValues.location);
  const [type, setType] = useState(initialValues.type);
  const [cost, setCost] = useState(initialValues.cost);

  // Re-sync the fields when the applied filters change (e.g. "Clear
  // filters"). Adjusting state during render, rather than remounting via
  // `key`, keeps keyboard focus in the form after a search.
  const [applied, setApplied] = useState(initialValues);
  if (applied !== initialValues) {
    setApplied(initialValues);
    setQ(initialValues.q);
    setLocation(initialValues.location);
    setType(initialValues.type);
    setCost(initialValues.cost);
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSearch({ q, location, type, cost });
  }

  const searchField = (
    <div className={isDesktop ? "lg:flex-[2.3]" : undefined}>
      <label htmlFor="property-search" className="sr-only">
        Search for a property
      </label>
      <Input
        id="property-search"
        name="q"
        placeholder="Search for a property"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className={INPUT_CLASS}
      />
    </div>
  );

  const locationField = (
    <div className={isDesktop ? "lg:flex-1" : undefined}>
      <label htmlFor="property-location" className="sr-only">
        Location
      </label>
      <IconField icon={Flag}>
        <Select items={locations} value={location || null} onValueChange={setLocation}>
          <SelectTrigger id="property-location" className={SELECT_TRIGGER_CLASS}>
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            {locations.map((l) => (
              <SelectItem key={l.value} value={l.value}>
                {l.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </IconField>
    </div>
  );

  const typeField = (
    <div className={isDesktop ? "lg:flex-[0.7]" : undefined}>
      <label htmlFor="property-type" className="sr-only">
        Type
      </label>
      <IconField icon={Building2}>
        <Select items={types} value={type || null} onValueChange={setType}>
          <SelectTrigger id="property-type" className={SELECT_TRIGGER_CLASS}>
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            {types.map((t) => (
              <SelectItem key={t.value} value={t.value}>
                {t.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </IconField>
    </div>
  );

  const costField = (
    <div className={isDesktop ? "lg:flex-1" : undefined}>
      <label htmlFor="property-cost" className="sr-only">
        Project Cost
      </label>
      <IconField icon={Wallet}>
        <Select items={costRanges} value={cost || null} onValueChange={setCost}>
          <SelectTrigger id="property-cost" className={SELECT_TRIGGER_CLASS}>
            <SelectValue placeholder="Project Cost" />
          </SelectTrigger>
          <SelectContent>
            {costRanges.map((c) => (
              <SelectItem key={c.value} value={c.value}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </IconField>
    </div>
  );

  const submitButton = (
    <Button
      type="submit"
      variant="primary"
      className={
        isDesktop
          ? "h-12 px-8 text-base"
          : isTabletUp
            ? "h-12 w-full px-8 text-sm"
            : "h-11 w-full px-8 text-sm"
      }
    >
      Find a property
    </Button>
  );

  return (
    <form
      role="search"
      aria-label="Search properties"
      onSubmit={handleSubmit}
      className="rounded-lg border border-[#2A2A2A] bg-[#1A1A1A] p-2 shadow-2xl shadow-black/50"
    >
      {isDesktop ? (
        <div className="flex items-stretch gap-2">
          {searchField}
          {locationField}
          {typeField}
          {costField}
          {submitButton}
        </div>
      ) : isTabletUp ? (
        <div className="flex flex-col gap-2">
          {searchField}
          <div className="grid grid-cols-3 gap-2">
            {locationField}
            {typeField}
            {costField}
          </div>
          {submitButton}
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {searchField}
          {locationField}
          {typeField}
          {costField}
          {submitButton}
        </div>
      )}
    </form>
  );
}
