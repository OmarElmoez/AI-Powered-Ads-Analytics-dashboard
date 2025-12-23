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
    currency_symbol: string;
};

export type BillingPlanMode = 'annually' | 'monthly'

export const SubscriptionPlan = {
    Essentials: "Essentials",
    Advanced: "Advanced",
    Pro: "Pro",
    Enterprise: "Enterprise",
} as const;


export type SubscriptionPlanType =
    typeof SubscriptionPlan[keyof typeof SubscriptionPlan];



export type TSubscriptionUser = {
    id: string,
    brandId: string,
    status: string,
    planType: string,
    seatsNumber: number,
    availableSeats: number,
    currentPeriodEnd: string,
    trialEndDate: string,
    trialDaysRemaining: number,
    createdAt: string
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
    invoicePdf:string,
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




