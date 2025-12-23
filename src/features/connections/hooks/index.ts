import { useMutation, useQuery } from '@tanstack/react-query'
import { isApiError } from "@/lib/api-helper.ts";
import { connectPlatform, getPlatformAccounts } from "@/features/connections/services";
import { toast } from "sonner";
import type { TPlatform } from "@/features/connections/types";

export const useConnectPlatform = (platform: TPlatform) =>
  useMutation({
    mutationFn: () => connectPlatform({platform}),

    onSuccess: (res) => {
      if (isApiError(res)) {
        toast.error(res.message)
        return
      }
      window.location.assign(res.authUrl)
    },

    onError: () => {
      toast.error('Failed to connect platform')
    },
  })

export const usePlatformAccounts = (
  platform: TPlatform
) =>
  useQuery({
    queryKey: ['platformAccounts', platform],
    queryFn: () => getPlatformAccounts({platform}),
    enabled: !!platform,
    retry: false,
  })