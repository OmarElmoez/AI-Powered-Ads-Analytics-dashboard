import { SquarePen } from "lucide-react"
import NavUser from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import LogoCollabse from '@/assets/collapse-logo.svg?react'
import DarkLogo from "@/assets/collapse-dark-logo.svg?react"
import { Link, useMatch } from "react-router-dom";
import { type ComponentProps, useEffect } from "react";
import { cn } from "@/lib/utils";
import ChatHistory from "@/features/chat/components/ChatHistory";
import { LINK_SETTINGS_SIDEBAR_MEMBER, LINK_SETTINGS_SIDEBAR_OWNER } from "@/constants";
import { useAuthStore } from "@/features/auth/store";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip.tsx";
import { useTheme } from "@/providers/Theme.tsx";

export function AppSidebar({ ...props }: ComponentProps<typeof Sidebar>) {
  const { state, isMobile, toggleSidebar, open, setOpen, setOpenMobile } = useSidebar();
  const { user } = useAuthStore();
  const { theme } = useTheme()
  const isMatch = useMatch("/");

  const AVAILABLE_lINKS = user?.role === "Member" ? LINK_SETTINGS_SIDEBAR_MEMBER : user?.role === "Owner" ? LINK_SETTINGS_SIDEBAR_OWNER : [];
  useEffect(() => {
    if (isMobile && !open) {
      setOpen(false)
      setOpenMobile(false)
    }
  }, [isMobile, open, setOpen, setOpenMobile])
  if (isMatch)
    return (
      <Sidebar collapsible="icon" {...props} >

        <SidebarHeader className="mt-2">
          <div className="flex items-center justify-between gap-2">
            {/* ========= Desktop ========= */}
            {open && <Link to="/">
              {theme === 'dark' ? <DarkLogo className="shrink-0" /> : <LogoCollabse className="shrink-0" />}
            </Link>}
            {!open &&
              <TooltipProvider delayDuration={200}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      className="rounded-md hover:bg-muted transition hover:cursor-e-resize"
                      aria-label="Open sidebar"
                      onClick={toggleSidebar}
                    >
                      {theme === 'dark' ? <DarkLogo className="shrink-0" /> : <LogoCollabse className="shrink-0" />}
                    </button>
                  </TooltipTrigger>

                  <TooltipContent side="bottom">
                    Open sidebar
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>}
            {open && <TooltipProvider delayDuration={200}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className="rounded-md hover:bg-muted transition hover:cursor-w-resize"
                    aria-label="Close sidebar"
                  >
                    <SidebarTrigger className="-ml-1" />
                  </button>
                </TooltipTrigger>

                <TooltipContent side="bottom">
                  Close sidebar
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>}
          </div>

          <SidebarMenuButton tooltip="New Chat" asChild className="mt-5">
            <Link to="/">
              <SquarePen size={18} />
              <span>New Chat</span>
            </Link>
          </SidebarMenuButton>

        </SidebarHeader>

        <SidebarContent className={cn("mt-2 scrollbar_small border-b",
          !isMobile ? state === "expanded" ? "pl-3 block" : "hidden" : "pl-3 block")}>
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

        <div className="flex items-center justify-between gap-2">
          {/* ========= Desktop ========= */}
          {
            open &&
            <Link to="/">
              {theme === 'dark' ? <DarkLogo className="shrink-0" /> : <LogoCollabse className="shrink-0" />}
            </Link>
          }

          {
            !open &&
            <TooltipProvider delayDuration={200}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className="rounded-md hover:bg-muted transition hover:cursor-e-resize"
                    aria-label="Open sidebar"
                    onClick={toggleSidebar}
                  >
                    {theme === 'dark' ? <DarkLogo className="shrink-0" /> : <LogoCollabse className="shrink-0" />}
                  </button>
                </TooltipTrigger>

                <TooltipContent side="bottom">
                  Open sidebar
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          }

          {
            open &&
            <TooltipProvider delayDuration={200}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className="rounded-md hover:bg-muted transition hover:cursor-w-resize"
                    aria-label="Close sidebar"
                  >
                    <SidebarTrigger className="-ml-1" />
                  </button>
                </TooltipTrigger>

                <TooltipContent side="bottom">
                  Close sidebar
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          }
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

      <SidebarFooter className="mt-auto">
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  )
}






