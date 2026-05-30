import { z } from "zod";

// Shared inquiry schema for both the contact form and the per-tour booking form.
// `website` is a honeypot: real users never fill it, bots often do.
export const inquirySchema = z.object({
  type: z.enum(["CONTACT", "BOOKING"]).default("CONTACT"),
  name: z.string().trim().min(2, "name").max(120),
  email: z.string().trim().email("email").max(200),
  phone: z.string().trim().max(60).optional().or(z.literal("")),
  locale: z.string().trim().max(8).default("en"),
  tourSlug: z.string().trim().max(80).optional().or(z.literal("")),
  startDate: z.string().trim().max(60).optional().or(z.literal("")),
  groupSize: z.coerce.number().int().min(1).max(60).optional(),
  language: z.enum(["en", "ja"]).optional(),
  message: z.string().trim().min(5, "message").max(4000),
  source: z.string().trim().max(120).optional().or(z.literal("")),
  // honeypot — must be empty
  website: z.string().max(0).optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const unmatchedQuestionSchema = z.object({
  text: z.string().trim().min(2).max(500),
  locale: z.string().trim().max(8).default("en"),
});
