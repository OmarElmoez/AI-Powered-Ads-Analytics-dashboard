import { useAuthStore } from "@/features/auth/store";
import { collaborationKeys } from "@/lib/query-keys";
import { authKeys, billingKeys } from "@/lib/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addSeatApi,
  cancelSubscriptionApi,
  getBillingPlanPricing,
  getInformationBilling,
  getShopifyConnection,
  getSubscriptionUser,
  removeSeatApi,
  resyncShopify,
  upgradeSubscriptionApi,
} from "../services";
import type {
  TBillingPlansPricingResponse,
  TCancelSubscriptionResponse,
  TCheckoutResponse,
  TResponseBilling,
  TSeatActionResponse,
  TShopifyConnection,
  TShopifyResyncResponse,
  TShopifySyncStatusResponse,
  TSubscriptionUser,
} from "../types";

// Re-export the standalone Phase-0 hook so callers can import it from the
// barrel alongside the other billing hooks (cleaner import lines).
export { useShopifyBackfillStatus } from "./useShopifyBackfillStatus";

export const useSubscription = () => {
  const { isLoggin, user } = useAuthStore();
  const {
    data: subscriptionUser,
    isError: isErrorSubscription,
    isLoading: isLoadingSubscription,
    isFetched: isFetchedSubscription,
  } = useQuery<TSubscriptionUser>({
    queryKey: authKeys.currentSubscription(),
    queryFn: () => getSubscriptionUser(),
    meta: {
      errorMessage: false,
    },
    enabled: !!isLoggin && user?.organization_type === "Brand",
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retryOnMount: false,
    retry: false,
  });

  return {
    subscriptionUser,
    isErrorSubscription,
    isLoadingSubscription,
    isFetchedSubscription,
  };
};

export const useGetInformationBilling = () => {
  const {
    data: dataInformationBilling,
    isLoading: isLoadingInformationBilling,
  } = useQuery<TResponseBilling>({
    queryKey: billingKeys.informationBilling(),
    queryFn: () => getInformationBilling(),
  });

  return { dataInformationBilling, isLoadingInformationBilling };
};

export const useBillingPlansPricing = (enabled = true) => {
  const {
    data: dataBillingPlanPricing,
    isLoading: isLoadingBillingPlanPricing,
    isError: isErrorBillingPlanPricing,
    refetch: refetchBillingPlanPricing,
  } = useQuery<TBillingPlansPricingResponse>({
    queryKey: billingKeys.pricing(),
    queryFn: () => getBillingPlanPricing(),
    enabled,
    meta: {
      errorMessage: false,
    },
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retryOnMount: false,
    retry: false,
  });

  return {
    billingPlanPricing: dataBillingPlanPricing?.plans ?? [],
    isLoadingBillingPlanPricing,
    isErrorBillingPlanPricing,
    refetchBillingPlanPricing,
  };
};

export const useManageSubscription = () => {
  return useMutation<TCheckoutResponse, Error, { interval?: "Monthly" | "Yearly" } | undefined>({
    mutationFn: (variables) => upgradeSubscriptionApi(variables?.interval),
    meta: {
      disableSuccessToast: true,
    },
    onSuccess: (data) => {
      if (data?.url) {
        window.location.href = data.url;
      }
    },
  });
};

export const useShopifyConnection = (enabled = true) => {
  const { isLoggin, user } = useAuthStore();
  const {
    data: shopifyConnection,
    isLoading: isLoadingShopifyConnection,
    isError: isErrorShopifyConnection,
    refetch: refetchShopifyConnection,
  } = useQuery<TShopifyConnection>({
    queryKey: billingKeys.shopifyConnection(user?.brandId),
    queryFn: () => getShopifyConnection(),
    meta: {
      errorMessage: false,
    },
    enabled:
      enabled &&
      !!isLoggin &&
      user?.organization_type === "Brand" &&
      !!user?.brandId,
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retryOnMount: false,
    retry: false,
  });

  return {
    shopifyConnection,
    isLoadingShopifyConnection,
    isErrorShopifyConnection,
    refetchShopifyConnection,
  };
};

