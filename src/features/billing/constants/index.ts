import type { BillingPlan, BillingPlanPricing } from "../types";

type BillingPlanMetadata = Pick<
  BillingPlan,
  "title" | "description" | "features" | "isRecommended"
>;

export const BILLING_PLAN_METADATA: BillingPlanMetadata[] = [
  {
    title: "Base",
    description: "For brands under $2.5M/year",
    features: [
      "Up to 3 users",
      "AI answers across all marketing platforms",
      "All LLMs (Chat GPT, Grok, Claude, & more)",
      "Unlimited questions",
      "Unlimited monthly ad spend",
      "Unlimited Shopify GMV",
    ],
  },
];

export const mergeBillingPlans = (
  pricingPlans: BillingPlanPricing[],
): BillingPlan[] => {
  const pricingByTitle = new Map(
    pricingPlans.map((plan) => [plan.title, plan]),
  );

  return BILLING_PLAN_METADATA.flatMap((metadata) => {
    const pricing = pricingByTitle.get(metadata.title);

    if (!pricing) {
      return [];
    }

    return [
      {
        ...metadata,
        ...pricing,
      },
    ];
  });
};
