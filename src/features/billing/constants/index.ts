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
            current_price: 2388,
            text: "/year"
        },
        features: [
            "Up to 3 users",
            "Clarity to grow confidently",
            "Avoid expensive mistakes"
        ],
        currency_symbol: currencySymbol
    },
    // {
    //     title: "Advanced",
    //     description: "for brands doing $2.5M-$5M/year",
    //     monthly: {
    //         price: 349,
    //         text: "/month"
    //     },
    //     annually: {
    //         current_price: 4188,
    //         text: "/year",
    //         discount_percentage: 20
    //     },
    //     features: [
    //         "Up to 4 users",
    //         "Deeper visibility",
    //         "Faster reporting",
    //         "Cross-channel insights"
    //     ],
    //     currency_symbol: currencySymbol
    // },
    // {
    //     title: "Pro",
    //     description: "for brands doing $5M-$10M/year",
    //     monthly: {
    //         price: 499,
    //         text: "/month"
    //     },
    //     annually: {
    //         current_price: 5988,
    //         text: "/year",
    //         discount_percentage: 20
    //     },
    //     features: [
    //         "Up to 5 users",
    //         "Advanced insights",
    //         "Streamlined marketing strategy"
    //     ],
    //     currency_symbol: currencySymbol
    // },
    // {
    //     title: "Enterprise",
    //     description: "for brands doing $10M+/year",
    //     monthly: {
    //         price: 899,
    //         text: "/month"
    //     },
    //     annually: {
    //         current_price: 10788,
    //         text: "/year",
    //         discount_percentage: 20
    //     },
    //     features: [
    //         "Unlimited users",
    //         "Advanced tooling",
    //         "Operate at scale reliably"
    //     ],
    //     currency_symbol: currencySymbol
    // },
];