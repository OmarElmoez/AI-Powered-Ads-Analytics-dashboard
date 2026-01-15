export type BillingPlan = {
    title: string;
    description: string;
    monthly: {
        price: number;
        text: string
    },
    annually: {
        current_price: number;
        text: string,
        discount_percentage?: number
    },
    features: string[];
    isRecommended?: boolean;
    currency_symbol: string;
};

export type BillingPlanMode = 'annually' | 'monthly'


export type TStatusSubscription = "Active" | "Canceled";

export type TSubscriptionPlan = "Essentials" | "Advanced" | "Pro" | "Enterprise"

export type TCheckoutVariables = {
    planTitle: string;
    interval: "Monthly" | "Yearly";
};

export type TUpgradeVariables = {
    planTitle?: string;
    interval?: "Monthly" | "Yearly";
};


export type TSubscriptionUser = {
    id: string,
    brandId: string,
    status: TStatusSubscription,
    planType: TSubscriptionPlan,
    seatsNumber: number,
    availableSeats: number,
    billingInterval: string,
    currentPeriodEnd: string,
    trialEndDate: string,
    trialDaysRemaining: number,
    createdAt: string,
    cancelAtPeriodEnd: boolean
}

export type TInvoice = {
    id: string,
    number: string,
    status: string,
    amount: number,
    currency: string,
    created: string,
    paidAt: string,
    invoicePd: string,
    invoicePdf: string,
    hostedInvoiceUrl: string
}
export type TPaymentMethod = {
    brand: string,
    country: string,
    last4: number,
    expMonth: number,
    expYear: number
}
export type TResponseBilling = {
    subscription: TSubscriptionUser,
    paymentMethod: TPaymentMethod,
    invoices: TInvoice[]
}

export type TCheckoutResponse = {
    url: string;
};




