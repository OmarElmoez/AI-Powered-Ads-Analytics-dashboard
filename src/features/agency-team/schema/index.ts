import { passwordSchema } from "@/features/auth/schemas";
import z from "zod"


/***
*
* Invite Agency Member Schema
*
*/

export const inviteAgencyMemberSchema = z.object({
    email: z.email({ message: "Invalid email address" }),
    role: z.string().min(1, "role is required"),
})

export type TInviteAgencyMember = z.infer<typeof inviteAgencyMemberSchema>



/**
*
* Agency Team Schema
*
*/

const brandsSchema = z.object({
    brandId: z.string(),
    isRestricted: z.boolean(),
    brand: z.object({
        id: z.string(),
        name: z.string(),
        logo: z.string().nullable()
    })
});



const teamMemberSchema = z.object({
    id: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    email: z.string(),
    role: z.enum(["Member", "Owner"]),
    image: z.string().nullable(),
    createdAt: z.string(),
    brands: z.array(brandsSchema),
});



const pendingTeamMemberSchema = z.object({
    id: z.string(),
    email: z.string(),
    role: z.enum(["Member", "Owner"]),
    expiresAt: z.string(),
    createdAt: z.string(),
    invitedBy: z.object({
        id: z.string(),
        firstName: z.string(),
        lastName: z.string(),
        email: z.string(),
    }),
});


export const agencyTeamSchema = z.object({
    teamMembers: z.array(teamMemberSchema),
    pendingInvitations: z.array(pendingTeamMemberSchema),
});


const combainedMemberAgencySchema = z.object({
    userId: z.string(),
    email: z.string(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    role: z.string(),
    status: z.enum(["Pending", "Accepted"]),
    image: z.string().optional().nullable(),
    brands: z.array(brandsSchema),
});


export type TCombainedMembersAgencySchema = z.infer<typeof combainedMemberAgencySchema>;
export type TTeamMemberSchema = z.infer<typeof teamMemberSchema>;
export type TPendingTeamMemberSchema = z.infer<typeof pendingTeamMemberSchema>;


/*
*
* Invitation Accept Schema agency team
*
*/


export const inviteAcceptAgencyTeamSchema = z.object({
    email: z.email(),
    firstName: z.string().trim().min(1, "First name is required").max(255).refine((val) => {
        const letters = val.replace(/[^\p{L}]/gu, "");
        return letters.length >= 4;
    }, "First name must contain at least 4 letters"),
    lastName: z.string().trim().min(1, "Last name is required").max(255).refine((val) => {
        const letters = val.replace(/[^\p{L}]/gu, "");
        return letters.length >= 4;
    }, "Last name must contain at least 4 letters"),
    password: passwordSchema
})
export type TInviteAcceptAgencyTeam = z.infer<typeof inviteAcceptAgencyTeamSchema>



const invitationTokenAgencyTeamSchema = z.object({
    id: z.string(),
    email: z.string(),
    role: z.enum(["Member", "Owner"]),
    expiresAt: z.string(),
    invitedBy: z.object({
        firstName: z.string(),
        lastName: z.string(),
        email: z.string(),
    }),
    agency: z.object({
        id: z.string(),
        name: z.string(),
        logo: z.string().nullable(),
    })
});


export const acceptInvitationAgencyTeamSchema = z.object({
    invitation: invitationTokenAgencyTeamSchema,
    userExists: z.boolean(),
});

