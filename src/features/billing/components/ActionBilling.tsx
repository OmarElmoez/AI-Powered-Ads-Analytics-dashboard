import { Button } from "@/components/ui/button";
import { isApiError } from "@/lib/api-helper";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useManageSubscription } from "../hooks";
import type { BillingPlanMode, TSubscriptionUser } from "../types";

const ActionBilling = ({
  mode,
  isCurrentPlan,
  currentSubscription,
}: {
  mode: BillingPlanMode;
  isCurrentPlan: boolean;
  currentSubscription?: TSubscriptionUser;
}) => {
  const manageSubscriptionMutation = useManageSubscription();
  const targetInterval = isCurrentPlan ? undefined : mode;
  const isChangeAction = !!currentSubscription && !isCurrentPlan;

  const handleCheckout = () => {
    manageSubscriptionMutation.mutate(
      targetInterval ? { interval: targetInterval } : undefined,
      {
        onError: (error) => {
          if (isApiError(error)) {
            toast.error(`Error: ${error.message}`);
            return;
          }

          toast.error("Something went wrong");
        },
      },
    );
  };

  const buttonText = manageSubscriptionMutation.isPending
    ? isChangeAction
      ? "Redirecting..."
      : "Opening..."
    : isChangeAction
      ? "Change Subscription"
      : "Manage Subscription";

  return (
    <Button
      className={cn(
        "w-full h-[50px] cursor-pointer",
        isChangeAction && "bg-sky-600 text-white hover:bg-sky-700",
      )}
      onClick={handleCheckout}
      disabled={manageSubscriptionMutation.isPending}
    >
      {buttonText}
    </Button>
  );
};

export default ActionBilling;
