import { apiClient } from "@/lib/axios";
import type { TResponseBrands } from "../types";
import type { TInviteMemberAgencyToBrand, TSetupBrandByAgencyValues } from "../schema";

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