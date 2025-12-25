import type { TRoleValues, TSetupBrandValues, TSignInValues, TSignUpValues } from "@/features/auth/schemas";
import { apiClient, refreshClient, type ApiError } from "@/lib/axios.ts";
import type { TUser } from "../types";

type TSignResponse = {
  redirectUrl: string,
  accessToken: string
  refreshToken: string
}

export const signUpUser = async ({ data }: { data: TSignUpValues }): Promise<TSignResponse | ApiError> => {
  try {
    const res = await apiClient.post<TSignResponse>('/auth/signup', data)
    return res.data;
  } catch (err) {
    return err as ApiError;
  }
}

export const signInUser = async ({ data }: { data: TSignInValues }): Promise<TSignResponse | ApiError> => {
  try {
    const res = await apiClient.post<TSignResponse>('/auth/signin', data)
    return res.data;
  } catch (err) {
    return err as ApiError;
  }
}

export const updateUserProfile = async ({ data }: { data: TRoleValues }) => {
  try {
    const res = await apiClient.patch('/user-profile/update', data)
    return res.data;
  } catch (err) {
    return err as ApiError;
  }
}

export const createBrand = async ({ data }: { data: TSetupBrandValues }) => {
  try {
    // {
    //       headers: { 'Content-Type': 'multipart/form-data' }
    //     }
    const res = await apiClient.post('/brand', data)
    return res.data;
  } catch (err) {
    return err as ApiError;
  }
}

export const getNewToken = async ({ refreshToken }: { refreshToken: string }) => {
  return await refreshClient.post('/auth/refresh', { refreshToken });
}

export const getCurrentUser = async (): Promise<TUser> => {
  const res =  await apiClient.get('/user-profile/me');
  return res.data
}

export const authenticateGoogleUser = async ({ googleAccessToken }: { googleAccessToken: string }) => {
  try {
    const res = await apiClient.post('/auth/authnticate-google-user', { googleAccessToken });
    console.log('from authenticate google user', res);
    return res.data;
  } catch (err) {
    return err as ApiError;
  }
}