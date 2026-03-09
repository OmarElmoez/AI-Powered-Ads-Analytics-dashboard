import { SquarePen } from "lucide-react"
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

import { Link, useMatch } from "react-router-dom";
import { type ComponentProps, useEffect } from "react";
import { cn } from "@/lib/utils";
import ChatHistory from "@/features/chat/components/ChatHistory";
import { LINK_SETTINGS_SIDEBAR_AGENCY, LINK_SETTINGS_SIDEBAR_MEMBER, LINK_SETTINGS_SIDEBAR_OWNER } from "@/constants";
import { useAuthStore } from "@/features/auth/store";
import { useGetBrands } from "@/features/brands/hooks"
import { HeaderSidebar } from "./HeaderSidebar";



export function AppSidebar({ ...props }: ComponentProps<typeof Sidebar>) {
  const { state, isMobile, open, setOpen, setOpenMobile } = useSidebar();
  const { user } = useAuthStore();
  const isMatch = useMatch("/");
  const AVAILABLE_lINKS = user?.organization_type === "Brand" ? user?.role === "Member" ? LINK_SETTINGS_SIDEBAR_MEMBER : LINK_SETTINGS_SIDEBAR_OWNER : LINK_SETTINGS_SIDEBAR_AGENCY
  const { brands } = useGetBrands();
  const isNotBrands = user?.organization_type === "Agency" && (!brands || brands?.filter((item) => item?.status === "Active")?.length === 0);
  const isShowen = user?.organization_type === "Brand" || (user?.organization_type === "Agency" && brands && brands?.filter((item) => item?.status === "Active")?.length > 0);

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
          <HeaderSidebar />
          {isShowen &&
            <SidebarMenuButton tooltip="New Chat" asChild className="mt-5">
              <Link to="/">
                <SquarePen size={18} />
                <span>New Chat</span>
              </Link>
            </SidebarMenuButton>
          }
        </SidebarHeader>
        <SidebarContent className={cn("mt-2 scrollbar_small border-b",
          !isMobile ? state === "expanded" ? "pl-3 block" : "hidden" : "pl-3 block")}>

          {isShowen && <ChatHistory />}

          {isNotBrands &&
            <div className="w-full min-h-[150px] flex flex-col justify-center items-center">
              <h4>No Chats Found Yet</h4>
              <p className="text-center text-sm pr-2 mt-2">Create your first brand to start receiving chats.</p>
            </div>}



        </SidebarContent>

        <SidebarFooter className="mt-auto">
          <NavUser />
        </SidebarFooter>

      </Sidebar>
    )

  return (
    <Sidebar collapsible="icon" {...props} >

      <SidebarHeader className="mt-2">
        <HeaderSidebar />
      </SidebarHeader>


      <SidebarContent>
        <SidebarMenu className={cn("items-center", !isMobile ? state === "expanded" ? "px-2" : "" : "px-2")}>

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






