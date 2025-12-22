import type { TRoleValues, TSetupBrandValues, TSignUpValues } from "@/features/auth/schemas";
import { apiClient, type ApiError } from "@/lib/axios.ts";

type TSignUpResponse = {
  redirectUrl: string,
}

export const signUpUser = async ({data}: {data: TSignUpValues}): Promise<TSignUpResponse | ApiError> => {
  try {
    const res = await apiClient.post<TSignUpResponse>('/auth/signup', data)
    console.log(res,'res')
    return res.data;
  } catch (err) {
    return err as ApiError;
  }
}

export const updateUserProfile = async ({data}: {data: TRoleValues | TSetupBrandValues}) => {
  try {
    const res = await apiClient.patch('/user-profile/update', data)
    return res.data;
  } catch (err) {
    return err as ApiError;
  }
}