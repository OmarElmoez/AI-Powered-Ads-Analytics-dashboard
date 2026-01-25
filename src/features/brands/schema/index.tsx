import z from "zod"

export const setupBrandByAgencySchema = z.object({
    name: z.string().min(1, "Brand name is required").max(255),
    logo: z.file().optional(),
    ownerEmail: z.email({
        message: "Invalid email address",
    }),
})
export type TSetupBrandByAgencyValues = z.infer<typeof setupBrandByAgencySchema>


export const InviteMemberAgencyToBrandSchema = z.object({
    email: z.string().email({
        message: "Invalid email address",
    }),
    role: z.string(),
})
export type TInviteMemberAgencyToBrand = z.infer<typeof InviteMemberAgencyToBrandSchema>