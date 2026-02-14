import { Button } from "@/components/ui/button"
import type { TCheckoutResponse, TUpgradeVariables } from "../types"
import { useMutation } from "@tanstack/react-query";
import { upgradeSubscriptionApi } from "../services";
import { cn } from "@/lib/utils";

const ActionBilling = () => {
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


    const handleCheckout = () => {
        checkoutUpgrateMutation.mutate({});
    };


    const buttonText =
        checkoutUpgrateMutation.isPending
            ? "Loading..."
            : "Manage Subscription"

    return (
        <Button
            className={cn("w-full h-[50px]  cursor-pointer")}
            onClick={handleCheckout}
            disabled={checkoutUpgrateMutation.isPending}
        >
            {buttonText}
        </Button>
    )
}

export default ActionBilling