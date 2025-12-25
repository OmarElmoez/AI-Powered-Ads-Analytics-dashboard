import { apiClient, type ApiError } from "@/lib/axios.ts";
import type { TPlatform } from "@/features/connections/types";

type TConnectPlatformResponse = {
  authUrl: string
}

type TShopifyAuthResponse = {
  url: string
}

export const connectPlatform = async ({platform}: {platform: TPlatform}): Promise<TConnectPlatformResponse | ApiError> => {
  try {
    const res = await apiClient.post<TConnectPlatformResponse>(`/adylft-connection`, {platform});
    return res.data;
  } catch (error) {
    return error as ApiError;
  }
}

export const getShopifyAuthUrl = async (): Promise<TShopifyAuthResponse | ApiError> => {
  try {
    const res = await apiClient.get<TShopifyAuthResponse>('/shopify-connection/auth-url');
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

export const confirmAccount = async ({adAccountId, platform, name}: {adAccountId: string, platform: TPlatform, name: string}) => {
  try {
    const res = await apiClient.post('/connection', {adAccountId, platform, name});
    return res.data;
  } catch (error) {
    return error as ApiError;
  }
}

export const getAllAccounts = async () => {
  try {
    const res = await apiClient.get('/connection');
    return res.data;
  } catch (error) {
    return error as ApiError;
  }
}

export const disconnectAccount = async ({adAccountId}: {adAccountId: string}) => {
  try {
    const res = await apiClient.delete(`/connection/${adAccountId}`);
    return res.data;
  } catch (error) {
    return error as ApiError;
  }
}
