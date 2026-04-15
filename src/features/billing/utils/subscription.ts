import type { TSubscriptionUser } from "../types";

const ACTIVE_SUBSCRIPTION_STATUSES = ["Active", "Trialing"] as const;

export const isActiveSubscriptionStatus = (
  status: TSubscriptionUser["status"] | null | undefined,
) => ACTIVE_SUBSCRIPTION_STATUSES.includes(status as (typeof ACTIVE_SUBSCRIPTION_STATUSES)[number]);

export const hasActiveSubscription = (
  subscription: TSubscriptionUser | undefined,
  isError = false,
) =>
  !!subscription &&
  !isError &&
  !subscription.cancelAtPeriodEnd &&
  isActiveSubscriptionStatus(subscription.status);
