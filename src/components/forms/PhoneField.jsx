"use client";

import { Smartphone } from "lucide-react";
import { Select, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select";
import { countryCodes } from "@/data/formOptions";
import { cn } from "@/lib/utils";

export default function PhoneField({
  countryCode,
  onCountryCodeChange,
  phoneInputProps,
  phoneId,
  invalid,
  selectWidthClassName = "w-[72px]",
}) {
  const current = countryCodes.find((c) => c.value === countryCode) ?? countryCodes[0];

  return (
    <div className="flex gap-2">
      <Select value={countryCode} onValueChange={onCountryCodeChange}>
        <SelectTrigger
          aria-label="Country code"
          className={cn(
            "h-11 shrink-0 justify-center rounded-md border border-[#2A2A2A] bg-black px-2 text-white focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand",
            selectWidthClassName
          )}
        >
          <span aria-hidden="true" className="flex size-5 items-center justify-center overflow-hidden rounded-full text-base leading-none">
            {current.flag}
          </span>
        </SelectTrigger>
        <SelectContent>
          {countryCodes.map((c) => (
            <SelectItem key={c.value} value={c.value}>
              <span aria-hidden="true">{c.flag}</span> {c.label} ({c.value})
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="relative flex-1">
        <Smartphone
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#BFBFBF]"
        />
        <input
          id={phoneId}
          type="tel"
          autoComplete="tel"
          placeholder="Phone Number"
          aria-invalid={invalid}
          className={cn(
            "h-11 w-full rounded-md border bg-black pr-3 pl-10 text-sm text-white placeholder:text-[#BFBFBF] outline-none transition-colors duration-150 focus:border-brand focus:ring-1 focus:ring-brand",
            invalid ? "border-red-500" : "border-[#2A2A2A]"
          )}
          {...phoneInputProps}
        />
      </div>
    </div>
  );
}
