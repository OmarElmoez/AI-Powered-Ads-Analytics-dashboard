import { apiClient } from "@/lib/axios";
import { acceptInvitationAgencyTeamSchema, agencyTeamSchema, type TInviteAcceptAgencyTeam, type TInviteAgencyMember } from "../schema";
import { zRequest } from "@/lib/api-helper";

export const sendInviteAgencyMember = async (data: TInviteAgencyMember) => {
    const res = await apiClient.post('/agency/team/invite', data);
    return res.data
}


export const deleteAgencyMember = async (userId: string) => {
    const res = await apiClient.delete(`/agency/team/${userId}`);
    return res.data
}


export const getAgencyTeam = async ({ signal }: { signal: AbortSignal }) => {
    return zRequest(
        agencyTeamSchema,
        apiClient.get('/agency/team', { signal })
    )
}



export const getTokenAgencyTeamInvitation = async ({ signal }: { signal: AbortSignal }, token: string | undefined) => {
    return zRequest(
        acceptInvitationAgencyTeamSchema,
        apiClient.get(`/agency/team/invitation/${token}`, { signal })
    )
}


export const acceptInvitationAgencyTeam = async (token: string | undefined, data: TInviteAcceptAgencyTeam) => {
    const res = await apiClient.post(`/agency/team/accept/${token}`, data);
    return res.data
}
