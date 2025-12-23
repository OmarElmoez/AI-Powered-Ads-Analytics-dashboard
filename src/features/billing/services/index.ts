import { apiClient, type ApiError } from "@/lib/axios";


export const createCheckoutApi = async () => {
    try {
        const res = await apiClient.patch('/user-profile/update')
        return res.data;
    } catch (err) {
        return err as ApiError;
    }
}