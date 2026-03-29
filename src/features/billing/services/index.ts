import { apiClient } from "@/lib/axios";
import type {
  TCancelSubscriptionResponse,
  TResponseBilling,
  TSeatActionResponse,
  TShopifyConnection,
  TSubscriptionUser,
} from "../types";

export const createCheckoutApi = async (interval: "Monthly" | "Yearly") => {
  const res = await apiClient.post("/stripe/create-checkout-session", {
    interval: interval,
    successUrl: `${import.meta.env.VITE_FRONT_URL}/success-payment`,
    cancelUrl: `${import.meta.env.VITE_FRONT_URL}/plans`,
  });
  return res.data;
};

export const upgradeSubscriptionApi = async () => {
  const data = {
    returnUrl: `${import.meta.env.VITE_FRONT_URL}/settings/billing`,
  };
  const res = await apiClient.post("/stripe/portal", data);
  return res.data;
};

export const cancelSubscriptionApi =
  async (): Promise<TCancelSubscriptionResponse> => {
    const res = await apiClient.post("/stripe/cancel");
    return res.data;
  };

export const getSubscriptionUser = async (): Promise<TSubscriptionUser> => {
  const res = await apiClient.get("/stripe/subscription");
  return res.data;
};

export const getInformationBilling = async (): Promise<TResponseBilling> => {
  const res = await apiClient.get("/stripe/billing");
  return res.data;
};

export const getShopifyConnection = async (): Promise<TShopifyConnection> => {
  const res = await apiClient.get("/stripe/shopify-connection");
  return res.data;
};

export const addSeatApi = async (
  quantity = 1,
): Promise<TSeatActionResponse> => {
  const res = await apiClient.post("/stripe/seats/add", {
    quantity,
    returnUrl: `${import.meta.env.VITE_FRONT_URL}/settings/billing`,
  });
  return res.data;
};

export const removeSeatApi = async (
  quantity = 1,
): Promise<TSeatActionResponse> => {
  const res = await apiClient.post("/stripe/seats/remove", {
    quantity,
  });
  return res.data;
};
