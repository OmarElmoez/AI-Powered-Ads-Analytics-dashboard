import { apiClient } from "@/lib/axios";
import type {
  TBillingPlansPricingResponse,
  TCancelSubscriptionResponse,
  TPromoPreviewResponse,
  TResponseBilling,
  TSeatActionResponse,
  TShopifyConnection,
  TShopifyResyncResponse,
  TShopifySyncStatusResponse,
  TSubscriptionUser,
} from "../types";

export const createCheckoutApi = async (
  interval: "Monthly" | "Yearly",
  promoCode?: string,
) => {
  const trimmedPromoCode = promoCode?.trim();
  const res = await apiClient.post("/shopify/create-checkout-session", {
    interval: interval,
    successUrl: `${import.meta.env.VITE_FRONT_URL}/success-payment`,
    cancelUrl: `${import.meta.env.VITE_FRONT_URL}/plans`,
    ...(trimmedPromoCode ? { promoCode: trimmedPromoCode } : {}),
  });
  return res.data;
};

/**
 * READ-ONLY promo preview. Does NOT consume/claim the code. Used to compute
 * the live, ephemeral discount shown on the plans page before checkout.
 */
export const previewPromoApi = async (
  code: string,
): Promise<TPromoPreviewResponse> => {
  const res = await apiClient.post("/shopify/promo/preview", {
    code: code.trim(),
  });
  return res.data;
};

export const upgradeSubscriptionApi = async (
  interval?: "Monthly" | "Yearly",
) => {
  const data = {
    returnUrl: `${import.meta.env.VITE_FRONT_URL}/settings/billing`,
    interval,
  };
  const res = await apiClient.post("/shopify/portal", data);
  return res.data;
};

export const cancelSubscriptionApi =
  async (): Promise<TCancelSubscriptionResponse> => {
    const res = await apiClient.post("/shopify/cancel");
    return res.data;
  };

export const getSubscriptionUser = async (): Promise<TSubscriptionUser> => {
  const res = await apiClient.get("/shopify/subscription");
  return res.data;
};

export const getInformationBilling = async (): Promise<TResponseBilling> => {
  const res = await apiClient.get("/shopify/billing");
  return res.data;
};

export const getBillingPlanPricing =
  async (): Promise<TBillingPlansPricingResponse> => {
    const res = await apiClient.get("/shopify/pricing");
    return res.data;
  };

export const getShopifyConnection = async (): Promise<TShopifyConnection> => {
  const res = await apiClient.get("/shopify/connection");
  return res.data;
};

export const getShopifySyncStatus =
  async (): Promise<TShopifySyncStatusResponse> => {
    const res = await apiClient.get("/shopify-connection/sync-status");
    return res.data;
  };

/**
 * Trigger a full Shopify resync for the caller's brand.
 * Backed by the Phase 1 admin endpoint exposed to any user with brand
 * access (decision §16). x-brand-id header is auto-injected by apiClient.
 */
export const resyncShopify = async (): Promise<TShopifyResyncResponse> => {
  const res = await apiClient.post("/shopify-connection/resync");
  return res.data;
};

export const addSeatApi = async (
  quantity = 1,
): Promise<TSeatActionResponse> => {
  const res = await apiClient.post("/shopify/seats/add", {
    quantity,
    returnUrl: `${import.meta.env.VITE_FRONT_URL}/settings/billing`,
  });
  return res.data;
};

export const removeSeatApi = async (
  quantity = 1,
): Promise<TSeatActionResponse> => {
  const res = await apiClient.post("/shopify/seats/remove", {
    quantity,
  });
  return res.data;
};
