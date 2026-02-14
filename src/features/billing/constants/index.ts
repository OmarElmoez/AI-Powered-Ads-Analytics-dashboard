import type { BillingPlan } from "../types";

const currencySymbol = "$";

export const BILLING_PLANS: BillingPlan[] = [
    {
        title: "Base",
        description: "for brands under $2.5M/year",
        monthly: {
            price: 299,
            text: "/month",
            addtianalUser: 49
        },
        annually: {
            current_price: 3588,
            text: "/year",
            addtianalUser: 588
        },
        features: [
            "Up to 3 users",
            "AI answers across all marketing platforms",
            "All LLMs (Chat GPT, Grok, Claude, & more)",
            "Unlimited questions",
            "Unlimited monthly ad spend",
            "Unlimited Shopify GMV"
        ],
        durationFree: 7,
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