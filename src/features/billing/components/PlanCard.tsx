import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { CheckMark } from "../../auth/assets"
import { cn } from "@/lib/utils.ts";
import { Separator } from "@/components/ui/separator.tsx";
import type { BillingPlan, BillingPlanMode, TCheckoutResponse } from "../types";
import { Button } from "@/components/ui/button";
import { createCheckoutApi, upgradeSubscriptionApi } from "../services";
import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/store";


const PlanCard = ({ plan, mode, upgrade }: { plan: BillingPlan, mode: BillingPlanMode, upgrade?: boolean }) => {

  const {subscription} = useAuthStore();

  const isAnnually = mode === 'annually';

  const checkoutMutation = useMutation({
    mutationFn: (planTitle: string) => createCheckoutApi(planTitle),
    onSuccess: (data: TCheckoutResponse) => {
      if (data?.url) {
        window.location.href = data.url;
      }
    },
  });

  const checkoutUpgrateMutation = useMutation({
    mutationFn: () => upgradeSubscriptionApi(),
    onSuccess: (data: TCheckoutResponse) => {
      if (data?.url) {
        window.location.href = data.url;
      }
    },
  });

  const handleCheckout = async () => {
    if (!upgrade) {
      checkoutMutation.mutate(plan.title);
    }else{
      checkoutUpgrateMutation.mutate();
    }
  }

  const currentPlan  = subscription && subscription.status === "Active" && subscription.planType === plan.title
  
  return (
    <Card className={cn("w-[300px] relative px-2",
      plan.isRecommended ? "bg-background-icons-selections" : "bg-background-input-sidebar",
      plan.isRecommended ? "border-2 border-background-icons-selections" : "border-lines-boarders",
      plan.isRecommended && "[box-shadow:0px_0px_5px_0px_#E9EFFF38]",)}>

      <CardHeader className="px-0">
        <CardTitle className="text-black-1 text-xl border-2 text-center py-4">{plan.title}</CardTitle>
        <CardDescription className="text-base text-sub-heading h-12">{plan.description}</CardDescription>
      </CardHeader>



      <CardContent className="px-0 flex flex-col flex-1 gap-[30px]">
        <section className="flex-1">
          <div className="flex items-end gap-2 justify-center">
            <span className="text-black-1 text-4xl font-semibold">{`${plan.currency_symbol}${isAnnually ? plan.annually.current_price : plan.monthly.price}`}</span>
            <div className="text-sub-heading font-medium">
              <span className="text-sm text-black"> {`${isAnnually ? plan.annually.text : plan.monthly.text}`}</span>
            </div>
          </div>
        </section>

        <Button
          className="w-full h-[50px]  cursor-pointer"
          onClick={handleCheckout}
          disabled={checkoutMutation.isPending || checkoutUpgrateMutation?.isPaused || !!currentPlan}
        >
          {checkoutMutation?.isPending || checkoutUpgrateMutation.isPending ? "Loading ..." : currentPlan ? "Current Plan" : upgrade ? "Upgrade" : "Start Free Trial"}
        </Button>

        <Separator />

        <ul className={cn("space-y-2.5 [&>li]:flex [&>li]:items-center [&>li]:gap-2.5 [&>li]:text-base",
          plan.isRecommended ? "text-main-heading font-normal" : "text-sub-heading font-medium")}>
          {plan.features.map((feature, index) => (
            <li key={`feature-${index}`}>
              <CheckMark />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

export default PlanCard