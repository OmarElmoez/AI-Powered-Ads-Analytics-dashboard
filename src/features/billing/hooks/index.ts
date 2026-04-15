import { useAuthStore } from "@/features/auth/store";
import { collaborationKeys } from "@/lib/query-keys";
import { authKeys, billingKeys } from "@/lib/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addSeatApi,
  cancelSubscriptionApi,
  getInformationBilling,
  getShopifyConnection,
  getSubscriptionUser,
  removeSeatApi,
  upgradeSubscriptionApi,
} from "../services";
import type {
  TCancelSubscriptionResponse,
  TCheckoutResponse,
  TResponseBilling,
  TSeatActionResponse,
  TShopifyConnection,
  TSubscriptionUser,
} from "../types";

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
