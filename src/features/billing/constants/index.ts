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

/**
 * Apply an ephemeral promo discount to a base price.
 * Returns round(base * (1 - percent/100), 2). When `percent` is falsy or the
 * base is not a finite number, the base price is returned unchanged so the UI
 * stays backwards compatible with no promo applied.
 */
export const getDiscountedPrice = (
  basePrice: number,
  percent?: number,
): number => {
  if (!percent || percent <= 0 || !Number.isFinite(basePrice)) {
    return basePrice;
  }

  const discounted = basePrice * (1 - percent / 100);
  return Math.round(discounted * 100) / 100;
};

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
