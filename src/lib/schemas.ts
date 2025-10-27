import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  mobile: z
    .string()
    .regex(/^\d{10}$/, { message: "Please enter a valid 10-digit mobile number." }),
  userId: z
    .string()
    .min(4, { message: "User ID must be at least 4 characters." })
    .regex(/^[a-zA-Z0-9]+$/, {
      message: "User ID can only contain letters and numbers.",
    }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters." }),
  referralCode: z.string().optional(),
});

export const loginSchema = z.object({
  userId: z.string().min(1, { message: "User ID is required." }),
  password: z.string().min(1, { message: "Password is required." }),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
export type LoginSchema = z.infer<typeof loginSchema>;
