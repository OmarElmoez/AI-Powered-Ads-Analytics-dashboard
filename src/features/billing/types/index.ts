export type BillingPlan = {
  title: string;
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

export type BillingPlanPricing = Pick<
  BillingPlan,
  "title" | "monthly" | "annually" | "durationFree" | "currency_symbol"
>;

export type BillingPlanMode = "Yearly" | "Monthly";

export type TBillingPlansPricingResponse = {
  plans: BillingPlanPricing[];
};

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
  promoCode?: string;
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
  shopifyCurrentApprovedSeats?: number | null;
  shopifyPendingApprovedSeats?: number | null;
  discountPercent?: number | null;
  // Remaining billing cycles on a time-limited discount (null = forever / none).
  discountRemainingIntervals?: number | null;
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
    pendingChange: {
      id: string;
      status: string;
      name: string;
      seatsNumber: number | null;
      recurringPrice: string | null;
      recurringCurrency: string | null;
    } | null;
    // Usage-based seat model fields. Only present for usage-model
    // subscriptions; absent (undefined) for the legacy approval-based model,
    // so non-usage responses still type-check unchanged.
    usageModel?: boolean;
    // seatUnitPrice = discounted (charged) per-seat rate. seatUnitPriceOriginal =
    // full rate, seatDiscountPercent = active promo % on seats (null when none) —
    // used to render the strike-through + "(X% off)" like the base plan.
    seatUnitPrice?: number;
    seatUnitPriceOriginal?: number;
    seatDiscountPercent?: number | null;
    extraSeats?: number;
    currentCycleSeatCharge?: number;
    seatCapSeats?: number;
    seatCapRemainingSeats?: number;
    // One-time seat model (monthly + yearly): seats billed via Shopify
    // one-time purchases (no usage line / no cap). pendingSeatApproval = a
    // charge awaiting merchant approval; seats activate once approved.
    oneTimeSeatModel?: boolean;
    pendingSeatApproval?: {
      seats: number | null;
      url: string | null;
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
  };
};

export type TCheckoutResponse = {
  url: string;
};

/**
 * Response from POST /shopify/promo/preview. READ-ONLY — previewing a code
 * does not consume/claim it. `percent` is the discount percentage when valid.
 */
export type TPromoPreviewResponse = {
  valid: boolean;
  percent?: number;
  // Which plan interval the code applies to ("monthly" | "yearly") and how many
  // billing cycles the discount lasts (null = forever). Used to show the
  // discount only on the matching plan card.
  discountType?: "monthly" | "yearly";
  durationIntervals?: number | null;
  reason?: string;
};

/**
 * Ephemeral applied-promo state held in React state on the Plans page.
 * Intentionally NOT persisted (no localStorage / query cache) so a full
 * refresh clears it and prices return to base.
 */
export type AppliedPromo = {
  code: string;
  percent: number;
  // The plan card this code applies to (mapped from the BE discountType). The
  // discount is only shown / usable on the matching interval tab.
  mode: BillingPlanMode;
  // Billing cycles the discount lasts (months for Monthly, years for Yearly).
  // null = forever while subscribed.
  durationIntervals: number | null;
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

// ---------------------------------------------------------------------------
// Shopify sync (backfill) types — used by GET /shopify-connection/sync-status
// See ATMK-Shopify-Backfill-Plan.md §8 + §9.
// ---------------------------------------------------------------------------

/**
 * Lifecycle status of a brand's Shopify data sync.
 *
 *  - `not_connected` — no Shopify Connection row at all.
 *  - `not_started`   — connected but backfill has never run.
 *  - `backfilling`   — initial backfill in flight (FE polls + shows banner).
 *  - `resyncing`     — explicit manual or webhook-triggered resync in flight.
 *  - `ready`         — fully synced; tools read from DB.
 *  - `error`         — sync hit a fatal error; manual resync required.
 *  - `inactive`      — app uninstalled, data retained per policy.
 */
export type TShopifySyncStatus =
  | "not_connected"
  | "not_started"
  | "backfilling"
  | "ready"
  | "error"
  | "resyncing"
  | "inactive";

export type TShopifyEntityState = "pending" | "running" | "done" | "error";

export type TShopifyEntityProgress = {
  state: TShopifyEntityState;
  rowsProcessed: number;
  estimatedTotal: number | null;
  lastError: string | null;
};

/**
 * Per-entity progress map. Each of the four entities backfilled by Phase 1+
 * has its own row. Null entries are equivalent to `pending`.
 */
export type TShopifyEntityProgressMap = {
  orders?: TShopifyEntityProgress;
  customers?: TShopifyEntityProgress;
  products?: TShopifyEntityProgress;
  inventory?: TShopifyEntityProgress;
};

/**
 * Response shape from GET /shopify-connection/sync-status.
 * Polled every 5s by `useShopifyBackfillStatus()` while status is
 * `backfilling | resyncing`. Polling stops on terminal states.
 */
export type TShopifySyncStatusResponse = {
  status: TShopifySyncStatus;
  shopDomain: string | null;
  progress: TShopifyEntityProgressMap | null;
  startedAt: string | null;
  completedAt: string | null;
  lastError: string | null;
};

/**
 * Literal union of the four entities backfilled by the orchestrator.
 * Used to drive ordering + labels in the Settings sync detail view.
 */
export type TShopifyEntity = keyof TShopifyEntityProgressMap;

/**
 * Response shape from POST /shopify-connection/resync. The BE returns a
 * structured outcome rather than throwing for "already running" — the FE
 * surfaces the `message` in a toast.
 */
export type TShopifyResyncResponse = {
  status?: TShopifySyncStatus;
  message?: string;
  brandId?: string;
};
