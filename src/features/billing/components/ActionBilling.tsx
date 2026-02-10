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
        mutationFn: () =>
            upgradeSubscriptionApi(),
        onSuccess: (data: TCheckoutResponse) => {
            if (data?.url) {
                window.location.href = data.url;
            }
        }
    });

    const interval = mode === "monthly" ? "Monthly" : "Yearly";
    const currentPlan = subscriptionUser && subscriptionUser.planType === plan.title && subscriptionUser?.billingInterval === interval;

    const handleCheckout = () => {
        checkoutUpgrateMutation.mutate({});
    };


    const buttonText =
        checkoutUpgrateMutation.isPending
            ? "Loading..."
            : "Manage Subscription"

    return (
        <Button
            className={cn("w-full h-[50px]  cursor-pointer", currentPlan && "bg-green-500 dark:bg-green-600 hover:bg-green-600 dark:hover:bg-green-700 font-bold")}
            onClick={handleCheckout}
            disabled={checkoutUpgrateMutation.isPending}
        >
            {buttonText}
        </Button>
    )
}

export default ActionBilling