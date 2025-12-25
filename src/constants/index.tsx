import { Cast, CreditCard, Handshake } from "lucide-react";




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