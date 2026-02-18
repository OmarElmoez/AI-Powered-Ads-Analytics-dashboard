import { z } from "zod"

// ======================= Global Schemas =======================
export const passwordSchema = z.string()
  .min(8, "Password must be at least 8 characters long")

  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")

  .regex(/[a-z]/, "Password must contain at least one lowercase letter")

  .regex(/[0-9]/, "Password must contain at least one number")

  .regex(/[^a-zA-Z0-9\s]/, "Password must contain at least one special character (e.g., !@#$%^&*)");

// ======================= Sign-UP =======================
export const signUpSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(20).refine((val) => {
    const letters = val.replace(/[^\p{L}]/gu, "");
    return letters.length >= 3;
  }, "First name must contain at least 3 letters"),
  lastName: z.string().trim().min(1, "Last name is required").max(20).refine((val) => {
    const letters = val.replace(/[^\p{L}]/gu, "");
    return letters.length >= 3;
  }, "Last name must contain at least 3 letters"),
  email: z.email({
    message: "Invalid email address",
  }),
  password: passwordSchema,
})
export type TSignUpValues = z.infer<typeof signUpSchema>

// ======================= Sign-In =======================
export const signInSchema = z.object({
  email: z.email({ message: "Invalid email address" }),
  password: z.string().min(1, "Password is required"),
})
export type TSignInValues = z.infer<typeof signInSchema>

// ======================= Role =======================
export const roleSchema = z.object({
  organization_type: z.string().min(1, "You must define your organization type"),
  role: z.enum(["Owner", "Admin", "Member"])
})
export type TRoleValues = z.infer<typeof roleSchema>

// ======================= Setup Workspace =======================
export const setupWorkspaceSchema = z.object({
  name: z.string().min(1, "Workspace name is required").max(255),
  logo: z.file().optional(),
})
export type TSetupWorkspaceValues = z.infer<typeof setupWorkspaceSchema>


// ======================= Reset Password =======================
export const resetPasswordSchema = z
  .object({
    email: z.email({ message: "Invalid email address" }),
    newPassword: passwordSchema,
    reEnteredPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.reEnteredPassword, { path: ["reEnteredPassword"], message: "Passwords do not match" });
export type TResetPasswordValues = z.infer<typeof resetPasswordSchema>
