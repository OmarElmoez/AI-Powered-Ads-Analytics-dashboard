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
  discountDurationIntervals,
  appliedPromoCode,
}: {
  plans: BillingPlan[];
  mode: BillingPlanMode;
  currentSubscription?: TSubscriptionUser;
  discountPercent?: number;
  discountDurationIntervals?: number | null;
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
          discountDurationIntervals={discountDurationIntervals}
          appliedPromoCode={appliedPromoCode}
          key={plan.title}
        />
      ))}
    </section>
  )
}

export default PlansList
