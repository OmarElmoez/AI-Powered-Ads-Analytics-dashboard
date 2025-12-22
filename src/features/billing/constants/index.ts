import type { BillingPlan } from "../types";

const currencySymbol = "$";

export const BILLING_PLANS: BillingPlan[] = [
    {
        title: "Essentials",
        description: "for brands under $2.5M/year",
        monthly: {
            price: 199,
            text: "/month"
        },
        annually: {
            current_price: 0,
            previous_price: 0,
            text: "/year"
        },
        features: [
            "1 Workspace",
            "Up to 3 spaces",
            "Up to 5 connections",
            "Up to 10 ads accounts"
        ],
        cta_text: "Start Free Trial",
        currency_symbol: currencySymbol
    },
    {
        title: "Advanced",
        description: "for brands doing $2.5M-$5M/year",
        monthly: {
            price: 349,
            text: "/month"
        },
        annually: {
            current_price: 279,
            previous_price: 349,
            text: "/year",
            discount_percentage: 20
        },
        features: [
            "Up to 4 workspaces",
            "Unlimited spaces",
            "Up to 20 connections",
            "Up to 50 ads accounts"
        ],
        isRecommended: true,
        cta_text: "Start Free Trial",
        currency_symbol: currencySymbol
    },
    {
        title: "Pro",
        description: "for brands doing $5M-$10M/year",
        monthly: {
            price: 499,
            text: "/month"
        },
        annually: {
            current_price: 950,
            previous_price: 1188,
            text: "/year",
            discount_percentage: 20
        },
        features: [
            "Unlimited Workspaces",
            "Unlimited spaces",
            "Unlimited connections",
            "Unlimited ads accounts"
        ],
        cta_text: "Start Free Trial",
        currency_symbol: currencySymbol
    },
    {
        title: "Enterprise",
        description: "for brands doing $10M+/year",
        monthly: {
            price: 899,
            text: "/month"
        },
        annually: {
            current_price: 950,
            previous_price: 1188,
            text: "/year",
            discount_percentage: 20
        },
        features: [
            "Unlimited Workspaces",
            "Unlimited spaces",
            "Unlimited connections",
            "Unlimited ads accounts"
        ],
        cta_text: "Start Free Trial",
        currency_symbol: currencySymbol
    },
];