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


export const deleteBrand = async (
  id: string,
) => {
    const res = await apiClient.delete(`/agency/brands/${id}`);
    return res.data
}



export const inviteMemberAgencyToBrands = async (data:TInviteMemberAgencyToBrand , brandId: string | undefined) => {
    const res = await apiClient.post(`/seats/brand/${brandId}/agency-invite`, data)
    return res.data;
}

const brandHeader = (brandId?: string | null) =>
    brandId ? { headers: { "x-brand-id": brandId } } : undefined;

export const setBrandProfile = async (data: brandProfileValues, brandId?: string | null): Promise<{message: string, success: boolean}> => {
    const res = await apiClient.patch('brands/brand-profile', data, brandHeader(brandId))
    return res.data;
}

export const getBrandProfile = async (brandId?: string | null): Promise<brandProfileReceivedValues> => {
    return zRequest(
      getBrandProfileSchema,
      apiClient.get('brands/brand-profile', brandHeader(brandId))
    )
}
