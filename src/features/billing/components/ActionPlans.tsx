import { Button } from "@/components/ui/button"
import type { BillingPlan, BillingPlanMode, TCheckoutResponse, TCheckoutVariables } from "../types";
import { useMutation } from "@tanstack/react-query";
import { createCheckoutApi } from "../services";
import { cn } from "@/lib/utils";
import { isApiError } from "@/lib/api-helper";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const ActionPlans = ({ mode, plan, promoCode }: { mode: BillingPlanMode, plan: BillingPlan, promoCode?: string }) => {
  const navigate = useNavigate();
  const checkoutMutation = useMutation<
    TCheckoutResponse,
    Error,
    TCheckoutVariables
  >({
    mutationFn: ({ interval, promoCode }) => createCheckoutApi(interval, promoCode),
    meta: {
      disableSuccessToast: true,
      errorMessage: false,
    },
    onSuccess: (data) => {
      if (data?.url) {
        window.location.href = data.url;
      }
    },
    onError: (error) => {
      const errorMessage = error.message.toLowerCase();
      const isStoreConflict = isApiError(error) && (
        error.code === "shopify_store_already_connected_to_another_brand" ||
        errorMessage.includes("already connected to another brand")
      );

      if (isStoreConflict) {
        toast.error(error.message);
        return;
      }

      const requiresShopifyConnection = errorMessage.includes("shopify") && (
        errorMessage.includes("connection missing") ||
        errorMessage.includes("connect shopify") ||
        errorMessage.includes("connect a shopify store") ||
        errorMessage.includes("no shopify store connected") ||
        errorMessage.includes("install shopify") ||
        errorMessage.includes("missing shopify connection")
      );

      if (requiresShopifyConnection) {
        toast.error("Connect Shopify before billing can be activated.");
        const params = new URLSearchParams({
          returnTo: "/plans",
          interval: mode,
        });
        navigate(`/plans/shopify?${params.toString()}`);
        return;
      }

      if (isApiError(error)) {
        toast.error(`Error: ${error.message}`);
        return;
      }

      toast.error("Something went wrong");
    }
  });


  const handleCheckout = async () => {
    const interval = mode
    checkoutMutation.mutate({
      interval,
      promoCode,
    });
  }


  const buttonText = checkoutMutation?.isPending ? "Loading..." : `Start Free ${plan?.durationFree}-Day Trial`

  return (
    <Button
      className={cn("w-full h-[50px]  cursor-pointer")}
      onClick={handleCheckout}
      disabled={checkoutMutation?.isPending}
    >
      {buttonText}
    </Button>
  )
}

export default ActionPlans
