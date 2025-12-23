import { apiClient, type ApiError } from "@/lib/axios.ts";

type TConnectPlatformResponse = {
  authUrl: string
}

export const connectPlatform = async ({platform}: {platform: 'google' | 'meta'}): Promise<TConnectPlatformResponse | ApiError> => {
  try {
    const res = await apiClient.post<TConnectPlatformResponse>(`/adylft-connection`, {platform});
    return res.data;
  } catch (error) {
    return error as ApiError;
  }
}