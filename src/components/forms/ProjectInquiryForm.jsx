"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ScanFace, Mail, Wallet, Flag, BriefcaseBusiness, MessageSquareText, Send, Loader2, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import IconField from "@/components/forms/IconField";
import PhoneField from "@/components/forms/PhoneField";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ALL_FIELDS, createInquirySchema, inquiryDefaultValues } from "@/lib/validation/inquirySchema";
import { useSite } from "@/lib/content/SiteContext";

const FIELD_CLASS =
  "h-11 w-full rounded-md border border-[#2A2A2A] bg-black pr-3 pl-10 text-sm text-white placeholder:text-[#BFBFBF] transition-colors duration-150 focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand aria-invalid:border-red-500";

const SELECT_TRIGGER_CLASS =
  "h-11 w-full justify-between rounded-md border border-[#2A2A2A] bg-black pr-3 pl-10 text-sm text-white hover:bg-black data-placeholder:text-[#BFBFBF] focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand aria-invalid:border-red-500";

const SUBMIT_ERROR = "Something went wrong submitting your inquiry. Please try again.";

export default function ProjectInquiryForm({ defaultService = "", fields = ALL_FIELDS, variant = "full", source }) {
  const { budgets, locations, services } = useSite();
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [submitError, setSubmitError] = useState(null);

  const compact = variant === "compact";
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const isTabletUp = useMediaQuery("(min-width: 768px)");

  const schema = createInquirySchema(fields, { relaxLocation: compact });

  const form = useForm({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: { ...inquiryDefaultValues, service: defaultService || inquiryDefaultValues.service },
  });

  async function onSubmit(values) {
    setSubmitError(null);
    setStatus("submitting");
    try {
      const res = await fetch("/api/forms/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source: source ?? "services-page", sourcePath: window.location.pathname }),
      });
      if (!res.ok) {
        const { errors, message } = await res.json().catch(() => ({}));
        const invalid = Object.entries(errors ?? {}).filter(([name]) => fields.includes(name));
        invalid.forEach(([name, text], i) => form.setError(name, { message: text }, { shouldFocus: i === 0 }));
        setStatus("idle");
        if (invalid.length === 0) setSubmitError(message ?? SUBMIT_ERROR);
        return;
      }
      setStatus("success");
    } catch {
      setStatus("idle");
      setSubmitError(SUBMIT_ERROR);
    }
  }

  function handleSendAnother() {
    form.reset({ ...inquiryDefaultValues, service: defaultService || inquiryDefaultValues.service });
    setStatus("idle");
    setSubmitError(null);
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-xl border border-border bg-black p-4 py-16 text-center">
        <CheckCircle2 size={40} className="text-brand" aria-hidden="true" />
        <p className="mt-4 text-sm font-medium text-white">Thank you! We&apos;ll be in touch shortly.</p>
        <p className="mt-1 text-sm text-ink">We&apos;ve received your project details.</p>
        <Button type="button" variant="ghost" className="mt-6" onClick={handleSendAnother}>
          Send another
        </Button>
      </div>
    );
  }

  const nameField = fields.includes("name") && (
    <FormField
      control={form.control}
      name="name"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="sr-only">Name</FormLabel>
          <IconField icon={ScanFace}>
            <FormControl>
              <Input className={FIELD_CLASS} placeholder="Name" autoComplete="name" {...field} />
            </FormControl>
          </IconField>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  const phoneField = fields.includes("phone") && (
    <FormField
      control={form.control}
      name="countryCode"
      render={({ field: countryField }) => (
        <FormField
          control={form.control}
          name="phone"
          render={({ field, fieldState }) => (
            <FormItem>
              <FormLabel htmlFor={field.name} className="sr-only">Phone</FormLabel>
              <PhoneField
                countryCode={countryField.value}
                onCountryCodeChange={countryField.onChange}
                phoneInputProps={field}
                phoneId={field.name}
                invalid={!!fieldState.error}
                selectWidthClassName={compact && isTabletUp ? "w-[84px]" : undefined}
              />
              <FormMessage />
            </FormItem>
          )}
        />
      )}
    />
  );

  const emailField = fields.includes("email") && (
    <FormField
      control={form.control}
      name="email"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="sr-only">Business Email</FormLabel>
          <IconField icon={Mail}>
            <FormControl>
              <Input
                type="email"
                className={FIELD_CLASS}
                placeholder="Business Email"
                autoComplete="email"
                {...field}
              />
            </FormControl>
          </IconField>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  const budgetField = fields.includes("budget") && (
    <FormField
      control={form.control}
      name="budget"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="sr-only">Select budget</FormLabel>
          <IconField icon={Wallet}>
            <Select items={budgets} value={field.value || null} onValueChange={field.onChange}>
              <FormControl>
                <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                  <SelectValue placeholder="Select budget" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {budgets.map((budget) => (
                  <SelectItem key={budget.value} value={budget.value}>
                    {budget.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </IconField>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  // Always available in compact mode even if "location" isn't in `fields`
  // (it's shown on mobile only, regardless of the desktop/tablet field list).
  const locationField = (fields.includes("location") || compact) && (
    <FormField
      control={form.control}
      name="location"
      render={({ field }) => (
        <FormItem className={compact ? "md:hidden" : undefined}>
          <FormLabel className="sr-only">Preferred Location</FormLabel>
          <IconField icon={Flag}>
            <Select items={locations} value={field.value || null} onValueChange={field.onChange}>
              <FormControl>
                <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                  <SelectValue placeholder="Preferred Location" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {locations.map((location) => (
                  <SelectItem key={location.value} value={location.value}>
                    {location.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </IconField>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  const serviceField = fields.includes("service") && (
    <FormField
      control={form.control}
      name="service"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="sr-only">Service you are interested in</FormLabel>
          <IconField icon={BriefcaseBusiness}>
            <Select items={services} value={field.value || null} onValueChange={field.onChange}>
              <FormControl>
                <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                  <SelectValue placeholder="Service you are interested in" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {services.map((service) => (
                  <SelectItem key={service.value} value={service.value}>
                    {service.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </IconField>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  const messageField = fields.includes("message") && (
    <FormField
      control={form.control}
      name="message"
      render={({ field }) => (
        <FormItem className={compact ? undefined : "lg:col-span-3"}>
          <FormLabel className="sr-only">Message</FormLabel>
          <IconField icon={MessageSquareText} align="top">
            <FormControl>
              <Textarea
                className={
                  compact
                    ? "min-h-[180px] w-full resize-y rounded-md border border-[#2A2A2A] bg-black pt-3 pr-3 pl-10 text-sm text-white placeholder:text-[#BFBFBF] transition-colors duration-150 focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand aria-invalid:border-red-500"
                    : "min-h-32 w-full resize-y rounded-md border border-[#2A2A2A] bg-black pt-3 pr-3 pl-10 text-sm text-white placeholder:text-[#BFBFBF] transition-colors duration-150 focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand aria-invalid:border-red-500 lg:min-h-28"
                }
                placeholder="Message"
                maxLength={1000}
                {...field}
              />
            </FormControl>
          </IconField>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  // Hidden from people; bots that fill in every field give themselves away.
  const honeypot = (
    <input
      type="text"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="absolute left-[-9999px] size-px"
      {...form.register("website")}
    />
  );

  const consentAndSubmit = (
    <div
      className={
        compact
          ? "flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
          : "flex flex-col gap-3 md:flex-row md:items-center md:justify-between lg:col-span-3"
      }
    >
      <FormField
        control={form.control}
        name="consent"
        render={({ field }) => (
          <FormItem className="flex flex-col gap-1">
            <div className="flex items-start gap-2">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="mt-0.5 rounded-sm border-[#2A2A2A] bg-[#1A1A1A]"
                />
              </FormControl>
              <FormLabel className="text-xs font-normal text-ink">
                I agree with{" "}
                <Link href="/terms" className="underline hover:text-white">
                  Terms of Use
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="underline hover:text-white">
                  Privacy Policy
                </Link>
              </FormLabel>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />

      <Button
        type="submit"
        variant="primary"
        disabled={status === "submitting"}
        className={
          compact
            ? "mt-6 h-12 w-full gap-2 px-10 md:mt-0 md:w-auto lg:h-11"
            : "mt-4 h-12 w-full gap-2 px-6 md:mt-0 md:h-10 md:w-auto"
        }
      >
        {status === "submitting" ? (
          <Loader2 size={16} className="animate-spin" aria-hidden="true" />
        ) : (
          <Send size={16} aria-hidden="true" />
        )}
        Send
      </Button>
    </div>
  );

  if (compact) {
    return (
      <Form {...form}>
        <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="rounded-xl border border-border bg-black p-4">
          <div className="flex flex-col gap-3">
            {isDesktop ? (
              <>
                <div className="grid grid-cols-3 gap-4">
                  {nameField}
                  {phoneField}
                  {emailField}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {budgetField}
                  {serviceField}
                </div>
              </>
            ) : isTabletUp ? (
              <>
                <div className="grid grid-cols-2 gap-4">
                  {nameField}
                  {emailField}
                </div>
                {phoneField}
                <div className="grid grid-cols-2 gap-4">
                  {budgetField}
                  {serviceField}
                </div>
              </>
            ) : (
              <>
                {nameField}
                {phoneField}
                {emailField}
                {budgetField}
                {locationField}
                {serviceField}
              </>
            )}

            {messageField}

            {submitError && (
              <p className="text-sm text-red-500" role="alert">
                {submitError}
              </p>
            )}

            {honeypot}
            {consentAndSubmit}
          </div>
        </form>
      </Form>
    );
  }

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="rounded-xl border border-border bg-black p-4">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-5">
          {nameField}
          {phoneField}
          {emailField}
          {budgetField}
          {locationField}
          {serviceField}
          {messageField}

          {submitError && (
            <p className="text-sm text-red-500 lg:col-span-3" role="alert">
              {submitError}
            </p>
          )}

          {honeypot}
          {consentAndSubmit}
        </div>
      </form>
    </Form>
  );
}
