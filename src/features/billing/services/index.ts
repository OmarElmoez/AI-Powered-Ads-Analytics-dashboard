import { apiClient } from "@/lib/axios";
import type { TResponseBilling, TSubscriptionUser } from "../types";


export const createCheckoutApi = async (planType: string, interval: "Monthly" | "Yearly") => {
    const res = await apiClient.post('/stripe/create-checkout-session', {
        "planType": planType,
        "interval": interval,
        "successUrl": `${import.meta.env.VITE_FRONT_URL}/success-payment`,
        "cancelUrl": `${import.meta.env.VITE_FRONT_URL}/plans`,
    })
    return res.data;
}


export const upgradeSubscriptionApi = async (planType: string | undefined, interval: "Monthly" | "Yearly" | undefined) => {
    const data = planType && interval ? {
        "returnUrl": `${import.meta.env.VITE_FRONT_URL}/settings/billing`,
        "planType": planType,
        "interval": interval
    } : {
        "returnUrl": `${import.meta.env.VITE_FRONT_URL}/settings/billing`,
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
