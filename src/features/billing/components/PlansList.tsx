import { BILLING_PLANS } from "../constants/index.ts";
import type { BillingPlanMode } from "../types/index.ts";
import PlanCard from "./PlanCard.tsx";
import { cn } from "@/lib/utils.ts";

const PlansList = ({ mode }: { mode: BillingPlanMode }) => {
  return (
    <section className={cn("gap-3 mt-[54px] flex flex-wrap")}>
      {BILLING_PLANS.map((plan) => (
        <PlanCard plan={plan} mode={mode} key={plan.title} />
      ))}
    </section>
  )
}

export default PlansList