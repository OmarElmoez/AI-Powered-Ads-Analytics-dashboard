export type TOrganization = {
  type: string,
  title: string,
  description: string,
  available: boolean
}

export type BillingPlan = {
  title: string;
  description: string;
  monthly: {
    price: number;
    text: string
  },
  annually: {
    current_price: number;
    previous_price: number;
    text: string,
    discount_percentage?: number
  },
  features: string[];
  isRecommended?: boolean;
  cta_text: string;
  currency_symbol: string;
};

export type BillingPlanMode = 'annually' | 'monthly'