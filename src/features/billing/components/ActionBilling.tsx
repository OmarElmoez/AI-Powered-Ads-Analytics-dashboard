import { Button } from "@/components/ui/button"
import type { BillingPlan, BillingPlanMode, TCheckoutResponse, TUpgradeVariables } from "../types"
import { useMutation } from "@tanstack/react-query";
import { upgradeSubscriptionApi } from "../services";
import { cn } from "@/lib/utils";
import { useSubscription } from "../hooks";

const ActionBilling = ({ plan, mode }: { plan: BillingPlan, mode: BillingPlanMode }) => {
    const { subscriptionUser } = useSubscription();
    const checkoutUpgrateMutation = useMutation<
        TCheckoutResponse,
        Error,
        TUpgradeVariables
    >({
        mutationFn: ({ planTitle, interval }) =>
            upgradeSubscriptionApi(planTitle, interval),
        onSuccess: (data: TCheckoutResponse) => {
            if (data?.url) {
                window.location.href = data.url;
            }
        }
    });

    const interval = mode === "monthly" ? "Monthly" : "Yearly";
    const currentPlan = subscriptionUser && subscriptionUser.planType === plan.title && subscriptionUser?.billingInterval === interval;

    const handleCheckout = () => {
        if (currentPlan) {
            checkoutUpgrateMutation.mutate({});
            return;
        }

        checkoutUpgrateMutation.mutate({
            planTitle: plan.title,
            interval
        });
    };

    const Text = checkoutUpgrateMutation.isPending ? "Loading ..." :
        currentPlan ? subscriptionUser?.status === "Active" ? "Cancel" : "Current" : "Upgrade";

    const isDisabled = checkoutUpgrateMutation?.isPending || (currentPlan && subscriptionUser?.status !== "Active")

    return (
        <Button
            className={cn("w-full h-[50px]  cursor-pointer", currentPlan && "bg-green-600 dark:bg-green-700 hover:bg-green-500 dark:hover:bg-green-600")}
            onClick={handleCheckout}
            disabled={isDisabled}
        >
            {Text}
        </Button>
    )
}

export default ActionBilling