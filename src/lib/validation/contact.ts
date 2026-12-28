import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters.").max(80),
  email: z.email("Enter a valid email address.").max(254),
  company: z.string().trim().max(120).optional().default(""),
  topic: z.enum(["software", "ai", "product", "partnership", "other"]),
  message: z.string().trim().min(20, "Please add a little more detail (at least 20 characters).").max(4000),
  // A non-empty honeypot is treated as a bot submission by the route.
  website: z.string().max(500).optional().default("")
});

export type ContactInput = z.infer<typeof contactSchema>;
