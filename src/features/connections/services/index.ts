import { apiClient, type ApiError } from "@/lib/axios.ts";
import type { TPlatform } from "@/features/connections/types";
import { useAuthStore } from "@/features/auth/store";
import { useBrandStore } from "@/features/brands/store";

type TConnectPlatformResponse = {
  authUrl: string
}

type TShopifyAuthResponse = {
  url: string
}

type TDisconnectShopifyResponse = {
  message: string
}

export const connectPlatform = async ({ platform }: { platform: TPlatform }): Promise<TConnectPlatformResponse | ApiError> => {
  try {
    const res = await apiClient.post<TConnectPlatformResponse>(`/adylft-connection`, { platform });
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

export const disconnectShopify = async (): Promise<TDisconnectShopifyResponse | ApiError> => {
  try {
    const res = await apiClient.delete<TDisconnectShopifyResponse>('/shopify-connection');
    return res.data;
  } catch (error) {
    return error as ApiError;
  }
}

export const getPlatformAccounts = async ({ platform }: { platform: TPlatform }) => {
  try {
    const res = await apiClient.get(`/adylft-connection/accounts/${platform}`);
    return res.data;
  } catch (error) {
    return error as ApiError;
  }
}

export const confirmAccount = async ({ adAccountId, platform, name, integratorEmail }: { adAccountId: string, platform: TPlatform, name: string, integratorEmail: string }) => {
  try {
    const res = await apiClient.post('/connection', { adAccountId, platform, name, integratorEmail });
    return res.data;
  } catch (error) {
    return error as ApiError;
  }
}

export const getAllAccounts = async (type: "connection" | "chat") => {
  const brandIdChat = useBrandStore.getState().selectBrand?.id;
  const brandIdConnection = useBrandStore.getState().selectBrandForConnection;
  const { user } = useAuthStore.getState();

  try {
    let headers: Record<string, string> | undefined;

    if (user?.organization_type === "Agency" && type === "connection" && brandIdConnection) {
      headers = {
        "x-brand-id": brandIdConnection,
      };
    }

    if (user?.organization_type === "Agency" && type === "chat" && brandIdChat) {
      headers = {
        "x-brand-id": brandIdChat,
      };
    }
    const res = await apiClient.get('/connection', {
      ...(headers && { headers }),
    });
    return res.data;
  } catch (error) {
    return error as ApiError;
  }
}

export const disconnectAccount = async ({ adAccountId }: { adAccountId: string }) => {
  try {
    const res = await apiClient.delete(`/connection/${adAccountId}`);
    return res.data;
  } catch (error) {
    return error as ApiError;
  }
}
