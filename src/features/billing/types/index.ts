export type BillingPlan = {
  title: string;
  description: string;
  monthly: {
    price: number;
    text: string;
    addtianalUser: number;
  };
  annually: {
    current_price: number;
    text: string;
    addtianalUser: number;
  };
  features: string[];
  isRecommended?: boolean;
  durationFree: number;
  currency_symbol: string;
};

export type BillingPlanMode = "Yearly" | "Monthly";

export type TStatusSubscription =
  | "Active"
  | "Trialing"
  | "Canceled"
  | "PastDue"
  | "Unpaid"
  | "Incomplete"
  | "IncompleteExpired";

export type TSubscriptionPlan =
  | "Base"
  | "Essentials"
  | "Advanced"
  | "Pro"
  | "Enterprise";

export type TCheckoutVariables = {
  interval: "Monthly" | "Yearly";
};

export type TUpgradeVariables = {
  planTitle?: string;
  interval?: "Monthly" | "Yearly";
};

export type TSubscriptionUser = {
  id: string;
  brandId: string;
  status: TStatusSubscription;
  planType: TSubscriptionPlan;
  seatsNumber: number;
  availableSeats: number;
  billingInterval: string;
  currentPeriodEnd: string;
  trialEndDate: string;
  trialDaysRemaining: number;
  createdAt: string;
  cancelAtPeriodEnd: boolean;
  shopifyUsageCycleEnd?: string | null;
  shopifyCurrentApprovedSeats?: number | null;
  shopifyPendingApprovedSeats?: number | null;
  shopifyUsageChargedSeats?: number;
  shopifyUsageLastChargeAt?: string | null;
  shopifyUsageLastChargeError?: string | null;
};

export type TInvoice = {
  id: string;
  number: string;
  status: string;
  amount: number;
  currency: string;
  created: string;
  paidAt: string;
  invoicePd: string;
  invoicePdf: string;
  hostedInvoiceUrl: string;
};
export type TPaymentMethod = {
  brand: string;
  country: string;
  last4: number;
  expMonth: number;
  expYear: number;
};
export type TResponseBilling = {
  subscription: TSubscriptionUser;
  paymentMethod: TPaymentMethod | null;
  invoices: TInvoice[];
  shopify: {
    shopDomain: string | null;
    launchUrl: string | null;
    activeSubscriptionId: string | null;
    activeSubscriptionName: string | null;
    recurringPrice: string | null;
    recurringCurrency: string | null;
    currentApprovedSeats: number;
    nextCycleApprovedSeats: number;
    usageCap: string | null;
    usageSpent: string | null;
    pendingChange: {
      id: string;
      status: string;
      name: string;
      seatsNumber: number | null;
      recurringPrice: string | null;
      recurringCurrency: string | null;
    } | null;
  };
  seatManagement: {
    includedSeats: number;
    totalSeats: number;
    extraSeats: number;
    usedSeats: number;
    availableSeats: number;
    restrictedSeats: number;
    currentApprovedSeats: number;
    nextCycleApprovedSeats: number;
    autoBillingEnabled: boolean;
    usageCap: string | null;
    usageSpent: string | null;
    usageCapRemaining: number | null;
  };
};

export type TCheckoutResponse = {
  url: string;
};

export type TCancelSubscriptionResponse = {
  success: boolean;
  status: TStatusSubscription;
  cancelAtPeriodEnd: boolean;
  currentPeriodEnd: string | null;
  message: string;
};

export type TSeatActionResponse = {
  success: boolean;
  seatsNumber: number;
  availableSeats: number;
  restrictedSeats: number;
  billingUrl?: string;
  message?: string;
  currentApprovedSeats?: number;
  nextCycleApprovedSeats?: number;
};

export type TShopifyConnectionStatus =
  | "connected"
  | "not_connected"
  | "incomplete";

export type TShopifyConnectionReason =
  | null
  | "connection_missing"
  | "shop_domain_missing"
  | "access_token_missing";

export type TShopifyConnection = {
  brandId: string;
  platform: "shopify";
  status: TShopifyConnectionStatus;
  hasShopifyConnection: boolean;
  reason: TShopifyConnectionReason;
  shopDomain: string | null;
  connectionId: string | null;
  connectionCount: number;
};
