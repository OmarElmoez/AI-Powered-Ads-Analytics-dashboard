import { Cast, CreditCard, Handshake, Hexagon } from "lucide-react";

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
    name: "Connections",
    to: "/settings/connections",
    icon: <Cast />
  },
]

export const LINK_SETTINGS_SIDEBAR_MEMBER = [
  {
    name: "Collaborations",
    to: "/settings/collaborations",
    icon: <Handshake />
  },
  {
    name: "Connections",
    to: "/settings/connections",
    icon: <Cast />
  },
]


export const LINK_SETTINGS_SIDEBAR_AGENCY = [
  {
    name: "Collaborations",
    to: "/settings/collaborations",
    icon: <Handshake />
  },
  {
    name: "Connections",
    to: "/settings/connections",
    icon: <Cast />
  },

  {
    name: "Brands",
    to: "/settings/brands",
    icon: <Hexagon />
  },
]
