import { z } from "zod";

// Contact form se backend ko bheja jane wala data
export const createContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, " 2 characters"),

  email: z
    .string()
    .trim()
    .email("Valid email address "),

  phone: z
    .string()
    .trim()
    .regex(
      /^[6-9]\d{9}$/,
      "Valid 10-digit mobile number "
    ),

  subject: z
    .string()
    .trim()
    .min(3, " 3 characters "),

  message: z
    .string()
    .trim()
    .min(2, " 2 "),
});

// Backend se admin dashboard me aane wala contact
export const contactSchema = createContactSchema.extend({
  id: z.number().int().positive(),
});

// Contact form ke data ka type
export type CreateContactData = z.infer<
  typeof createContactSchema
>;

// Admin table ke data ka type
export type Contact = z.infer<typeof contactSchema>;
