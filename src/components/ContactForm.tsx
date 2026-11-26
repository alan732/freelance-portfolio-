"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  contactSchema,
  type ContactValues,
  CONTACT_SERVICES,
} from "@/lib/contact-schema";
import { siteConfig } from "@/lib/site-config";

export function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      country: "",
      description: "",
    },
  });

  const onSubmit = async (values: ContactValues) => {
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch(siteConfig.contact.contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          country: values.country,
          service: values.service,
          message: values.description,
          _subject: `New Portfolio Enquiry: ${values.service} (${values.name})`,
          _replyto: values.email,
          _template: "table",
        }),
      });

      if (!res.ok) {
        throw new Error(
          `Unable to send enquiry right now. You can also email me directly at ${siteConfig.contact.email}.`
        );
      }

      setStatus("success");
      reset();
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : `Something went wrong. Please email me directly at ${siteConfig.contact.email}.`
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="bg-[var(--surface)] border border-[var(--border)] p-8 sm:p-10 space-y-5 rounded-sm"
      >
        <div className="inline-flex items-center gap-2 text-[var(--accent)]">
          <CheckCircle2 className="w-5 h-5" />
          <span className="font-mono text-xs uppercase tracking-[0.16em]">
            Enquiry Received
          </span>
        </div>
        <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          Thank you — your enquiry has been sent.
        </h3>
        <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
          I have received your project details and will reply within 1–2 business days.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="inline-flex items-center justify-center bg-[var(--text-primary)] text-[var(--bg)] hover:bg-[var(--accent)] font-mono text-xs uppercase tracking-[0.16em] px-6 py-3 rounded-sm transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full bg-[var(--bg)] border border-[var(--border)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--accent)] rounded-sm transition-colors";
  const labelClass =
    "block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-primary)] mb-2";
  const errClass = "mt-1.5 font-mono text-[11px] text-red-600 dark:text-red-400";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-10 space-y-6 rounded-sm"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name *
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            className={inputClass}
            {...register("name")}
          />
          {errors.name && (
            <p role="alert" className={errClass}>
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@business.com"
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
            {...register("email")}
          />
          {errors.email && (
            <p role="alert" className={errClass}>
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="country" className={labelClass}>
            Country *
          </label>
          <input
            id="country"
            type="text"
            autoComplete="country-name"
            placeholder="e.g. Australia, United Kingdom"
            aria-invalid={Boolean(errors.country)}
            className={inputClass}
            {...register("country")}
          />
          {errors.country && (
            <p role="alert" className={errClass}>
              {errors.country.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="service" className={labelClass}>
            Service Required *
          </label>
          <select
            id="service"
            aria-invalid={Boolean(errors.service)}
            className={inputClass}
            defaultValue=""
            {...register("service")}
          >
            <option value="" disabled>
              Select a service
            </option>
            {CONTACT_SERVICES.map((svc) => (
              <option key={svc} value={svc}>
                {svc}
              </option>
            ))}
          </select>
          {errors.service && (
            <p role="alert" className={errClass}>
              {errors.service.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>
          Project Description *
        </label>
        <textarea
          id="description"
          rows={5}
          placeholder="Tell me a little about your project, goals and timeline."
          aria-invalid={Boolean(errors.description)}
          className={inputClass}
          {...register("description")}
        />
        {errors.description && (
          <p role="alert" className={errClass}>
            {errors.description.message}
          </p>
        )}
      </div>

      {status === "error" && (
        <p role="alert" className={errClass}>
          {errorMessage}
        </p>
      )}

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 bg-[var(--text-primary)] text-[var(--bg)] hover:bg-[var(--accent)] disabled:opacity-60 font-mono text-xs uppercase tracking-[0.16em] px-8 py-4 rounded-sm transition-colors"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <span>Send Enquiry</span>
          )}
        </button>
      </div>
    </form>
  );
}
