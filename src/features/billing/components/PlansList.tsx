import { BILLING_PLANS } from "../constants/index.ts";
import type { BillingPlanMode } from "../types/index.ts";
import PlanCard from "./PlanCard.tsx";

const PlansList = ({ mode, upgrade = false }: { mode: BillingPlanMode, upgrade?: boolean }) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-[54px] ">
      {BILLING_PLANS.map((plan) => (
        <PlanCard plan={plan} mode={mode} key={plan.title} upgrade={upgrade}/>
      ))}
    </section>
  )
}

export default PlansList