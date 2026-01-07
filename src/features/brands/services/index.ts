import { apiClient } from "@/lib/axios";
import type { TResponseBrands } from "../types";

export const getBrandsForAgency = async () : Promise<TResponseBrands[]> => {
    const res = await apiClient.get('/agency/brands');
    return res.data
}
