import type { TRoleValues, TSetupWorkspaceValues, TSignInValues, TSignUpValues } from "@/features/auth/schemas";
import { apiClient, refreshClient, type ApiError } from "@/lib/axios.ts";
import type { TUser } from "../types";

type TSignResponse = {
  redirectUrl: string,
  accessToken: string
  refreshToken: string
}

export const signUpUser = async (data: TSignUpValues): Promise<TSignResponse> => {
  const res = await apiClient.post<TSignResponse>('/auth/signup', data)
  return res.data;
}

export const signInUser = async ({ data }: { data: TSignInValues }): Promise<TSignResponse | ApiError> => {
  try {
    const res = await apiClient.post<TSignResponse>('/auth/signin', data)
    return res.data;
  } catch (err) {
    return err as ApiError;
  }
}

export const updateUserProfile = async ({ data }: { data: TRoleValues | { image: File } }) => {
  try {
    let payload: FormData | TRoleValues

    if ('image' in data) {
      payload = new FormData()
      payload.append('image', data.image)
    } else {
      payload = data
    }
    const res = await apiClient.patch('/user-profile/update', payload, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return res.data;
  } catch (err) {
    return err as ApiError;
  }
}

export const createBrand = async (data: TSetupWorkspaceValues) => {
  const res = await apiClient.post('/brand', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return res.data;
}

export const createAgency = async (data: TSetupWorkspaceValues) => {
  const res = await apiClient.post('/agency', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return res.data;
}

export const getNewToken = async ({ refreshToken }: { refreshToken: string }) => {
  return await refreshClient.post('/auth/refresh', { refreshToken });
}

export const getCurrentUser = async (): Promise<TUser> => {
  const res = await apiClient.get('/user-profile/me');
  return res.data
}

export const authenticateGoogleUser = async () => {
  try {
    const res = await apiClient.post('/auth/authnticate-google-user');
    return res.data;
  } catch (err) {
    return err as ApiError;
  }
}

export const forgetPassword = async ({ email }: { email: string }) => {
  try {
    const res = await apiClient.post('/auth/forget-password', { email });
    return res.data;
  } catch (err) {
    return err as ApiError;
  }
}

type TResetPasswordResponse = {
  successMessage: string
}

export const resetPassword = async ({ newPassword, reEnteredPassword, resetToken }: { newPassword: string, reEnteredPassword: string, resetToken: string }): Promise<TResetPasswordResponse | ApiError> => {
  try {
    const res = await apiClient.post(`/auth/reset-password?reset-token=${resetToken}`, { newPassword, reEnteredPassword });
    return res.data;
  } catch (err) {
    return err as ApiError;
  }
}