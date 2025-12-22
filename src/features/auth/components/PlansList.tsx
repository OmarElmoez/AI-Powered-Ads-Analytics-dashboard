import PlanCard from "./PlanCard.tsx";
import { BILLING_PLANS } from "../constants";
import type { BillingPlanMode } from "../types";

const PlansList = ({mode}: {mode: BillingPlanMode}) => {
  return (
    <section className="grid grid-flow-col gap-8 grid-rows-3 md:grid-rows-2 lg:grid-rows-1 mt-[54px]">
      {BILLING_PLANS.map((plan) => (
        <PlanCard {...plan} mode={mode} key={plan.title} />
      ))}
    </section>
  )
}

export default PlansList