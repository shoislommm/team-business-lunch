"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Loader2 } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { FullCapacity } from "@/components/register/FullCapacity";
import { AGE_MAX, AGE_MIN } from "@/lib/validation";
import {
  isValidAge,
  isValidName,
  isValidPhone,
  isValidTelegram,
} from "@/lib/validation";
import { REGISTRATION_CLOSED } from "@/lib/constants";
import type { LeadResponse } from "@/types";

type FieldKey = "firstName" | "lastName" | "phone" | "age" | "telegram";
type ErrorKey = FieldKey | "consent";
type FormErrors = Partial<Record<ErrorKey, string>>;

interface RegistrationFormProps {
  /** "dark" for navy sections (default), "light" for white/off-white surfaces. */
  theme?: "dark" | "light";
}

export function RegistrationForm({ theme = "dark" }: RegistrationFormProps) {
  const { t, lang } = useLanguage();
  const v = t.register.validation;
  const dark = theme === "dark";

  const inputClass = dark
    ? "w-full rounded-xl border bg-white/[0.08] px-4 py-3 text-base text-white placeholder:text-white/35 transition-colors duration-200 focus:border-red focus:outline-none focus:ring-2 focus:ring-red/40"
    : "w-full rounded-xl border bg-white px-4 py-3 text-base text-navy placeholder:text-navy/35 transition-colors duration-200 focus:border-red focus:outline-none focus:ring-2 focus:ring-red/30";
  const inputOk = dark
    ? "border-white/20 hover:border-white/35"
    : "border-navy/20 hover:border-navy/35";
  const inputBad = "border-red-400/70";
  const labelClass = dark ? "text-white/80" : "text-navy/80";
  const errorTextClass = dark ? "text-red-300" : "text-red-600";
  const panelClass = dark
    ? "border-white/10 bg-white/[0.06] backdrop-blur-sm"
    : "border-navy/10 bg-white shadow-xl shadow-navy/5";

  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    age: "",
    telegram: "",
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState(false);
  const [success, setSuccess] = useState(false);

  // Double-submit protection: a ref (not just state) so a fast second
  // submit in the same tick is also blocked.
  const inFlight = useRef(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!isValidName(values.firstName)) next.firstName = v.firstNameRequired;
    if (!isValidName(values.lastName)) next.lastName = v.lastNameRequired;
    if (!values.phone.trim()) next.phone = v.phoneRequired;
    else if (!isValidPhone(values.phone)) next.phone = v.phoneInvalid;
    if (!values.age.trim()) next.age = v.ageRequired;
    else if (!isValidAge(values.age)) next.age = v.ageInvalid;
    if (values.telegram.trim() && !isValidTelegram(values.telegram))
      next.telegram = v.telegramInvalid;
    if (!consent) next.consent = v.consentRequired;
    return next;
  }

  function setField(field: FieldKey, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current) return;

    setApiError(false);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    inFlight.current = true;
    setSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // Stable internal keys — independent of the UI language.
          firstName: values.firstName.trim(),
          lastName: values.lastName.trim(),
          phone: values.phone.trim(),
          age: Number(values.age.trim()),
          telegram: values.telegram.trim() || undefined,
          lang,
        }),
      });

      const data = (await res.json().catch(() => null)) as LeadResponse | null;

      if (res.ok && data?.success) {
        // Never display the Bitrix lead ID to the visitor.
        setSuccess(true);
      } else {
        setApiError(true);
      }
    } catch {
      setApiError(true);
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  if (REGISTRATION_CLOSED) {
    return <FullCapacity />;
  }

  if (success) {
    return (
      <div
        role="status"
        className={`rounded-2xl border px-6 py-12 text-center sm:px-12 ${panelClass}`}
      >
        <BadgeCheck
          size={44}
          aria-hidden="true"
          className="mx-auto text-red"
          strokeWidth={1.5}
        />
        <h2
          className={`mt-6 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-4xl ${
            dark ? "text-white" : "text-navy"
          }`}
        >
          {t.register.success.title}
        </h2>
        <p
          className={`mx-auto mt-4 max-w-md text-base leading-relaxed ${
            dark ? "text-white/70" : "text-navy/70"
          }`}
        >
          {t.register.success.text}
        </p>
        <p className="mt-6 font-display text-lg font-bold uppercase tracking-wide text-red">
          {t.register.success.details}
        </p>
        <p className={`mt-2 text-sm ${dark ? "text-white/55" : "text-navy/55"}`}>
          {t.register.success.seeYou}
        </p>
        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-red px-7 py-3 text-sm font-bold text-white transition-all duration-200 hover:bg-red-dark hover:shadow-lg hover:shadow-red/25"
        >
          {t.register.success.back}
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </Link>
      </div>
    );
  }

  function fieldError(id: ErrorKey) {
    const message = errors[id];
    if (!message) return null;
    return (
      <p id={`${id}-error`} role="alert" className={`mt-1.5 text-sm ${errorTextClass}`}>
        {message}
      </p>
    );
  }

  function describedBy(id: ErrorKey) {
    return errors[id] ? `${id}-error` : undefined;
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-label={t.register.title}
      className={`rounded-2xl border px-6 py-8 sm:px-10 sm:py-10 ${panelClass}`}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className={`mb-1.5 block text-sm font-medium ${labelClass}`}>
            {t.register.fields.firstName}{" "}
            <span aria-hidden="true" className="text-red">
              *
            </span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            autoComplete="given-name"
            maxLength={80}
            required
            value={values.firstName}
            onChange={(e) => setField("firstName", e.target.value)}
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={describedBy("firstName")}
            className={`${inputClass} ${errors.firstName ? inputBad : inputOk}`}
          />
          {fieldError("firstName")}
        </div>

        <div>
          <label htmlFor="lastName" className={`mb-1.5 block text-sm font-medium ${labelClass}`}>
            {t.register.fields.lastName}{" "}
            <span aria-hidden="true" className="text-red">
              *
            </span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            autoComplete="family-name"
            maxLength={80}
            required
            value={values.lastName}
            onChange={(e) => setField("lastName", e.target.value)}
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={describedBy("lastName")}
            className={`${inputClass} ${errors.lastName ? inputBad : inputOk}`}
          />
          {fieldError("lastName")}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={`mb-1.5 block text-sm font-medium ${labelClass}`}>
            {t.register.fields.phone}{" "}
            <span aria-hidden="true" className="text-red">
              *
            </span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => setField("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
            className={`${inputClass} ${errors.phone ? inputBad : inputOk}`}
          />
          {fieldError("phone")}
        </div>

        <div>
          <label htmlFor="age" className={`mb-1.5 block text-sm font-medium ${labelClass}`}>
            {t.register.fields.age}{" "}
            <span aria-hidden="true" className="text-red">
              *
            </span>
          </label>
          <input
            id="age"
            name="age"
            type="number"
            inputMode="numeric"
            min={AGE_MIN}
            max={AGE_MAX}
            required
            value={values.age}
            onChange={(e) => setField("age", e.target.value)}
            aria-invalid={Boolean(errors.age)}
            aria-describedby={describedBy("age")}
            className={`${inputClass} ${errors.age ? inputBad : inputOk}`}
          />
          {fieldError("age")}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="telegram" className={`mb-1.5 block text-sm font-medium ${labelClass}`}>
          {t.register.fields.telegram}{" "}
          <span className={dark ? "text-white/40" : "text-navy/40"}>
            ({t.register.fields.telegramOptional})
          </span>
        </label>
        <input
          id="telegram"
          name="telegram"
          type="text"
          autoComplete="off"
          placeholder={t.register.fields.telegramPlaceholder}
          value={values.telegram}
          onChange={(e) => setField("telegram", e.target.value)}
          aria-invalid={Boolean(errors.telegram)}
          aria-describedby={describedBy("telegram")}
          className={`${inputClass} ${errors.telegram ? inputBad : inputOk}`}
        />
        {fieldError("telegram")}
      </div>

      <div className="mt-6">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              setErrors((prev) => ({ ...prev, consent: undefined }));
            }}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy("consent")}
            className={`mt-1 h-4 w-4 shrink-0 cursor-pointer rounded accent-red ${
              dark ? "border-white/30 bg-white/10" : "border-navy/30 bg-white"
            }`}
          />
          <label
            htmlFor="consent"
            className={`text-sm leading-relaxed ${dark ? "text-white/70" : "text-navy/70"}`}
          >
            {t.register.consent}{" "}
            <span aria-hidden="true" className="text-red">
              *
            </span>
          </label>
        </div>
        {fieldError("consent")}
      </div>

      {apiError && (
        <p
          role="alert"
          className={`mt-5 rounded-xl border px-4 py-3 text-sm ${
            dark
              ? "border-red-400/40 bg-red-400/10 text-red-200"
              : "border-red-500/40 bg-red-500/10 text-red-700"
          }`}
        >
          {t.register.apiError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        aria-disabled={submitting}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-red px-8 py-4 text-base font-bold text-white transition-all duration-200 hover:bg-red-dark hover:shadow-xl hover:shadow-red/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-red disabled:hover:shadow-none sm:w-auto"
      >
        {submitting && (
          <Loader2
            size={18}
            aria-hidden="true"
            className="animate-spin motion-reduce:animate-none"
          />
        )}
        {submitting ? t.register.submitting : t.register.submit}
      </button>
    </form>
  );
}