export const useAddSeat = () => {
  const queryClient = useQueryClient();

  return useMutation<TSeatActionResponse, Error, number>({
    mutationFn: (quantity = 1) => addSeatApi(quantity),
    onSuccess: async (data) => {
      if (data.billingUrl) {
        return;
      }

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: billingKeys.informationBilling(),
        }),
        queryClient.invalidateQueries({
          queryKey: authKeys.currentSubscription(),
        }),
        queryClient.invalidateQueries({
          queryKey: collaborationKeys.allCollaborations(),
        }),
      ]);
    },
    meta: {
      disableSuccessToast: true,
      errorMessage: false,
    },
  });
};

export const useRemoveSeat = () => {
  const queryClient = useQueryClient();

  return useMutation<TSeatActionResponse, Error, number>({
    mutationFn: (quantity = 1) => removeSeatApi(quantity),
    onSuccess: async (data) => {
      if (data.billingUrl) {
        return;
      }

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: billingKeys.informationBilling(),
        }),
        queryClient.invalidateQueries({
          queryKey: authKeys.currentSubscription(),
        }),
        queryClient.invalidateQueries({
          queryKey: collaborationKeys.allCollaborations(),
        }),
      ]);
    },
    meta: {
      disableSuccessToast: true,
      errorMessage: false,
    },
  });
};

export const useCancelSubscription = () => {
  const queryClient = useQueryClient();

  return useMutation<TCancelSubscriptionResponse, Error>({
    mutationFn: () => cancelSubscriptionApi(),
    onSuccess: async (data) => {
      queryClient.setQueryData<TSubscriptionUser | undefined>(
        authKeys.currentSubscription(),
        (currentSubscription) =>
          currentSubscription
            ? {
                ...currentSubscription,
                status: data.status,
                cancelAtPeriodEnd: data.cancelAtPeriodEnd,
                currentPeriodEnd:
                  data.currentPeriodEnd ?? currentSubscription.currentPeriodEnd,
              }
            : currentSubscription,
      );

      queryClient.setQueryData<TResponseBilling | undefined>(
        billingKeys.informationBilling(),
        (currentBilling) =>
          currentBilling
            ? {
                ...currentBilling,
                subscription: {
                  ...currentBilling.subscription,
                  status: data.status,
                  cancelAtPeriodEnd: data.cancelAtPeriodEnd,
                  currentPeriodEnd:
                    data.currentPeriodEnd ??
                    currentBilling.subscription.currentPeriodEnd,
                },
              }
            : currentBilling,
      );

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: billingKeys.informationBilling(),
        }),
        queryClient.invalidateQueries({
          queryKey: authKeys.currentSubscription(),
        }),
      ]);
    },
    meta: {
      errorMessage: false,
    },
  });
};

/**
 * Trigger a Shopify resync for the current brand. Optimistically flips the
 * sync-status cache to `resyncing` so the banner + Settings card switch
 * instantly without waiting for the next 5s poll. On error: rolls back to
 * the previous status. Always invalidates on settle so the next poll cycle
 * picks up the canonical server state.
 *
 * Available to any user with brand access (plan decision §16) — no role
 * gate here; the BE controller does authentication.
 */
export const useResyncShopify = () => {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();

  return useMutation<
    TShopifyResyncResponse,
    Error,
    void,
    { previous: TShopifySyncStatusResponse | undefined }
  >({
    mutationFn: () => resyncShopify(),
    onMutate: async () => {
      const queryKey = billingKeys.shopifySyncStatus(user?.brandId);
      await queryClient.cancelQueries({ queryKey });
      const previous =
        queryClient.getQueryData<TShopifySyncStatusResponse>(queryKey);
      if (previous) {
        queryClient.setQueryData<TShopifySyncStatusResponse>(queryKey, {
          ...previous,
          status: "resyncing",
        });
      }
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(
          billingKeys.shopifySyncStatus(user?.brandId),
          ctx.previous,
        );
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: billingKeys.shopifySyncStatus(user?.brandId),
      });
    },
    meta: {
      disableSuccessToast: true,
      errorMessage: false,
    },
  });
};
