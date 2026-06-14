import { apiClient } from "@/lib/axios";
import type { TInviteMember } from "../schema";
import type {
  TAcceptInvitationBrandOrAgency,
  TDeleteMemberResponse,
  TResponseCollaboration,
  TResponseInviteUser,
  TResponseTokenInvite,
} from "../types";

export const getCollaborations = async (): Promise<TResponseCollaboration> => {
    const res = await apiClient.get('/seats/overview');
    return res.data
}


export const sendInviteCollaboration = async (data: TInviteMember): Promise<TResponseInviteUser> => {
    const res = await apiClient.post('/seats/invite', data);
    return res.data
}

export const deleteMemberInvite = async (
  id: string,
): Promise<TDeleteMemberResponse> => {
    const res = await apiClient.delete(`/seats/user/${id}`);
    return res.data
}

export const getTokenInvitation = async (token: string | undefined): Promise<TResponseTokenInvite> => {
    const res = await apiClient.get(`/seats/invitation/${token}`);
    return res.data
}


export const acceptInvitation = async (token: string | undefined, data: TAcceptInvitationBrandOrAgency): Promise<TResponseTokenInvite> => {
    const res = await apiClient.post(`/seats/accept/${token}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data
}

