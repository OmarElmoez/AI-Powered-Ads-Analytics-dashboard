import { LogOut, Settings, SquarePen } from "lucide-react"
import NavUser from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar"
import LogoCollabse from '@/assets/collapse-logo.svg?react'
import Logo from '@/assets/logo-atmk.svg?react'
import { Link, useMatch } from "react-router-dom";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import ChatHistory from "@/features/chat/components/ChatHistory";
import { LINK_SETTINGS_SIDEBAR_MEMBER, LINK_SETTINGS_SIDEBAR_OWNER } from "@/constants";
import { Button } from "./ui/button";
import { useAuthStore } from "@/features/auth/store";

export function AppSidebar({ ...props }: ComponentProps<typeof Sidebar>) {
  const { state, isMobileSidebar } = useSidebar();
  const { clearTokens, user } = useAuthStore();
  const isMatch = useMatch("/");
  const handleLogout = async () => {
    clearTokens();
    window.location.href = "/auth/sign-in";
  }

  const AVAILABLE_lINKS = user?.role === "Member" ? LINK_SETTINGS_SIDEBAR_MEMBER : user?.role === "Owner" ? LINK_SETTINGS_SIDEBAR_OWNER : [];

  if (isMatch)
    return (
      <Sidebar collapsible="icon" {...props} >

        <SidebarHeader className="mt-2 items-center">
          {state === 'collapsed' && <LogoCollabse/>}
          {state === 'expanded' && <Logo color="black"/>}

          {/*<SidebarMenuButton size="lg" className="pl-0!">*/}
            {/*<div className="grid flex-1 text-left text-sm leading-tight">*/}
            {/*  <span className="truncate font-medium">AdsGuru Markting Agency</span>*/}
            {/*  <span className="truncate text-xs">{user?.organization_type}</span>*/}
            {/*</div>*/}
          {/*</SidebarMenuButton>*/}

          <SidebarMenuButton tooltip="New Chat" asChild className="mt-5">
            <Link to="/">
              <SquarePen size={18} />
              <span>New Chat</span>
            </Link>
          </SidebarMenuButton>

        </SidebarHeader>

        <SidebarContent className={cn("mt-2 scrollbar_small border-b", !isMobileSidebar ? state === "expanded" ? "pl-3 block" : "hidden" : "pl-3 block")}>
          <ChatHistory />
        </SidebarContent>

        <SidebarFooter className="mt-auto">
          <NavUser />
        </SidebarFooter>

      </Sidebar>
    )

  return (
    <Sidebar collapsible="icon" {...props} >

      <SidebarHeader className="mt-2">

        <div className="flex items-center gap-3.5 border-b border-border-input-sidebar pb-5 text">
          <div className="bg-primary rounded-full w-9 h-9 flex items-center justify-center shrink-0">
            <Settings size={20} className="text-main-heading" color='white' />
          </div>
          {state !== "collapsed" && <span className="text-main-heading text-xl font-medium">Settings</span>}
        </div>

      </SidebarHeader>


      <SidebarContent>
        <SidebarMenu className="items-center">

          {
            AVAILABLE_lINKS.map((item) => (
              <SidebarMenuButton key={item.name} tooltip={item.name} asChild className="mt-5">
                <Link to={item.to}>
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              </SidebarMenuButton>
            ))
          }

        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <Button variant={"ghost"} className="w-fit" onClick={handleLogout}>
          <LogOut />
          {state !== "collapsed" && "Logout"}
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}






