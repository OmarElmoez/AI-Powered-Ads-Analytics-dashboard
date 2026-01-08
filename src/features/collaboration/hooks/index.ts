import { collaborationKeys } from "@/lib/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { acceptInvitation, getCollaborations, getTokenInvitation, sendInviteCollaboration } from "../services";
import { useParams } from "react-router-dom";
import type { TResponseTokenInvite } from "../types";
import type { TInviteAccept, TInviteMember } from "../schema";

export const useCollaborations = () => {
    const { data: collaborations, isLoading: isLoadingCollaborations, isError: isErrorFetchCollaboration, error: ErrorFetchCollaboration, refetch: refetchCollaboartion } = useQuery<any>({
        queryKey: collaborationKeys.allCollaborations(),
        queryFn: () => getCollaborations(),
        meta: {
            errorMessage: false
        },
    });

    return { collaborations, isLoadingCollaborations, isErrorFetchCollaboration, ErrorFetchCollaboration, refetchCollaboartion }
};



export const useGetTokenInvitation = () => {
    const { token } = useParams()
    const { data: dataTokenInvitation, isLoading: isLoadingDataTokenInvitation, isError: isErrorDataTokenInvitation } = useQuery<TResponseTokenInvite>({
        queryKey: collaborationKeys.tokenInvitation(token),
        queryFn: () => getTokenInvitation(token),
        enabled: !!token
    });

    return { dataTokenInvitation, isLoadingDataTokenInvitation, isErrorDataTokenInvitation }
};




export const useInviteMember = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: TInviteMember) => sendInviteCollaboration(data),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: collaborationKeys.allCollaborations(),
            });
        },
        meta: {
            successMessage: "Invite Member Successfully! ",
        },
    });
};


export const useAcceptInvite = () => {
    const { token } = useParams();
    return useMutation({
        mutationFn: (data: TInviteAccept) => {
            if (!token) throw new Error("Invitation token is missing");
            return acceptInvitation(token, data);
        },
        onSuccess: () => {
            window.location.href = "/auth/sign-in";
        },
        meta: {
            successMessage: "Accept Invitation Successfully!",
        },
    });
};
