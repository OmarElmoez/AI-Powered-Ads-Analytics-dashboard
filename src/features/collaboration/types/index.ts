import type { TStatusSubscription, TSubscriptionPlan } from "@/features/billing/types"


export type TSubscriptionCollaboration = {
    availableSeats: number
    pendingInvitations: number
    planType: TSubscriptionPlan
    restrictedSeats: number
    status: TStatusSubscription
    totalSeats: number
    usedSeats: number
}


export type TMemberPendingInvitations = {
    createdAt: string
    email: string
    firstName?: string
    lastName?: string
    expiresAt: string
    id: string
    invitedBy:
    {
        email: string
        firstName: string
        id: string
        lastName: string
    }
    role: "Owner" | "Member"
    organizationType?: "Agency" | "Brand" | null
}

export type TMemberSeatsInvitations = {

    userId: string,
    user: {
        id: string,
        email: string,
        firstName: string,
        lastName: string,
        role: "Owner" | "Member",
        image: string | null,
        organization_type?: "Agency" | "Brand" | null
    },
    isRestricted: boolean,
    createdAt: string
}

export type TCombainedMembers = {
    userId: string,
    email: string,
    firstName: string,
    lastName: string
    role: string
    image?: string
    status: string
    organization_type?: "Agency" | "Brand" | null,
    isRestricted: boolean,
}
export type TResponseCollaboration = {
    pendingInvitations: TMemberPendingInvitations[]
    restrictedWarning: null
    seats: TMemberSeatsInvitations[]
    subscription: TSubscriptionCollaboration
    warning: null
}



export type TResponseInviteUser = {
    id: string,
    brandId: string,
    email: string,
    role: string,
    invitedById: string,
    token: string,
    status: string,
    expiresAt: string,
    acceptedAt: null,
    createdAt: string,
    updatedAt: string,
    message?: string,
    billingUrl?: string,
    currentApprovedSeats?: number,
    nextCycleApprovedSeats?: number,
}

export type TDeleteMemberResponse = {
    success: boolean,
    message: string,
    billingUrl?: string,
    currentApprovedSeats?: number,
    nextCycleApprovedSeats?: number,
}


export type TResponseTokenInvite = {

    invitation: {
        brand: { id: string, name: string, logo: any }
        email: string
        expiresAt: string
        id: string
        invitedBy: { firstName: string, lastName: string, email: string }
        organization_type: "Brand" | "Agency",
        role: string
    },
    userExists: boolean
}



export type TAcceptInvitationBrandOrAgency = {
    firstName: string,
    lastName: string,
    password: string,
    agencyName?: string,
    logo?: File | null
}


