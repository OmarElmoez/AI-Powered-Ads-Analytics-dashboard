import { passwordSchema } from "@/features/auth/schemas"
import z from "zod"

export const inviteMemberSchema = z.object({
    email: z.email({ message: "Invalid email address" }),
    role: z.string().min(1, "role is required"),
    organization_type: z.string().min(1, "organization type is required"),
})

export type TInviteMember = z.infer<typeof inviteMemberSchema>


export const inviteAcceptSchema = z.object({
    email: z.email(),
    firstName: z.string().trim().min(1, "First name is required").max(255).refine((val) => {
        const letters = val.replace(/[^\p{L}]/gu, "");
        return letters.length >= 4;
    }, "First name must contain at least 4 letters"),
    lastName: z.string().trim().min(1, "Last name is required").max(255).refine((val) => {
        const letters = val.replace(/[^\p{L}]/gu, "");
        return letters.length >= 4;
    }, "Last name must contain at least 4 letters"),
    password: passwordSchema,
    workspaceName: z.string().trim().optional(),
    logo: z.file().optional(),
    requiresExtraInfo: z.boolean()
}).superRefine((data, ctx) => {
    if (data.requiresExtraInfo) {
        if (!data.workspaceName || data.workspaceName.trim() === "") {
            ctx.addIssue({
                code: "custom",
                path: ["workspaceName"],
                message: "Workspace name is required",
            });
        }
    }
});

export type TInviteAccept = z.infer<typeof inviteAcceptSchema>