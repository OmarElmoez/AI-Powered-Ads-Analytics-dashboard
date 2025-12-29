import { GroupAccount, HyperLink, RobotIcon } from "../assets";
import Connections from "@/assets/connections.png"
import Collaborators from "@/assets/collaborations.png"
import WelcomeImage from "@/assets/welcome.png"
import type { TOrganization } from "@/features/auth/types";

export const SLIDES = [
  {
    title: "Welcome to Automatik",
    description:
      "Your AI Assistant — plan, analyze, and optimize your ads with real-time AI insights, all in one workspace.",
    icon: RobotIcon,
    image: WelcomeImage,
    classParent: ""
  },
  {
    title: "connect your ads accounts",
    description:
      "Connect your ad accounts and analytics tools to get insights in one place.",
    icon: HyperLink,
    image: Connections,
    classParent: " flex justify-center items-center "
  },
  {
    title: "invite team members & agencies",
    description:
      "Start a new workspace as an owner or join your team to collaborate and manage projects together.",
    icon: GroupAccount,
    image: Collaborators,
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

