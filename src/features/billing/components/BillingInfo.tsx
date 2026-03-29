import { Button } from "@/components/ui/button";
import { isApiError } from "@/lib/api-helper";
import { toast } from "sonner";
import { useCancelSubscription, useManageSubscription } from "../hooks";
import SeatManagement from "./SeatManagement";
import type { TResponseBilling } from "../types";

const BillingInfo = ({ billing }: { billing: TResponseBilling }) => {
  const { subscription, paymentMethod, shopify } = billing;
  const manageSubscriptionMutation = useManageSubscription();
  const cancelSubscriptionMutation = useCancelSubscription();
  const total = shopify.recurringPrice
    ? `$${shopify.recurringPrice}`
    : "Managed in Shopify";
  const isCancellationScheduled =
    subscription.cancelAtPeriodEnd || subscription.status === "Canceled";

  const handleCancelSubscription = () => {
    if (isCancellationScheduled || cancelSubscriptionMutation.isPending) {
      return;
    }

    const confirmed = window.confirm(
      "Cancel this Shopify subscription at the end of the current billing period?",
    );
    if (!confirmed) {
      return;
    }

    cancelSubscriptionMutation.mutate(undefined, {
      onSuccess: (data) => {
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
          onClick={() => manageSubscriptionMutation.mutate()}
          disabled={manageSubscriptionMutation.isPending}
        >
          {manageSubscriptionMutation.isPending
            ? "Opening..."
            : "Manage Subscription"}
        </Button>
        <Button
          type="button"
          variant="destructive"
          onClick={handleCancelSubscription}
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
          <h4 className="font-medium text-lg md:text-xl">{total}</h4>
        </div>
      </article>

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
    </section>
  );
};

export default BillingInfo;
