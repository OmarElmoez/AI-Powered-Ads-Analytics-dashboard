import { agencyTeamKeys } from "@/lib/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { TInviteAcceptAgencyTeam, TInviteAgencyMember } from "../schema";
import { acceptInvitationAgencyTeam, deleteAgencyMember, getAgencyTeam, getTokenAgencyTeamInvitation, sendInviteAgencyMember } from "../services";
import { useAuthStore } from "@/features/auth/store";
import { useParams } from "react-router-dom";

export const useInviteAgencyMember = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: TInviteAgencyMember) => sendInviteAgencyMember(data),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: agencyTeamKeys.allAgencies(),
            });
        },
        meta: {
            successMessage: "Agency Member Invited Successfully!",
        },
    });
};



export const useDeleteAgencyMember = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (userId: string) => deleteAgencyMember(userId),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: agencyTeamKeys.allAgencies(),
            });
        },
        meta: {
            successMessage: "Agency Member Deleted Successfully!",
        },
    });
};





export const useGetAgencyTeam = () => {
    const { isLoggin, user } = useAuthStore();
    const { data: agencyTeam, isError: isErrorAgencyTeam, isLoading: isLoadingAgencyTeam, error: errorAgencyTeam, refetch: refetchAgencyTeam } = useQuery({
        queryKey: agencyTeamKeys.allAgencies(),
        queryFn: ({ signal }) => getAgencyTeam({ signal }),
        meta: {
            errorMessage: false
        },
        enabled: !!isLoggin && user?.organization_type === "Agency",
        staleTime: 5 * 60 * 1000,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });
    const emailsAgencyTeam = agencyTeam?.teamMembers?.map((member) => member?.email) || [];

    return { agencyTeam, isErrorAgencyTeam, isLoadingAgencyTeam, errorAgencyTeam, refetchAgencyTeam, emailsAgencyTeam }
};







export const useGetTokenInvitationAgencyTeam = () => {
    const { token } = useParams()
    const { data: dataTokenInvitationAgencyTeam, isLoading: isLoadingDataTokenInvitationAgencyTeam, isError: isErrorDataTokenInvitationAgencyTeam } = useQuery({
        queryKey: agencyTeamKeys.tokenInvitationAgencyTeam(token),
        queryFn: ({ signal }) => getTokenAgencyTeamInvitation({ signal }, token),
        enabled: !!token
    });

    return { dataTokenInvitationAgencyTeam, isLoadingDataTokenInvitationAgencyTeam, isErrorDataTokenInvitationAgencyTeam }
};


export const useAcceptInviteAgencyTeam = () => {
    const { token } = useParams();

    return useMutation({
        mutationFn: async (data: TInviteAcceptAgencyTeam) => {
            if (!token) throw new Error("Invitation Token is Missing");

            return acceptInvitationAgencyTeam(token, data);

        },

        onSuccess: () => {
            window.location.href = "/auth/sign-in";

        },
        meta: {
            successMessage: "Accept Invitation Successfully!",
        },
    });
};
