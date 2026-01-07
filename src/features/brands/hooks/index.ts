import { useAuthStore } from "@/features/auth/store";
import { getBrandsForAgency } from "../services";
import { brandsKeys } from "@/lib/query-keys";
import { useQuery } from "@tanstack/react-query";

export const useGetBrands = () => {
    const { isLoggin, user } = useAuthStore();
    const { data: brands, isError: isErrorBrands, isLoading: isLoadingBrands } = useQuery({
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

    return { brands, isErrorBrands, isLoadingBrands }
};

