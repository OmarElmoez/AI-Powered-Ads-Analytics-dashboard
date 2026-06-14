import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { isApiError } from "@/lib/api-helper.ts";
import { connectPlatform, disconnectShopify, getAllAccounts, getPlatformAccounts, getShopifyAuthUrl } from "@/features/connections/services";
import { toast } from "sonner";
import type { TPlatform, TTableData } from "@/features/connections/types";
import { useEffect, useState } from "react";
import { useAuthStore } from '@/features/auth/store';
import { useBrandStore } from '@/features/brands/store';
import { billingKeys } from '@/lib/query-keys';

export const useConnectPlatform = (platform: TPlatform) =>
  useMutation({
    mutationFn: () => connectPlatform({ platform }),
    meta: {
      disableSuccessToast: true,
    },
    onSuccess: (res) => {
      if (isApiError(res)) {
        toast.error(res.message)
        return
      }
      window.location.assign(res.authUrl)
    },

    onError: () => {
      toast.error('Failed to connect to the platform')
    },
  })

export const useConnectShopify = () =>
  useMutation({
    mutationFn: () => getShopifyAuthUrl(),
    meta: {
      disableSuccessToast: true,
    },
    onSuccess: (res) => {
      if (isApiError(res)) {
        toast.error(res.message)
        return
      }
      window.location.assign(res.url)
    },

    onError: () => {
      toast.error('Failed to connect to Shopify')
    },
  })

export const useDisconnectShopify = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => disconnectShopify(),
    meta: {
      errorMessage: false,
    },
    onSuccess: async (res) => {
      if (isApiError(res)) {
        toast.error(res.message)
        return
      }

      await queryClient.invalidateQueries({
        queryKey: [...billingKeys.all, "shopify-connection"],
      });
      toast.success(res.message)
    },
    onError: () => {
      toast.error('Failed to disconnect Shopify')
    },
  })
}

export const usePlatformAccounts = (
  platform: TPlatform | undefined,
  connection_error: string | null
) =>
  useQuery({
    queryKey: ['platformAccounts', platform],
    queryFn: async () => {
      if (!platform) {
        return [];
      }

      if (connection_error) {
        throw new Error(`You canceled the ${platform} connection`)
      }

      const res = await getPlatformAccounts({ platform });

      if (isApiError(res)) {
        throw new Error(res.message)
      }

      return res;
    },
    enabled: !!platform,
    retry: false,
  })

export const useDebounce = <T>(value: T, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timeout);
  }, [value, delay]);
  return debouncedValue;
}


export const useGetPlatformsConnection = () => {
  const { isLoggin, user } = useAuthStore();
  const selectBrand = useBrandStore((state) => state?.selectBrand);
  const keys = user?.organization_type === "Brand" ? ["accountsPlatformsConnection"] : ["accountsPlatformsConnection", selectBrand]
  const enable = user?.organization_type === "Brand" ? isLoggin : (isLoggin && !!selectBrand)
  const { data: dataPlatformConnections, isLoading: isLoadingPlatformConnections } = useQuery({
    queryKey: keys,
    queryFn: async () => {
      const accounts = await getAllAccounts("chat");
      const platforms = Array.isArray(accounts)
        ? accounts.map((account: TTableData) => account.platform)
        : [];
      const uniquePlatforms = Array?.from(new Set(platforms));
      return uniquePlatforms;
    },
    enabled: enable
  });

  return { dataPlatformConnections, isLoadingPlatformConnections }
};
