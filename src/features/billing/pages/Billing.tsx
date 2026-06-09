import { useEffect, useRef } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import BillingInfo from "../components/BillingInfo";
import Invoices from "../components/Invoices";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import PlansList from "../components/PlansList";
import {
  useAddSeat,
  useBillingPlansPricing,
  useGetInformationBilling,
} from "../hooks";
import { useSearchParams } from "react-router-dom";
import { isApiError } from "@/lib/api-helper";
import { toast } from "sonner";
import FaildLoadData from "@/components/shared/FaildLoadData";
import { mergeBillingPlans } from "../constants";

const Billing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const autoSeatActivationAttempted = useRef(false);
  const { isLoadingInformationBilling, dataInformationBilling } =
    useGetInformationBilling();
  const {
    billingPlanPricing,
    isLoadingBillingPlanPricing,
    isErrorBillingPlanPricing,
    refetchBillingPlanPricing,
  } = useBillingPlansPricing();
  const billingPlans = mergeBillingPlans(billingPlanPricing);
  const addSeatMutation = useAddSeat();

  const clearAutoSeatActivationParams = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("shopifySeatAction");
    nextParams.delete("shopifySeatTargetSeats");
    setSearchParams(nextParams, { replace: true });
  };

  useEffect(() => {
    const seatAction = searchParams.get("shopifySeatAction");
    const rawTargetSeats = searchParams.get("shopifySeatTargetSeats");

    if (seatAction !== "activate_recurring_trial_seat") {
      return;
    }

    if (!dataInformationBilling?.subscription || !dataInformationBilling?.seatManagement) {
      return;
    }

    if (autoSeatActivationAttempted.current || addSeatMutation.isPending) {
      return;
    }

    const targetSeats = Number(rawTargetSeats);
    if (!Number.isInteger(targetSeats) || targetSeats < 1) {
      clearAutoSeatActivationParams();
      return;
    }

    const { subscription } = dataInformationBilling;
    const isEligibleForAutoActivation =
      subscription.status === "Trialing";

    if (!isEligibleForAutoActivation) {
      clearAutoSeatActivationParams();
      return;
    }

    const quantityToActivate = Math.max(targetSeats - subscription.seatsNumber, 0);
    if (quantityToActivate === 0) {
      clearAutoSeatActivationParams();
      return;
    }

    autoSeatActivationAttempted.current = true;

    addSeatMutation.mutate(quantityToActivate, {
      onSuccess: (data) => {
        toast.success(data.message ?? "Seat activated successfully.");
        clearAutoSeatActivationParams();
      },
      onError: (error) => {
        if (isApiError(error) && typeof error.billingUrl === "string") {
          toast.success(
            error.message ||
              "Redirecting to Shopify to confirm the seat change.",
          );
          window.location.href = error.billingUrl;
          return;
        }

        if (isApiError(error)) {
          toast.error(`Error: ${error.message}`);
        } else {
          toast.error("Something went wrong");
        }

        clearAutoSeatActivationParams();
      },
    });
  }, [
    addSeatMutation,
    addSeatMutation.isPending,
    dataInformationBilling,
    searchParams,
  ]);

  if (isLoadingInformationBilling || isLoadingBillingPlanPricing) {
    return <LoadingSpinner />;
  }

  if (isErrorBillingPlanPricing || billingPlans.length === 0) {
    return (
      <>
        <header>
          <h1 className="text-xl lg:text-2xl font-semibold mb-4">Billing</h1>
        </header>
        <FaildLoadData
          text="Failed to load billing plans."
          refetch={() => {
            void refetchBillingPlanPricing();
          }}
        />
      </>
    );
  }

  return (
    <>
      <header>
        <h1 className="text-xl lg:text-2xl font-semibold mb-4">Billing</h1>
      </header>
      {dataInformationBilling?.subscription?.cancelAtPeriodEnd && (
        <div className="w-full p-4 mb-3 text-sm rounded-md border text-yellow-800 bg-yellow-100 border-yellow-300 dark:text-yellow-300 dark:bg-yellow-900/30 dark:border-yellow-700">
          Your subscription has been cancelled and will end on{" "}
          <span className="font-semibold text-yellow-900 dark:text-yellow-200">
            {dataInformationBilling?.subscription?.currentPeriodEnd?.slice(
              0,
              10,
            )}
          </span>
          .
        </div>
      )}
      <Tabs defaultValue="your plan" className="pb-12">
        <TabsList className="flex gap-1 md:gap-5">
          <TabsTrigger
            value="your plan"
            className="text-md md:text-lg lg:text-xl px-4 cursor-pointer"
          >
            Your plan
          </TabsTrigger>
          <TabsTrigger
            value="Billing Info"
            className="text-md md:text-lg lg:text-xl px-4 cursor-pointer"
          >
            Billing Info
          </TabsTrigger>
          <TabsTrigger
            value="Invoices"
            className="text-md md:text-lg lg:text-xl px-4 cursor-pointer"
          >
            Invoices
          </TabsTrigger>
        </TabsList>
        <TabsContent value="your plan">
          <div className="flex flex-col gap-2 mt-8 -mb-2">
            <h4 className="text-xl font-medium">Your plan</h4>
            <p className="text-muted-foreground">
              Your workspace is currently subscribed to the{" "}
              {dataInformationBilling?.subscription?.planType} plan
            </p>
          </div>

          <Tabs
            defaultValue={
              dataInformationBilling?.subscription?.billingInterval === "Yearly"
                ? "Yearly"
                : "Monthly"
            }
            className="mt-10 items-center"
          >
            <TabsList>
              <TabsTrigger value="Monthly">Monthly</TabsTrigger>
              <TabsTrigger value="Yearly">Annually</TabsTrigger>
            </TabsList>
            <TabsContent value="Yearly">
              <PlansList
                plans={billingPlans}
                mode="Yearly"
                currentSubscription={dataInformationBilling?.subscription}
                discountPercent={
                  // The active subscription's discount applies only to its own
                  // billing interval, so only show it on the matching card.
                  dataInformationBilling?.subscription?.billingInterval ===
                  "Yearly"
                    ? dataInformationBilling?.subscription?.discountPercent ??
                      undefined
                    : undefined
                }
              />
            </TabsContent>
            <TabsContent value="Monthly">
              <PlansList
                plans={billingPlans}
                mode="Monthly"
                currentSubscription={dataInformationBilling?.subscription}
                discountPercent={
                  dataInformationBilling?.subscription?.billingInterval ===
                  "Monthly"
                    ? dataInformationBilling?.subscription?.discountPercent ??
                      undefined
                    : undefined
                }
              />
            </TabsContent>
          </Tabs>
        </TabsContent>
        <TabsContent value="Billing Info">
          {dataInformationBilling && (
            <BillingInfo billing={dataInformationBilling} />
          )}
        </TabsContent>

        <TabsContent value="Invoices">
          <Invoices invoices={dataInformationBilling?.invoices} />
        </TabsContent>
      </Tabs>
    </>
  );
};

export default Billing;
