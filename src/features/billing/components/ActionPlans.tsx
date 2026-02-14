import { Button } from "@/components/ui/button"
import { useSubscription } from "../hooks";
import type { BillingPlan, BillingPlanMode, TCheckoutResponse, TCheckoutVariables } from "../types";
import { useMutation } from "@tanstack/react-query";
import { createCheckoutApi } from "../services";
import { cn } from "@/lib/utils";

const ActionPlans = ({ mode, plan }: { mode: BillingPlanMode, plan: BillingPlan }) => {
  const { subscriptionUser } = useSubscription();
  const checkoutMutation = useMutation<
    TCheckoutResponse,
    Error,
    TCheckoutVariables
  >({
    mutationFn: ({ interval }) => createCheckoutApi(interval),
    onSuccess: (data) => {
      if (data?.url) {
        window.location.href = data.url;
      }
    },
  });


  const handleCheckout = async () => {
    const interval = mode
    checkoutMutation.mutate({
      interval
    });
  }


  const buttonText = checkoutMutation?.isPending ? "Loading..." : subscriptionUser ? "Subscribe" : `Start Free ${plan?.durationFree}-Day Trial`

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