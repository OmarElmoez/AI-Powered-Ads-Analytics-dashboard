import { useAuthStore } from "@/features/auth/store";
import { createBrandByagency, getBrandsForAgency } from "../services";
import { brandsKeys } from "@/lib/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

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
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createBrandByagency,
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: brandsKeys.allBrands(),
            });
            navigate("/settings/brands")
        },
        meta: {
            successMessage: "Create Brand Successfully!",
        },
    });
};
