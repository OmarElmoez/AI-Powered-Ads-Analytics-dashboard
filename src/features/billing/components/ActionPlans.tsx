import { Button } from "@/components/ui/button"
import { useSubscription } from "../hooks";
import type { BillingPlan, BillingPlanMode, TCheckoutResponse, TCheckoutVariables } from "../types";
import { useMutation } from "@tanstack/react-query";
import { createCheckoutApi } from "../services";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const ActionPlans = ({ plan, mode }: { plan: BillingPlan, mode: BillingPlanMode }) => {
  const { subscriptionUser } = useSubscription();
  const navigate = useNavigate();
  const checkoutMutation = useMutation<
    TCheckoutResponse,
    Error,
    TCheckoutVariables
  >({
    mutationFn: ({ planTitle, interval }) => createCheckoutApi(planTitle, interval),
    onSuccess: (data) => {
      if (data?.url) {
        window.location.href = data.url;
      }
    },
    onError: (error) => {
      if (error?.message === "Brand not found") {
        navigate('/auth/organization-type');
      } else if (error?.message === "Insufficient role permissions") {
        navigate('/auth/organization-type');
      }
    }
  });


  const handleCheckout = async () => {
    const interval = mode === "monthly" ? "Monthly" : "Yearly"
    checkoutMutation.mutate({
      planTitle: plan.title,
      interval
    });
  }

  const Text = () => {
    if (checkoutMutation?.isPending) return "Loading...";
    if (!subscriptionUser) return "Start Free Trial";
    if (subscriptionUser && subscriptionUser?.status === "Canceled") return "Subscribe";
    return null;
  }

  return (
    <Button
      className={cn("w-full h-[50px]  cursor-pointer")}
      onClick={handleCheckout}
      disabled={checkoutMutation?.isPending || !Text()}
    >
      {Text()}
    </Button>
  )
}

export default ActionPlans