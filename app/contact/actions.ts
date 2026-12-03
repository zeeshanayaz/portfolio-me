"use server";

import { contactSchema, type ContactInput, type ContactResult } from "@/lib/contact-schema";
import { deliverContactMessage } from "@/lib/contact-delivery";
import { getPages, getSite } from "@/lib/data";

/** Faster than this is almost certainly a bot. */
const MIN_FILL_MS = 3000;

export async function sendContactMessage(raw: ContactInput): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactInput;
      fieldErrors[key] ??= issue.message;
    }
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors };
  }

  const input = parsed.data;
  const email = getSite().email;

  // Spam checks. Bots get a generic error rather than a hint about what tripped them.
  if (input.website || input.elapsedMs < MIN_FILL_MS) {
    return { status: "error", message: `Your message couldn’t be sent. Please email ${email} instead.` };
  }

  const type = getPages().contact.projectTypes.find((t) => t.id === input.projectType);
  if (!type) return { status: "error", message: "Choose what you’re building.", fieldErrors: { projectType: "Choose what you’re building." } };

  const result = await deliverContactMessage({ ...input, projectTypeLabel: type.label });
  if (result === "sent") return { status: "success" };
  if (result === "unconfigured") {
    return { status: "error", message: `The contact form isn’t connected yet. Please email ${email} directly.` };
  }
  return { status: "error", message: `Something went wrong sending your message. Please try again or email ${email}.` };
}
