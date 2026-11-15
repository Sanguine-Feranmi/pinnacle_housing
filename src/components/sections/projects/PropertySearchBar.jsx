"use client";

import { useState } from "react";
import { Flag, Building2, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import IconField from "@/components/forms/IconField";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { locations, types, costRanges } from "@/data/projects";

const INPUT_CLASS =
  "h-11 w-full rounded-md border border-[#2A2A2A] bg-black px-4 text-sm text-white placeholder:text-[#BFBFBF] transition-colors duration-150 focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand md:h-12 lg:h-12 lg:text-base";

const SELECT_TRIGGER_CLASS =
  "h-11 w-full justify-between rounded-md border border-[#2A2A2A] bg-[#141414] pr-3 pl-10 text-sm text-white/90 hover:bg-[#141414] data-placeholder:text-[#BFBFBF] focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand md:h-12 lg:h-12 lg:text-base";

export default function PropertySearchBar({ initialValues, onSearch }) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const isTabletUp = useMediaQuery("(min-width: 768px)");

  // Parent remounts this component (via a changing `key`) whenever
  // `initialValues` changes externally, so these only need their initial
  // value here — no prop->state sync effect required.
  const [q, setQ] = useState(initialValues.q);
  const [location, setLocation] = useState(initialValues.location);
  const [type, setType] = useState(initialValues.type);
  const [cost, setCost] = useState(initialValues.cost);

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
        <Select value={location || undefined} onValueChange={setLocation}>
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
        <Select value={type || undefined} onValueChange={setType}>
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
        <Select value={cost || undefined} onValueChange={setCost}>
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
