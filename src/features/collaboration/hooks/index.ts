import { collaborationKeys } from "@/lib/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { acceptInvitation, getCollaborations, getTokenInvitation, sendInviteCollaboration } from "../services";
import { useParams } from "react-router-dom";
import type { TResponseTokenInvite } from "../types";
import type { TInviteAccept, TInviteMember } from "../schema";
import { createAgency, signUpUser } from "@/features/auth/services";
import { useAuthStore } from "@/features/auth/store";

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


export const useAcceptInvite = (isInviteAgency: boolean) => {
    const { token } = useParams();
    const setTokens = useAuthStore((s) => s.setTokens);

    return useMutation({
        mutationFn: async (data: TInviteAccept) => {
            if (!token) throw new Error("Invitation token is missing");

            if (!isInviteAgency) {
                const newData = {
                    firstName: data.firstName,
                    lastName: data.lastName,
                    password: data.password,
                };

                return acceptInvitation(token, newData);
            } else {

                const dataSignUp = {
                    firstName: data.firstName,
                    lastName: data.lastName,
                    password: data.password,
                    email: data.email,
                };

                const signUpResponse = await signUpUser(dataSignUp);

                const { accessToken, refreshToken } = signUpResponse;

                setTokens({
                    accessToken: accessToken,
                    refreshToken: refreshToken,
                });

                const dataCreateAgency = {
                    name: data.workspaceName as string,
                    logo: data.logo,
                };

                return createAgency(dataCreateAgency);
            }
        },

        onSuccess: () => {
            if (!isInviteAgency) {
                window.location.href = "/auth/sign-in";
                return;
            }

            if (isInviteAgency) {
                window.location.href = "/";
            }
        },
        meta: {
            successMessage: "Accept Invitation Successfully!",
        },
    });
};
