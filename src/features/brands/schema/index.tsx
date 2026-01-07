import z from "zod"

export const setupBrandFromAgencySchema = z.object({
    name: z.string().min(1, "Brand name is required").max(255),
    logo: z.file(),
    email: z.email({
        message: "Invalid email address",
    }),
})
export type TSetupBrandFromAgencyValues = z.infer<typeof setupBrandFromAgencySchema>