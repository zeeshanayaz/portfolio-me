import "server-only";
import type { ContactInput } from "@/lib/contact-schema";

/**
 * Sends a validated contact message with the provider set in the environment.
 *
 *   CONTACT_PROVIDER=resend   RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL
 *   CONTACT_PROVIDER=webhook  CONTACT_WEBHOOK_URL  (receives the message as JSON;
 *                             works with Formspree, Zapier, Make, Slack workflows…)
 *
 * Returns "unconfigured" when no provider is set, so the UI never fakes success.
 */
export async function deliverContactMessage(input: ContactInput & { projectTypeLabel: string }): Promise<"sent" | "unconfigured" | "failed"> {
  const provider = process.env.CONTACT_PROVIDER;
  const payload = {
    projectType: input.projectTypeLabel,
    name: input.name,
    email: input.email,
    subject: input.subject,
    budget: input.budget || undefined,
    message: input.message,
  };

  try {
    if (provider === "resend") {
      const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
      if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) return "unconfigured";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: CONTACT_FROM_EMAIL,
          to: [CONTACT_TO_EMAIL],
          reply_to: input.email,
          subject: `[Portfolio] ${input.subject}`,
          text: [
            `Project type: ${payload.projectType}`,
            `From: ${payload.name} <${payload.email}>`,
            payload.budget ? `Budget: ${payload.budget}` : null,
            "",
            payload.message,
          ]
            .filter((l) => l !== null)
            .join("\n"),
        }),
        signal: AbortSignal.timeout(10_000),
      });
      return res.ok ? "sent" : "failed";
    }

    if (provider === "webhook") {
      const url = process.env.CONTACT_WEBHOOK_URL;
      if (!url) return "unconfigured";
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10_000),
      });
      return res.ok ? "sent" : "failed";
    }

    return "unconfigured";
  } catch (error) {
    console.error("Contact delivery failed", error);
    return "failed";
  }
}
