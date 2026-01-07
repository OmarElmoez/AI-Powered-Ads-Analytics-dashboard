import { apiClient } from "@/lib/axios";
import type { TResponseBrands } from "../types";
import type { TSetupBrandByAgencyValues } from "../schema";

export const getBrandsForAgency = async (): Promise<TResponseBrands[]> => {
    const res = await apiClient.get('/agency/brands');
    return res.data
}



export const createBrandByagency = async (data: TSetupBrandByAgencyValues) => {
    const res = await apiClient.post('/agency/brands', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    })
    return res.data;
}
