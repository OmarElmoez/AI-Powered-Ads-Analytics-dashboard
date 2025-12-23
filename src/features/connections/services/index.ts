import { apiClient, type ApiError } from "@/lib/axios.ts";
import type { TPlatform } from "@/features/connections/types";

type TConnectPlatformResponse = {
  authUrl: string
}

export const connectPlatform = async ({platform}: {platform: TPlatform}): Promise<TConnectPlatformResponse | ApiError> => {
  try {
    const res = await apiClient.post<TConnectPlatformResponse>(`/adylft-connection`, {platform});
    return res.data;
  } catch (error) {
    return error as ApiError;
  }
}

export const getPlatformAccounts = async ({platform}: {platform: TPlatform}) => {
  try {
    const res = await apiClient.get(`/adylft-connection/accounts/${platform}`);
    return res.data;
  } catch (error) {
    return error as ApiError;
  }
}

export const confirmAccount = async ({adAccountId, platform}: {adAccountId: string, platform: TPlatform}) => {
  try {
    const res = await apiClient.post('/connection', {adAccountId, platform});
    return res.data;
  } catch (error) {
    return error as ApiError;
  }
}