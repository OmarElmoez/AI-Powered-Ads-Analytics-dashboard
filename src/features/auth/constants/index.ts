import { ChatImage, ShopifyImage, ConnectionImage, TeamImage, EcommerceHome, GroupAccount, HyperLink, RobotIcon } from "../assets";
import type { TOrganization } from "@/features/auth/types";

export const SLIDES = [
  {
    title: "Welcome to Automatik",
    description:
      "Your AI Assistant — plan, analyze, and optimize your ads with real-time AI insights, all in one workspace.",
    icon: RobotIcon,
    image: ChatImage,
    classParent: ""
  },
  {
    title: "connect your ads accounts",
    description:
      "Connect your ad accounts and analytics tools to get insights in one place.",
    icon: HyperLink,
    image: ConnectionImage,
    classParent: " flex justify-center items-center "
  },
  {
    title: "invite team members & agencies",
    description:
      "Start a new workspace as an owner or join your team to collaborate and manage projects together.",
    icon: GroupAccount,
    image: TeamImage,
    classParent: "flex justify-center items-center "
  },
  {
    title: "Connect your shopify store",
    description: "Connect your Shopify store to sync products, orders, and customer data seamlessly.",
    icon: EcommerceHome,
    image: ShopifyImage,
    classParent: "flex justify-center items-center "
  }
]

export const ORGANIZATIONS: TOrganization[] = [
  {
    type: 'Brand',
    title: "I manage my brand",
    description: "I will use automatik to manage my brand.",
    available: true
  },
  {
    type: 'Agency',
    title: "I run a marketing agency",
    description: "I will use automatik to manage my client's brands.",
    available: false
  }
]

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