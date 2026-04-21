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
}: {
  plans: BillingPlan[];
  mode: BillingPlanMode;
  currentSubscription?: TSubscriptionUser;
}) => {
  return (
    <section className={cn("gap-3 mt-[54px] flex flex-wrap")}>
      {plans.map((plan) => (
        <PlanCard plan={plan} mode={mode} currentSubscription={currentSubscription} key={plan.title} />
      ))}
    </section>
  )
}

export default PlansList
