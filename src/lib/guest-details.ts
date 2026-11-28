import { z } from "zod";

export const guestDetailsSchema = z.object({
  doorCode: z.string().min(1),
  buildingCode: z.string().min(1),
  wifiName: z.string().min(1),
  wifiPassword: z.string().min(1),
});

export type GuestDetails = z.infer<typeof guestDetailsSchema>;