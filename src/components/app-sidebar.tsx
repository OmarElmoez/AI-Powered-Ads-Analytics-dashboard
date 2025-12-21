import {SquarePen} from "lucide-react"

import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar"
import LogoCollabse from '@/assets/collapse-logo.svg'
import { Link } from "react-router-dom";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import ChatHistory from "@/features/chat/components/ChatHistory";

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  }
}

export function AppSidebar({ ...props }: ComponentProps<typeof Sidebar>) {
  const { state, isMobileSidebar } = useSidebar();
  return (
    <Sidebar collapsible="icon" {...props} >

      <SidebarHeader className="mt-2">

        <SidebarMenuButton size="lg">
          <img src={LogoCollabse} alt="logo" className="-translate-x-0.5"/>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-medium">AdsGuru Markting Agency</span>
            <span className="truncate text-xs">Agency</span>
          </div>
        </SidebarMenuButton>

        <SidebarMenuButton tooltip="New Chat" asChild>
          <Link to="/">
            <SquarePen size={18} />
            <span>New Chat</span>
          </Link>
        </SidebarMenuButton>

      </SidebarHeader>

      <SidebarContent className={cn("mt-4 scrollbar_small border-b", !isMobileSidebar ? state === "expanded" ? "pl-3 " : "" : "pl-3")}>
        <ChatHistory />
      </SidebarContent>

      <SidebarFooter className="mt-auto">
        <NavUser user={data.user} />
      </SidebarFooter>

    </Sidebar>
  )
}






