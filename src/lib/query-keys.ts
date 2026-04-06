import type { Brand } from "@/features/brands/store";
import type { Range } from "react-date-range";

export const chatKeys = {
    all: ['chat'],
    allPrompts: (selectedCategories: string[], selectedSubCategories: string[]) => [
        ...chatKeys.all,
        "all-prompts",
        selectedCategories,
        selectedSubCategories
    ],
    intialPrompts: () => [...chatKeys.all, 'initial-prompts'],
    aiModels: () => [...chatKeys.all, 'ai-models'],
    metrics: (platform: string | null, rangeFrom: Range[], rangeTo: Range[], selectBrand: Brand) => [...chatKeys.all, 'metrics', platform, rangeFrom, rangeTo, selectBrand],
    metricChart: (rangeFrom: Range[], rangeTo: Range[], metric: string | null) => [...chatKeys.all, 'metricChart', rangeFrom, rangeTo, metric],
    chatHistory: (selectBrand: string | undefined) => [...chatKeys.all, 'chat-history', selectBrand],
    getConversitions: (chatId: string | null) => [...chatKeys.all, 'get-conversition', chatId],
    getConversitionsShare: (chatId: string | undefined) => [...chatKeys.all, 'get-conversition-share', chatId]
}


export const authKeys = {
    all: ["auth"],
    currentUser: () => [...authKeys.all, "current-user"],
    currentSubscription: () => [...authKeys.all, 'subscription-user']
}



export const billingKeys = {
    all: ["billing"],
    informationBilling: () => [...billingKeys.all, "information-billing"],
    shopifyConnection: (brandId: string | null | undefined) => [...billingKeys.all, "shopify-connection", brandId]
}


export const collaborationKeys = {
    all: ["collaboration"],
    allCollaborations: () => [...collaborationKeys.all, 'all-collaboration'],
    tokenInvitation: (token: string | undefined) => [...collaborationKeys.all, 'data-token-invitation', token]
}


export const brandsKeys = {
    all: ["brands"],
    allBrands: () => [...brandsKeys.all, 'all-brands'],
}

export const agencyTeamKeys = {
    all: ["agency-team"],
    allAgencies: () => [...agencyTeamKeys.all, 'all-agency-team'],
    tokenInvitationAgencyTeam: (token: string | undefined) => [...agencyTeamKeys.all, 'data-token-invitation-agency-team', token]
}
