import {
  Cast,
  ChevronsUpDown,
  LogOut,
} from "lucide-react"

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Link } from "react-router-dom"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "./ui/sidebar"
import { LINK_SETTINGS_SIDEBAR_MEMBER, LINK_SETTINGS_SIDEBAR_OWNER } from "@/constants"
import { useAuthStore } from "@/features/auth/store"





  export function NavUser() {
    const getInitials = (firstName?: string, lastName?: string) => {
      const first = firstName?.trim()?.[0] ?? '';
      const last = lastName?.trim()?.[0] ?? '';
      return (first + last).toUpperCase();
    };
    const { isMobile } = useSidebar()
    const { clearTokens, user } = useAuthStore();

    const handleSignOut = async () => {
      clearTokens();
      window.location.href = "/auth";
    }
    const AVAILABLE_lINKS = user?.role === "Member" ? LINK_SETTINGS_SIDEBAR_MEMBER : user?.role === "Owner" ? LINK_SETTINGS_SIDEBAR_OWNER : []
    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton
                size="lg"
                className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              >
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarFallback className="rounded-lg">{getInitials(user?.firstName, user?.lastName)}</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{user?.firstName} {user?.lastName}</span>
                  <span className="truncate text-xs">{user?.email}</span>
                </div>
                <ChevronsUpDown className="ml-auto size-4" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
              side={isMobile ? "bottom" : "right"}
              align="end"
              sideOffset={4}
            >
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarFallback className="rounded-lg">{getInitials(user?.firstName, user?.lastName)}</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{user?.firstName} {user?.lastName}</span>
                    <span className="truncate text-xs">{user?.email}</span>
                  </div>
                </div>
              </DropdownMenuLabel>

              <DropdownMenuSeparator />

              <DropdownMenuGroup>

                {AVAILABLE_lINKS.map((item) => (
                  <Link to={item.to} key={item.name}>
                    <DropdownMenuItem>
                      {item?.icon}
                      {item?.name}
                    </DropdownMenuItem>
                  </Link>
                ))}

                <Link to="/settings/connections">
                  <DropdownMenuItem>
                    <Cast />
                    Connections
                  </DropdownMenuItem>
                </Link>

              </DropdownMenuGroup>

              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleSignOut}>

                <LogOut />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    )
  }
