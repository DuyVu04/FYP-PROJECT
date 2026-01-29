import { z } from "zod";

export const registerSchema = z.object({
  username: z.string().min(3, "USERNAME_INVALID").max(10, "USERNAME_INVALID"),
  password: z.string().min(8, "PASSWORD_INVALID"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  dob: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid date"),
});

export type RegisterFormData = z.infer<typeof registerSchema>;