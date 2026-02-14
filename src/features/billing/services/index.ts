import { apiClient } from "@/lib/axios";
import type { TResponseBilling, TSubscriptionUser } from "../types";

export const createCheckoutApi = async (interval: "Monthly" | "Yearly") => {
    const res = await apiClient.post('/stripe/create-checkout-session', {
        "interval": interval,
        "successUrl": `${import.meta.env.VITE_FRONT_URL}/success-payment`,
        "cancelUrl": `${import.meta.env.VITE_FRONT_URL}/plans`,
    })
    return res.data;
}

export const upgradeSubscriptionApi = async () => {
    const data = {
        "returnUrl": `${import.meta.env.VITE_FRONT_URL}/settings/billing`
    }
    const res = await apiClient.post('/stripe/portal', data)
    return res.data;
}

export const getSubscriptionUser = async (): Promise<TSubscriptionUser> => {
    const res = await apiClient.get('/stripe/subscription');
    return res.data
}

export const getInformationBilling = async (): Promise<TResponseBilling> => {
    const res = await apiClient.get('/stripe/billing');
    return res.data
}
