import PlansList from "@/features/billing/components/PlansList";
import PromoCodeInput from "@/features/billing/components/PromoCodeInput";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs.tsx";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/features/auth/store";
import { useEffect, useState } from "react";
import type { AppliedPromo } from "../types";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  useBillingPlansPricing,
  useShopifyConnection,
  useSubscription,
} from "../hooks";
import TopBarUser from "@/features/auth/components/TopBarUser";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import FaildLoadData from "@/components/shared/FaildLoadData";
import { hasActiveSubscription as hasEntitledSubscription } from "../utils/subscription";
import { mergeBillingPlans } from "../constants";

const Plans = () => {
  const {
    isLoadingSubscription,
    subscriptionUser,
    isErrorSubscription,
    isFetchedSubscription,
  } = useSubscription();
  const { isLoggin, isPending, user } = useAuthStore();
  const [searchParams] = useSearchParams();
  const billingInterval = searchParams.get("interval") === "Yearly" ? "Yearly" : "Monthly";
  const hasActiveSubscription = hasEntitledSubscription(subscriptionUser, isErrorSubscription);
  const shouldLoadBillingPlanPricing =
    !!isLoggin &&
    !isPending &&
    user?.organization_type === "Brand" &&
    !!user?.brandId;
  const {
    billingPlanPricing,
    isLoadingBillingPlanPricing,
    isErrorBillingPlanPricing,
    refetchBillingPlanPricing,
  } = useBillingPlansPricing(shouldLoadBillingPlanPricing);
  const billingPlans = mergeBillingPlans(billingPlanPricing);
  const shouldCheckShopifyConnection =
    !!isLoggin &&
    !isPending &&
    !isLoadingSubscription &&
    (isFetchedSubscription || isErrorSubscription) &&
    user?.organization_type === "Brand" &&
    !!user?.brandId &&
    !hasActiveSubscription;
  const isResolvingBrandSubscription =
    !!isLoggin &&
    user?.organization_type === "Brand" &&
    !isPending &&
    !isLoadingSubscription &&
    !isFetchedSubscription &&
    !isErrorSubscription;
  const {
    shopifyConnection,
    isLoadingShopifyConnection,
    isErrorShopifyConnection,
    refetchShopifyConnection
  } = useShopifyConnection(shouldCheckShopifyConnection);

  // Ephemeral applied-promo state. Intentionally NOT persisted (no
  // localStorage / sessionStorage / query cache) so a full page refresh
  // clears it and prices return to base.
  const [appliedPromo, setAppliedPromo] = useState<AppliedPromo | null>(null);

  const navigate = useNavigate()
  const shopifyConnectionHref = `/plans/shopify?${new URLSearchParams({
    returnTo: "/plans",
    interval: billingInterval,
  }).toString()}`;
  useEffect(() => {
    if (isPending || isLoadingSubscription || isResolvingBrandSubscription || (shouldCheckShopifyConnection && isLoadingShopifyConnection)) return;

    if (!isLoggin) {
      navigate("/auth/sign-in", { replace: true });
      return;
    }

    if (!user?.organization_type) {
      navigate("/auth/organization-type", { replace: true });
      return;
    }

    if (user.organization_type === "Brand" && !user.brandId) {
      navigate("/auth/setup-workspace/brand", { replace: true });
      return;
    }

    if (user?.organization_type === "Agency" || hasActiveSubscription) {
      navigate("/");
      return;
    }

    if (shopifyConnection && shopifyConnection.status !== "connected") {
      const params = new URLSearchParams({
        returnTo: "/plans",
        interval: billingInterval,
      });

      navigate(`/plans/shopify?${params.toString()}`, { replace: true });
    }
  }, [
    billingInterval,
    hasActiveSubscription,
    isLoadingShopifyConnection,
    isLoadingSubscription,
    isLoggin,
    isPending,
    navigate,
    shopifyConnection,
    shouldCheckShopifyConnection,
    user?.brandId,
    user?.organization_type
  ])

  if (
    isPending ||
    isLoadingSubscription ||
    isResolvingBrandSubscription ||
    isLoadingBillingPlanPricing ||
    (shouldCheckShopifyConnection && isLoadingShopifyConnection)
  ) {
    return <LoadingSpinner />;
  }

  if (
    !isLoggin ||
    !user?.organization_type ||
    user.organization_type === "Agency" ||
    (user.organization_type === "Brand" && !user.brandId) ||
    hasActiveSubscription
  ) {
    return <LoadingSpinner />;
  }

  if (shouldCheckShopifyConnection && isErrorShopifyConnection) {
    return (
      <>
        <TopBarUser />
        <header className="text-center">
          <h1 className="text-main-heading font-semibold text-xl md:text-2xl lg:text-[32px]">Plans that support
            your growth</h1>
          <p className="text-muted-foreground font-medium text-base md:text-lg mt-3 md:mt-4">
            We couldn&apos;t verify your Shopify connection right now.
          </p>
        </header>
        <div className="mt-10">
          <FaildLoadData
            text="Failed to check Shopify connection."
            refetch={() => {
              void refetchShopifyConnection();
            }}
          />
        </div>
      </>
    );
  }

  if (isErrorBillingPlanPricing || billingPlans.length === 0) {
    return (
      <>
        <TopBarUser />
        <header className="text-center">
          <h1 className="text-main-heading font-semibold text-xl md:text-2xl lg:text-[32px]">Plans that support
            your growth</h1>
          <p className="text-muted-foreground font-medium text-base md:text-lg mt-3 md:mt-4">
            We couldn&apos;t load the latest plan pricing right now.
          </p>
        </header>
        <div className="mt-10">
          <FaildLoadData
            text="Failed to load billing plans."
            refetch={() => {
              void refetchBillingPlanPricing();
            }}
          />
        </div>
      </>
    );
  }

  if (shouldCheckShopifyConnection && shopifyConnection && shopifyConnection.status !== "connected") {
    return <LoadingSpinner />;
  }

  return (
    <>
      <TopBarUser />
      <header className="text-center">
        <h1 className="text-main-heading font-semibold text-xl md:text-2xl lg:text-[32px]">Plans that support
          your growth</h1>
        <p className="text-muted-foreground font-medium text-base md:text-lg mt-3 md:mt-4">Our pricing plans provide the
          essential features
          to support every stage of your brand's growth.</p>
        {shopifyConnection?.status === "connected" && (
          <div className="mt-4">
            <Button variant="outline" asChild>
              <Link to={shopifyConnectionHref}>Change Shopify connection</Link>
            </Button>
          </div>
        )}
      </header>

      <PromoCodeInput
        appliedPromo={appliedPromo}
        onApply={setAppliedPromo}
        onRemove={() => setAppliedPromo(null)}
      />

      <Tabs key={billingInterval} defaultValue={billingInterval} className="mt-10 items-center">
        <TabsList >
          <TabsTrigger value="Monthly">Monthly</TabsTrigger>
          <TabsTrigger value="Yearly">Annually</TabsTrigger>
        </TabsList>
        <TabsContent value="Yearly">
          <PlansList
            plans={billingPlans}
            mode="Yearly"
            discountPercent={
              appliedPromo?.mode === "Yearly" ? appliedPromo.percent : undefined
            }
            discountDurationIntervals={
              appliedPromo?.mode === "Yearly"
                ? appliedPromo.durationIntervals
                : undefined
            }
            appliedPromoCode={
              appliedPromo?.mode === "Yearly" ? appliedPromo.code : undefined
            }
          />
        </TabsContent>
        <TabsContent value="Monthly">
          <PlansList
            plans={billingPlans}
            mode="Monthly"
            discountPercent={
              appliedPromo?.mode === "Monthly" ? appliedPromo.percent : undefined
            }
            discountDurationIntervals={
              appliedPromo?.mode === "Monthly"
                ? appliedPromo.durationIntervals
                : undefined
            }
            appliedPromoCode={
              appliedPromo?.mode === "Monthly" ? appliedPromo.code : undefined
            }
          />
        </TabsContent>
      </Tabs>
    </>
  );
};

export default Plans;
