import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { isApiError } from "@/lib/api-helper";
import { toast } from "sonner";
import { useState } from "react";
import { useCancelSubscription, useManageSubscription } from "../hooks";
import SeatManagement from "./SeatManagement";
import type { TResponseBilling } from "../types";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { getDiscountedPrice } from "../constants";

const BillingInfo = ({ billing }: { billing: TResponseBilling }) => {
  const { subscription, paymentMethod, shopify } = billing;
  const manageSubscriptionMutation = useManageSubscription();
  const cancelSubscriptionMutation = useCancelSubscription();
  const [openCancelDialog, setOpenCancelDialog] = useState(false);
  const currency = shopify.recurringCurrency || "USD";
  const discountPercent = subscription.discountPercent ?? undefined;
  const hasDiscount =
    !!discountPercent && discountPercent > 0 && !!shopify.recurringPrice;
  const discountedTotal = hasDiscount
    ? getDiscountedPrice(Number(shopify.recurringPrice), discountPercent)
    : null;
  const total = shopify.recurringPrice
    ? `${currency} ${shopify.recurringPrice}`
    : "Managed in Shopify";
  const isCancellationScheduled =
    subscription.cancelAtPeriodEnd || subscription.status === "Canceled";
  const intervalLabel =
    subscription.billingInterval === "Yearly" ? "annual" : "monthly";
  const showPendingPlanChange = !!shopify.pendingChange;
  const isPendingPlanApproval =
    shopify.pendingChange?.status === "PENDING";
  const isUsageModel = shopify.usageModel === true;

  const handleCancelSubscription = () => {
    if (isCancellationScheduled || cancelSubscriptionMutation.isPending) {
      return;
    }

    cancelSubscriptionMutation.mutate(undefined, {
      onSuccess: (data) => {
        setOpenCancelDialog(false);
        toast.success(data.message);
      },
      onError: (error) => {
        if (isApiError(error)) {
          toast.error(`Error: ${error.message}`);
          return;
        }

        toast.error("Something went wrong");
      },
    });
  };

  return (
    <section>
      <article className="flex flex-col gap-2 mt-8">
        <h4 className="text-xl font-medium">Billing Info</h4>
        <p className="text-muted-foreground">Renewal information</p>
      </article>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => manageSubscriptionMutation.mutate(undefined)}
          disabled={manageSubscriptionMutation.isPending}
        >
          {manageSubscriptionMutation.isPending
            ? "Opening..."
            : "Manage Subscription"}
        </Button>
        <Button
          type="button"
          variant="destructive"
          onClick={() => setOpenCancelDialog(true)}
          disabled={isCancellationScheduled || cancelSubscriptionMutation.isPending}
        >
          {cancelSubscriptionMutation.isPending
            ? "Cancelling..."
            : isCancellationScheduled
              ? "Cancellation scheduled"
              : "Cancel Subscription"}
        </Button>
      </div>

      <article className="grid grid-cols-2 lg:grid-cols-4 mt-8 border px-6 py-10 gap-6 rounded-md">
        <div className="flex flex-col gap-3 items-center">
          <p className="text-muted-foreground">your plan</p>
          <h4 className="font-medium text-lg md:text-xl">
            {subscription.planType}
          </h4>
        </div>

        <div className="flex flex-col gap-3 items-center">
          <p className="text-muted-foreground">Billing cycle</p>
          <h4 className="font-medium text-lg md:text-xl">
            {subscription.billingInterval}
          </h4>
        </div>

        <div className="flex flex-col gap-3 items-center">
          <p className="text-muted-foreground">End Date</p>
          <h4 className="font-medium text-lg md:text-xl">
            {subscription.currentPeriodEnd?.slice(0, 10)}
          </h4>
        </div>

        <div className="flex flex-col gap-3 items-center">
          <p className="text-muted-foreground">Total</p>
          {hasDiscount ? (
            <h4 className="font-medium text-lg md:text-xl flex items-baseline gap-2">
              <span className="line-through text-muted-foreground text-base">
                {currency} {shopify.recurringPrice}
              </span>
              <span>
                {currency} {discountedTotal}
              </span>
            </h4>
          ) : (
            <h4 className="font-medium text-lg md:text-xl">{total}</h4>
          )}
          {isUsageModel && (
            <p className="text-muted-foreground text-xs text-center">
              Base plan only. Extra seats are billed separately via usage as
              you add them.
            </p>
          )}
        </div>
      </article>

      {showPendingPlanChange && (
        <div className="mt-6 rounded-md border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900 dark:border-sky-800 dark:bg-sky-950/30 dark:text-sky-200">
          {isPendingPlanApproval
            ? `A Shopify ${intervalLabel} change is awaiting approval:`
            : `Shopify approved a ${intervalLabel} change:`}
          <span className="font-medium">
            {" "}
            {shopify.pendingChange?.seatsNumber ??
              shopify.nextCycleApprovedSeats}{" "}
            seats
          </span>{" "}
          at{" "}
          <span className="font-medium">
            {shopify.pendingChange?.recurringCurrency ||
              shopify.recurringCurrency ||
              "USD"}{" "}
            {shopify.pendingChange?.recurringPrice ||
              shopify.recurringPrice ||
              "0"}
          </span>
          .{" "}
          {isPendingPlanApproval
            ? `Once you approve it in Shopify, Shopify replaces your current ${intervalLabel} plan immediately.`
            : `Shopify is replacing the current ${intervalLabel} plan now. Refresh if the billed amount has not updated yet.`}
        </div>
      )}

      <SeatManagement billing={billing} />

      <h6 className="text-lg mt-8">Payment Method</h6>

      <article className="px-6 py-8 border rounded-md mt-6">
          {paymentMethod ? (
          <div className="flex items-center gap-5">
            <h4 className="font-bold font-mono text-2xl">
              <span className="text-3xl">
                {paymentMethod.brand?.charAt(0)?.toLocaleUpperCase()}
              </span>
              {paymentMethod.brand?.slice(1)}
            </h4>
            <h6 className="font-medium text-xl text-muted-foreground">
              {paymentMethod.brand} ...{paymentMethod.last4}
            </h6>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <h4 className="font-medium text-lg">Managed in Shopify</h4>
            <p className="text-muted-foreground text-sm">
              Payment methods and billing approvals for this subscription are
              managed from Shopify admin.
            </p>
          </div>
        )}
      </article>

      <Dialog open={openCancelDialog} onOpenChange={setOpenCancelDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel subscription?</DialogTitle>
            <DialogDescription>
              This will schedule your Shopify subscription to end at the end of
              the current billing period. Your workspace will keep access until{" "}
              <span className="font-bold text-black dark:text-white">
                {subscription.currentPeriodEnd?.slice(0, 10) || "the current billing period ends"}
              </span>
              .
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenCancelDialog(false)}
            >
              Keep subscription
            </Button>
            <Button
              variant="destructive"
              className="min-w-[84px]"
              onClick={handleCancelSubscription}
              disabled={cancelSubscriptionMutation.isPending}
            >
              {cancelSubscriptionMutation.isPending ? (
                <LoadingSpinner size={10} />
              ) : (
                "Confirm"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default BillingInfo;
