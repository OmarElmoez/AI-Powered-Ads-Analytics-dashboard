import { collaborationKeys } from "@/lib/query-keys";
import { useQuery } from "@tanstack/react-query";
import { getCollaborations, getTokenInvitation } from "../services";
import { useParams } from "react-router-dom";
import type { TResponseTokenInvite } from "../types";

export const useCollaborations = () => {
    const { data: collaborations, isLoading: isLoadingCollaborations } = useQuery<any>({
        queryKey: collaborationKeys.allCollaborations(),
        queryFn: () => getCollaborations(),
        meta: {
            errorMessage: false
        },
    });

    return { collaborations, isLoadingCollaborations }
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


