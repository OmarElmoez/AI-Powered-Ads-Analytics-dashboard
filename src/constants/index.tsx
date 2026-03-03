import { Cast, CreditCard, Handshake } from "lucide-react";
import { Hexagon, UsersRound} from "lucide-react"

export const LINK_SETTINGS_SIDEBAR_OWNER = [
  {
    name: "Collaborations",
    to: "/settings/collaborations",
    icon: <Handshake />
  },
  {
    name: "Billing",
    to: "/settings/billing",
    icon: <CreditCard />
  },
  {
    name: "Data Sources",
    to: "/settings/data-sources",
    icon: <Cast />,
    
  },
]

export const LINK_SETTINGS_SIDEBAR_MEMBER = [
  {
    name: "Collaborations",
    to: "/settings/collaborations",
    icon: <Handshake />
  },
  {
    name: "Data Sources",
    to: "/settings/data-sources",
    icon: <Cast />
  },
]


export const LINK_SETTINGS_SIDEBAR_AGENCY = [

  {
    name: "Brands",
    to: "/settings/brands",
    icon: <Hexagon />
  },
  {
    name: "Agency Team",
    to: "/settings/agency-team",
    icon: <UsersRound />
  },
]
