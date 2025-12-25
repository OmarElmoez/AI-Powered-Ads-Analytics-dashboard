import { useQuery } from "@tanstack/react-query";
import type { TUser } from "@/features/auth/types";
import { authKeys } from "@/lib/query-keys.ts";
import { getCurrentUser } from "@/features/auth/services";

const useGetCurrentUser = (refreshToken: string | null) => {
  return useQuery<TUser>({
    queryKey: authKeys.currentUser(),
    queryFn: () => getCurrentUser(),
    meta: {
      errorMessage: false
    },
    enabled: !!refreshToken,
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false,
  });
}

export default useGetCurrentUser;