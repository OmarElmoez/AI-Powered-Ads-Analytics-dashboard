import { useState } from "react";
import { Button } from "@/components/ui/button";
import { isApiError } from "@/lib/api-helper";
import { toast } from "sonner";
import { useAddSeat, useRemoveSeat } from "../hooks";
import type { TResponseBilling } from "../types";
import { getDiscountedPrice } from "../constants";

const SeatManagement = ({ billing }: { billing: TResponseBilling }) => {
  const addSeatMutation = useAddSeat();
  const removeSeatMutation = useRemoveSeat();
  const { seatManagement, shopify, subscription } = billing;
  const currency = shopify.recurringCurrency || "USD";
  const discountPercent = subscription.discountPercent ?? undefined;
  const hasDiscount =
    !!discountPercent && discountPercent > 0 && !!shopify.recurringPrice;
  const billedAmount = hasDiscount
    ? getDiscountedPrice(Number(shopify.recurringPrice), discountPercent)
    : shopify.recurringPrice || "0";
  // Remaining billing cycles on a time-limited discount (null = forever).
  const discountRemainingCycles = subscription.discountRemainingIntervals ?? null;
  const discountCyclesLabel =
    hasDiscount &&
    typeof discountRemainingCycles === "number" &&
    discountRemainingCycles > 0
      ? ` · ${discountRemainingCycles} ${
          subscription.billingInterval === "Yearly" ? "year" : "month"
        }${discountRemainingCycles === 1 ? "" : "s"} of discount left`
      : "";
  const canRemoveSeat =
    seatManagement.totalSeats > seatManagement.includedSeats;
  const intervalLabel =
    subscription.billingInterval === "Yearly" ? "annual" : "monthly";
  const pendingPlanChange = shopify.pendingChange;
  const isPendingPlanApproval = shopify.pendingChange?.status === "PENDING";
  const isUsageModel = shopify.usageModel === true;
  // One-time seat model (monthly + yearly): pure recurring base subscription;
  // extra seats are billed via Shopify ONE-TIME purchases (no usage line, no
  // spending cap, the renewal anchor never moves). A purchase awaiting
  // merchant approval is surfaced as a banner.
  const isOneTimeSeatModel = shopify.oneTimeSeatModel === true;
  const pendingSeatApproval = shopify.pendingSeatApproval ?? null;

  // Once we hand off to Shopify (full-page redirect) keep the action buttons
  // locked so a second click can't fire another seat request / charge during
  // the async navigation window.
  const [isRedirecting, setIsRedirecting] = useState(false);

  const beginShopifyRedirect = (url: string) => {
    // Flag so the app forwards the merchant back to billing after approval:
    // appSubscriptionLineItemUpdate (the cap raise) has no returnUrl, so Shopify
    // otherwise returns them to the app's default URL (home).
    try {
      sessionStorage.setItem("atmk_return_to_billing", "1");
    } catch {
      /* sessionStorage unavailable — non-fatal */
    }
    setIsRedirecting(true);
    window.location.href = url;
  };

  const handleSeatActionSuccess = (
    data: { billingUrl?: string; message?: string },
    fallbackMessage: string,
  ) => {
    toast.success(
      data.message ??
        (data.billingUrl
          ? "Redirecting to Shopify to confirm the seat change."
          : fallbackMessage),
    );

    if (data.billingUrl) {
      beginShopifyRedirect(data.billingUrl);
    }
  };

  const handleAddSeat = () => {
    addSeatMutation.mutate(1, {
      onSuccess: (data) => {
        handleSeatActionSuccess(
          data,
          "Seat added — you'll be charged a prorated amount for the rest of this billing cycle.",
        );
      },
      onError: (error) => {
        if (isApiError(error) && typeof error.billingUrl === "string") {
          toast.success(
            error.message ||
              "Redirecting to Shopify to confirm the seat change.",
          );
          beginShopifyRedirect(error.billingUrl);
          return;
        }

        if (isApiError(error)) {
          toast.error(`Error: ${error.message}`);
          return;
        }

        toast.error("Something went wrong");
      },
    });
  };

  const handleRemoveSeat = () => {
    removeSeatMutation.mutate(1, {
      onSuccess: (data) => {
        handleSeatActionSuccess(data, "Seat removed successfully.");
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
    <section className="mt-8 space-y-4">
      <div>
        <h6 className="text-lg font-medium">Seats</h6>
        <p className="text-sm text-muted-foreground">
          Add or remove paid seats for your workspace. Shopify plan changes
          require approval and replace the current plan immediately once
          approved.
        </p>
      </div>

      <article className="grid grid-cols-2 lg:grid-cols-5 gap-4 border rounded-md px-6 py-6">
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Included</p>
          <h4 className="text-lg font-medium">
            {seatManagement.includedSeats}
          </h4>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Extra seats</p>
          <h4 className="text-lg font-medium">{seatManagement.extraSeats}</h4>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Used / Total</p>
          <h4 className="text-lg font-medium">
            {seatManagement.usedSeats} / {seatManagement.totalSeats}
          </h4>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Available</p>
          <h4 className="text-lg font-medium">
            {seatManagement.availableSeats}
          </h4>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Restricted</p>
          <h4 className="text-lg font-medium">
            {seatManagement.restrictedSeats}
          </h4>
        </div>
      </article>

      {isOneTimeSeatModel && pendingSeatApproval && (
        <article className="flex flex-col gap-2 border border-blue-200 bg-blue-50 dark:bg-blue-950/30 dark:border-blue-900 rounded-md px-6 py-5">
          <p className="text-sm font-medium">
            A seat charge is awaiting your approval in Shopify
            {typeof pendingSeatApproval.seats === "number"
              ? ` (to reach ${pendingSeatApproval.seats} seats)`
              : ""}
            .
          </p>
          <p className="text-sm text-muted-foreground">
            Your plan price and renewal date stay the same. The seats activate
            once you approve the charge.
            {seatManagement.restrictedSeats > 0
              ? ` ${seatManagement.restrictedSeats} team member${
                  seatManagement.restrictedSeats === 1 ? " is" : "s are"
                } restricted until then.`
              : ""}
          </p>
          {pendingSeatApproval.url && (
            <Button
              type="button"
              variant="outline"
              className="w-fit"
              onClick={() => beginShopifyRedirect(pendingSeatApproval.url!)}
              disabled={isRedirecting}
            >
              {isRedirecting ? "Redirecting..." : "Complete approval in Shopify"}
            </Button>
          )}
        </article>
      )}

      {isOneTimeSeatModel && (
        <article className="flex flex-col gap-2 border rounded-md px-6 py-5">
          <p className="text-sm text-muted-foreground">Extra seats</p>
          {typeof shopify.seatUnitPrice === "number" && (
            <h4 className="text-lg font-medium">
              {!!shopify.seatDiscountPercent &&
                shopify.seatDiscountPercent > 0 &&
                typeof shopify.seatUnitPriceOriginal === "number" && (
                  <span className="line-through mr-2 text-muted-foreground">
                    {currency} {shopify.seatUnitPriceOriginal}
                  </span>
                )}
              {currency} {shopify.seatUnitPrice} per seat /{" "}
              {intervalLabel === "annual" ? "year" : "30 days"}
              {!!shopify.seatDiscountPercent && shopify.seatDiscountPercent > 0
                ? ` (${shopify.seatDiscountPercent}% off)`
                : ""}
            </h4>
          )}
          <p className="text-sm text-muted-foreground">
            Adding a seat charges a prorated one-time amount you approve in
            Shopify. Your plan price and renewal date never change. Removing a
            seat takes effect at your next renewal.
          </p>
        </article>
      )}

      {isUsageModel && (
        <article className="grid grid-cols-1 md:grid-cols-2 gap-4 border rounded-md px-6 py-6">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">
              Seats billed this cycle
            </p>
            <h4 className="text-lg font-medium">
              {currency} {shopify.currentCycleSeatCharge ?? 0}
            </h4>
            {typeof shopify.seatUnitPrice === "number" && (
              <p className="text-sm text-muted-foreground">
                {!!shopify.seatDiscountPercent &&
                  shopify.seatDiscountPercent > 0 &&
                  typeof shopify.seatUnitPriceOriginal === "number" && (
                    <span className="line-through mr-1">
                      {currency} {shopify.seatUnitPriceOriginal}
                    </span>
                  )}
                {currency} {shopify.seatUnitPrice} per extra seat, charged as
                usage
                {!!shopify.seatDiscountPercent && shopify.seatDiscountPercent > 0
                  ? ` (${shopify.seatDiscountPercent}% off)`
                  : ""}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">Seat cap</p>
            <h4 className="text-lg font-medium">
              {shopify.seatCapRemainingSeats ?? 0} of {shopify.seatCapSeats ?? 0}{" "}
              remaining
            </h4>
            <p className="text-sm text-muted-foreground">
              Adding a seat charges a prorated amount immediately. Reaching the
              cap requires a Shopify re-approval.
            </p>
          </div>
        </article>
      )}

      <article
        className={`grid gap-4 border rounded-md px-6 py-6 ${
          pendingPlanChange ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
        }`}
      >
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">
            Current {intervalLabel} plan seats
          </p>
          <h4 className="text-lg font-medium">
            {seatManagement.currentApprovedSeats}
          </h4>
          <p className="text-sm text-muted-foreground">
            {hasDiscount && (
              <span className="line-through mr-1">
                {currency} {shopify.recurringPrice}
              </span>
            )}
            {currency} {billedAmount} billed for the current cycle
            {hasDiscount ? ` (${discountPercent}% off${discountCyclesLabel})` : ""}
          </p>
        </div>
        {pendingPlanChange && (
          <div className="flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">
              {isPendingPlanApproval
                ? `Requested ${intervalLabel} plan seats`
                : `Replacement ${intervalLabel} plan seats`}
            </p>
            <h4 className="text-lg font-medium">
              {pendingPlanChange.seatsNumber ??
                seatManagement.nextCycleApprovedSeats}
            </h4>
            <p className="text-sm text-muted-foreground">
              {(pendingPlanChange.recurringCurrency ||
                shopify.recurringCurrency ||
                "USD") + " "}
              {pendingPlanChange.recurringPrice ||
                shopify.recurringPrice ||
                "0"}{" "}
              {isPendingPlanApproval
                ? `awaiting Shopify approval to replace the current ${intervalLabel} plan immediately`
                : `approved in Shopify and replacing the current ${intervalLabel} plan now`}
            </p>
          </div>
        )}
      </article>

      <div className="flex flex-wrap gap-3">
        <Button
          type="button"
          onClick={handleAddSeat}
          disabled={addSeatMutation.isPending || isRedirecting}
        >
          {isRedirecting
            ? "Redirecting…"
            : addSeatMutation.isPending
              ? "Adding..."
              : "Add seat"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleRemoveSeat}
          disabled={
            removeSeatMutation.isPending || !canRemoveSeat || isRedirecting
          }
        >
          {removeSeatMutation.isPending ? "Removing..." : "Remove seat"}
        </Button>
      </div>
    </section>
  );
};

export default SeatManagement;
