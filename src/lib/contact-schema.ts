import { z } from "zod";

export const CONTACT_SERVICES = [
  "Website design",
  "Website development",
  "SEO",
  "Social media",
  "Combined project",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be under 100 characters."),
  email: z.string().trim().email("Please enter a valid email address."),
  country: z
    .string()
    .trim()
    .min(2, "Please enter your country (e.g. Australia, United Kingdom).")
    .max(80, "Country must be under 80 characters."),
  service: z.enum(CONTACT_SERVICES, {
    error: "Please select the service you require.",
  }),
  description: z
    .string()
    .trim()
    .min(20, "Please share a few details about your project (at least 20 characters).")
    .max(2000, "Description must be under 2,000 characters."),
});

export type ContactValues = z.infer<typeof contactSchema>;
