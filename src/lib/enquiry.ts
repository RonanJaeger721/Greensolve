import { z } from "zod";
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(120),
  company: z.string().trim().max(160).optional().default(""),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .max(30)
    .regex(/^[+\d\s().-]+$/, "Use digits and standard phone punctuation."),
  email: z.email("Enter a valid email address.").max(254),
  location: z.string().trim().min(2, "Enter the project location.").max(200),
  projectType: z.enum(["Residential", "Commercial", "Industrial", "Other"]),
  timeline: z.string().trim().max(200).optional().default(""),
  description: z
    .string()
    .trim()
    .min(20, "Describe your project in at least 20 characters.")
    .max(5000),
  consent: z.literal(true, {
    error: "Please agree to being contacted about your enquiry.",
  }),
  website: z.string().max(0).optional().default(""),
});
export function deliveryConfigured() {
  return !!(
    process.env.RESEND_API_KEY &&
    process.env.ENQUIRY_FROM &&
    process.env.ENQUIRY_TO
  );
}
