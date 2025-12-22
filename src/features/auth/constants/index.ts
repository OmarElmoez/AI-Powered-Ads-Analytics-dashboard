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

