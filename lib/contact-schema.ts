import { z } from "zod";

/** Shared by the client form (instant feedback) and the server action (authoritative). */
export const contactSchema = z.object({
  projectType: z.string().min(1, "Choose what you’re building.").max(40),
  name: z.string().trim().min(2, "Please enter your name.").max(100, "That name is too long."),
  email: z.email("Please enter a valid email address.").max(200),
  subject: z.string().trim().min(3, "Please add a short subject.").max(150, "Keep the subject under 150 characters."),
  budget: z.string().trim().max(60, "Keep the budget under 60 characters.").optional(),
  message: z
    .string()
    .trim()
    .min(20, "Tell me a little more (at least 20 characters).")
    .max(5000, "Keep the message under 5,000 characters."),
  /** Honeypot: hidden from people, often filled in by bots. Must stay empty. */
  website: z.string().max(0).optional(),
  /** Milliseconds between the form appearing and being submitted. */
  elapsedMs: z.number().int().nonnegative(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactResult =
  | { status: "success" }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<keyof ContactInput, string>> };
