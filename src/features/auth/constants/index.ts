import { GroupAccount, HyperLink, RobotIcon } from "../assets";
import oneImage from "@/assets/1.webp"
import twoImage from "@/assets/2.webp"
import threeImage from "@/assets/3.webp"
import FourImage from "@/assets/4.webp"
import FiveImage from "@/assets/5.webp"

import type { TOrganization } from "@/features/auth/types";

export const SLIDES = [
  {
    title: "Welcome to Automatik",
    description:
      "Your AI Assistant — plan, analyze, and optimize your ads with real-time AI insights, all in one workspace.",
    icon: RobotIcon,
    image: oneImage
  },
  {
    title: "Connect your ad accounts",
    description:
      "Connect your ad accounts and analytics tools to get insights in one place.",
    icon: HyperLink,
    image: twoImage
  },
  {
    title: "Invite team members & agencies",
    description:
      "Start a new workspace as an owner or join your team to collaborate and manage projects together.",
    icon: GroupAccount,
    image: threeImage
  },
  {
    title: "Get AI-powered insights",
    description:
      "Get AI-powered insights and recommendations to optimize your ads and boost performance.",
    icon: RobotIcon,
    image: FourImage
  },
  {
    title: "Explore our features",
    description:
      "Learn more about the features that make Automatik the best AI assistant for your advertising needs.",
    icon: HyperLink,
    image: FiveImage
  }
]

export const ORGANIZATIONS: TOrganization[] = [
  {
    type: 'Brand',
    title: "Brand",
    description: "I run or manage an e-commerce brand",
    available: true
  },
  {
    type: 'Agency',
    title: "Agency",
    description: "I manage performance for multiple brands",
    available: true
  }
]

