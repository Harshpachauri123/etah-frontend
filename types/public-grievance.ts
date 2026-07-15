

import { z } from "zod";

// Public grievance form se backend ko bheja jane wala data
export const createGrievanceSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name kam se kam 2 characters ka hona chahiye"),

  email: z
    .string()
    .trim()
    .email("Valid email address enter karein"),

  phone: z
    .string()
    .trim()
    .regex(
      /^[6-9]\d{9}$/,
      "Valid 10-digit mobile number enter karein"
    ),

  complaint_category: z
    .string()
    .trim()
    .min(2, "Complaint category required hai"),

  ward: z
    .coerce
    .number()
    .int()
    .min(1, "Ward number kam se kam 1 hona chahiye"),

  incident_address: z
    .string()
    .trim()
    .min(3, "Incident address required hai"),

  description: z
    .string()
    .trim()
    .min(
      10,
      "Complaint description kam se kam 10 characters ka hona chahiye"
    ),
});

// Backend/database se complete grievance record
export const grievanceSchema = createGrievanceSchema.extend({
  id: z.coerce.number().int().positive(),
});

// Form data ka automatically generated type
export type CreateGrievanceData = z.infer<
  typeof createGrievanceSchema
>;

// Admin table ke complete record ka type
export type Grievance = z.infer<
  typeof grievanceSchema
>;
