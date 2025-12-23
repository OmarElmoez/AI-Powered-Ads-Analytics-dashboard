import { apiClient, type ApiError } from "@/lib/axios";


export const createCheckoutApi = async (planType: string) => {
    try {
        const res = await apiClient.post('/stripe/create-checkout-session', {
            "planType": planType,
            "successUrl": `${import.meta.env.VITE_FRONT_URL}/subscription/success`,
            "cancelUrl": `${import.meta.env.VITE_FRONT_URL}/plans`
        })
        console.log(res,'tr')
        return res.data;
    } catch (err) {
        return err as ApiError;
    }
}

