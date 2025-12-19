import { z } from "zod";

export const bookingConfigSchema = z.object({
  bookingPropertyId: z.string().min(1, "Property ID məcburidir"),
  reservationsUrl: z.string().url("Düzgün URL daxil edin"),
  partnerId: z.string().optional(),
  username: z.string().optional(),
  password: z.string().optional(),
  apiToken: z.string().optional(),
  enabled: z.boolean().optional(),
});

export type IBookingConfigForm = z.infer<typeof bookingConfigSchema>;
