import { useAuthStore } from "@/features/auth/store";
import { createBrandByagency, getBrandsForAgency, inviteMemberAgencyToBrands } from "../services";
import { agencyTeamKeys, brandsKeys } from "@/lib/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import type { TInviteMemberAgencyToBrand } from "../schema";

export const useGetBrands = () => {
    const { isLoggin, user } = useAuthStore();
    const { data: brands, isError: isErrorBrands, isLoading: isLoadingBrands, error: errorBrands, refetch: refetchBrands } = useQuery({
        queryKey: brandsKeys.allBrands(),
        queryFn: () => getBrandsForAgency(),
        meta: {
            errorMessage: false
        },
        enabled: !!isLoggin && user?.organization_type === "Agency",
        staleTime: Infinity,
        refetchOnMount: false,
        refetchOnReconnect: false,
        retry: false,
    });

    return { brands, isErrorBrands, isLoadingBrands, errorBrands, refetchBrands }
};




export const useCreateBrandByAgency = () => {
    const navigate = useNavigate();
    const queryclient = useQueryClient();
    return useMutation({
        mutationFn: createBrandByagency,
        onSuccess: async () => {
            navigate("/settings/brands"),
                queryclient.invalidateQueries({
                    queryKey: brandsKeys.allBrands(),
                });
        },
        meta: {
            successMessage: "Invite sent successfully!",
        },
    });
};





export const useInviteMemberAgencyToBrand = () => {
    const navigate = useNavigate();
    const { brandId } = useParams();
    const queryclient = useQueryClient();
    if (!brandId) throw new Error("brandId is required");
    return useMutation({
        mutationFn: (data: TInviteMemberAgencyToBrand) => inviteMemberAgencyToBrands(data, brandId),
        onSuccess: async () => {
            await queryclient.invalidateQueries({
                queryKey: agencyTeamKeys.allAgencies(),
            });

            navigate("/settings/brands");
        },
        meta: {
            successMessage: "Invite sent successfully!",
        },
    });
};
