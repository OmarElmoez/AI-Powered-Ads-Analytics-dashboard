import { passwordSchema } from "@/features/auth/schemas"
import z from "zod"

export const inviteMemberSchema = z.object({
    email: z.email({ message: "Invalid email address" }),
    role: z.string().min(1, "role is required"),
    organization_type: z.string().min(1, "organization type is required"),
})

export type TInviteMember = z.infer<typeof inviteMemberSchema>


export const inviteAcceptSchema = z.object({
    firstName: z.string().trim().min(1, "First name is required").max(255),
    lastName: z.string().trim().min(1, "Last name is required").max(255),
    password: passwordSchema,
})

export type TInviteAccept = z.infer<typeof inviteAcceptSchema>