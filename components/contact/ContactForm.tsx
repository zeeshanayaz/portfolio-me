"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { sendContactMessage } from "@/app/contact/actions";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  legend: string;
  projectTypes: { id: string; label: string }[];
  successTitle: string;
  successText: string;
}

const field =
  "h-11 w-full border-0 border-b border-input bg-transparent p-0 text-[15px] text-foreground placeholder:text-subtle focus:border-foreground focus-visible:outline-none focus-visible:border-b-2 aria-invalid:border-red-600 dark:aria-invalid:border-red-400";
const label = "flex flex-col gap-1.5 text-[13px] text-secondary";
const errorText = "text-[13px] text-red-700 dark:text-red-400";

/**
 * Contact form (Contact.dc.html): validated in the browser with the same zod
 * schema the server action uses. Success is shown only after the server
 * confirms delivery.
 */
export function ContactForm({ legend, projectTypes, successTitle, successText }: ContactFormProps) {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState<string>();
  const startedAt = useRef(0);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    startedAt.current = performance.now();
  }, [sent]);
  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { projectType: projectTypes[0]?.id, name: "", email: "", subject: "", budget: "", message: "", website: "", elapsedMs: 0 },
  });
  const projectType = useWatch({ control, name: "projectType" });

  // handleSubmit is called inside the event handler so refs and timing are read only on submit.
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) =>
    handleSubmit(async (values) => {
    setServerError(undefined);
    const result = await sendContactMessage({ ...values, elapsedMs: Math.round(performance.now() - startedAt.current) });
    if (result.status === "success") {
      setSent(true);
      reset();
      return;
    }
    for (const [key, message] of Object.entries(result.fieldErrors ?? {})) {
      setError(key as keyof ContactInput, { message });
    }
    setServerError(result.message);
    })(event);

  if (sent) {
    return (
      <div role="status" className="flex min-h-130 flex-col justify-center gap-4.5">
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-foreground text-background">
          <Check size={24} strokeWidth={2} aria-hidden="true" />
        </span>
        <h2 ref={successRef} tabIndex={-1} className="text-4xl font-bold tracking-[-0.035em] focus-visible:outline-none">
          {successTitle}
        </h2>
        <p className="max-w-95 text-base leading-relaxed text-muted">{successText}</p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="h-11 cursor-pointer self-start rounded-button border border-foreground px-4.5 text-sm font-medium hover:bg-surface"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact form" className="flex flex-col gap-7">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-[13px] text-secondary">{legend}</legend>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((t) => {
            const on = t.id === projectType;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={() => setValue("projectType", t.id, { shouldValidate: true })}
                className={cn(
                  "h-11 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors duration-200",
                  on ? "border-foreground bg-foreground text-background" : "border-border-strong bg-background text-primary-hover hover:border-foreground",
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>
        <input type="hidden" {...register("projectType")} />
        {errors.projectType && <p className={errorText}>{errors.projectType.message}</p>}
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className={label}>
          Your name *
          <input {...register("name")} type="text" autoComplete="name" placeholder="Jane Doe" aria-invalid={!!errors.name} aria-describedby="name-error" className={field} />
          {errors.name && <span id="name-error" className={errorText}>{errors.name.message}</span>}
        </label>
        <label className={label}>
          Your email *
          <input {...register("email")} type="email" autoComplete="email" placeholder="you@company.com" aria-invalid={!!errors.email} aria-describedby="email-error" className={field} />
          {errors.email && <span id="email-error" className={errorText}>{errors.email.message}</span>}
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-[2fr_1fr]">
        <label className={label}>
          Subject *
          <input {...register("subject")} type="text" placeholder="A new fitness app" aria-invalid={!!errors.subject} aria-describedby="subject-error" className={field} />
          {errors.subject && <span id="subject-error" className={errorText}>{errors.subject.message}</span>}
        </label>
        <label className={label}>
          Budget (optional)
          <input {...register("budget")} type="text" placeholder="e.g. $5k–10k" aria-invalid={!!errors.budget} className={field} />
          {errors.budget && <span className={errorText}>{errors.budget.message}</span>}
        </label>
      </div>

      <label className="flex flex-col gap-2 text-[13px] text-secondary">
        Your message *
        <textarea
          {...register("message")}
          rows={5}
          placeholder="Tell me about your project, timeline and goals…"
          aria-invalid={!!errors.message}
          aria-describedby="message-error"
          className="min-h-35 resize-y rounded-button border border-input bg-transparent p-3.5 text-[15px] text-foreground placeholder:text-subtle focus:border-foreground aria-invalid:border-red-600 dark:aria-invalid:border-red-400"
        />
        {errors.message && <span id="message-error" className={errorText}>{errors.message.message}</span>}
      </label>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input {...register("website")} type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {serverError && (
        <p role="alert" className="rounded-button border border-red-600/30 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-400/30 dark:bg-red-950/40 dark:text-red-300">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-13 cursor-pointer items-center justify-center gap-2.5 rounded-button bg-foreground text-[15px] font-medium text-background transition-colors duration-200 hover:bg-primary-hover disabled:cursor-wait disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <LoaderCircle size={16} strokeWidth={1.8} aria-hidden="true" className="motion-safe:animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
