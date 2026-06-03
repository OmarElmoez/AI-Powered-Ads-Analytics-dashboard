import type {
  BillingPlan,
  BillingPlanMode,
  TSubscriptionUser,
} from "../types/index.ts";
import PlanCard from "./PlanCard.tsx";
import { cn } from "@/lib/utils.ts";

const PlansList = ({
  plans,
  mode,
  currentSubscription,
  discountPercent,
  appliedPromoCode,
}: {
  plans: BillingPlan[];
  mode: BillingPlanMode;
  currentSubscription?: TSubscriptionUser;
  discountPercent?: number;
  appliedPromoCode?: string;
}) => {
  return (
    <section className={cn("gap-3 mt-[54px] flex flex-wrap")}>
      {plans.map((plan) => (
        <PlanCard
          plan={plan}
          mode={mode}
          currentSubscription={currentSubscription}
          discountPercent={discountPercent}
          appliedPromoCode={appliedPromoCode}
          key={plan.title}
        />
      ))}
    </section>
  )
}

export default PlansList
