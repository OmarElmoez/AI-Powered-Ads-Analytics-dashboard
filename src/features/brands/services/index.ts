import { apiClient } from "@/lib/axios";
import type { TResponseBrands } from "../types";
import type { TInviteMemberAgencyToBrand, TSetupBrandByAgencyValues } from "../schema";
import {
    type brandProfileReceivedValues,
    type brandProfileValues,
    getBrandProfileSchema
} from "@/features/connections/schemas/brand-profile.tsx";
import { zRequest } from "@/lib/api-helper.ts";

export const getBrandsForAgency = async (): Promise<TResponseBrands[]> => {
    const res = await apiClient.get('/agency/brands');
    return res.data
}



export const createBrandByagency = async (data: TSetupBrandByAgencyValues) => {
    const res = await apiClient.post('/agency/brands', data)
    return res.data;
}


export const inviteMemberAgencyToBrands = async (data:TInviteMemberAgencyToBrand , brandId: string | undefined) => {
    const res = await apiClient.post(`/seats/brand/${brandId}/agency-invite`, data)
    return res.data;
}

export const setBrandProfile = async (data: brandProfileValues): Promise<{message: string, success: boolean}> => {
    const res = await apiClient.patch('brands/brand-profile', data)
    return res.data;
}

export const getBrandProfile = async (): Promise<brandProfileReceivedValues> => {
    return zRequest(
      getBrandProfileSchema,
      apiClient.get('brands/brand-profile')
    )
}