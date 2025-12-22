import { Cast, CreditCard, Handshake } from "lucide-react";


export const FAKE_DATA_SIDEBAR = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  }
}



export const LINK_SETTINGS_SIDEBAR = [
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