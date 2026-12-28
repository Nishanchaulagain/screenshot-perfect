import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long")
    .regex(/^[+\d][\d\s()-]{5,}$/, "Please enter a valid phone number")
    .or(z.literal("")),
  subject: z.string().trim().min(2, "Please add a subject").max(150, "Subject is too long"),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(2000, "Message is too long"),
  /** Hidden field a person leaves empty. */
  trap: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
