import { Camera, ChevronsUpDown, LogOut, } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage, } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Link, useNavigate } from "react-router-dom"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "./ui/sidebar"
import { LINK_SETTINGS_SIDEBAR_AGENCY, LINK_SETTINGS_SIDEBAR_MEMBER, LINK_SETTINGS_SIDEBAR_OWNER } from "@/constants"
import { useAuthStore } from "@/features/auth/store"
import { Badge } from "@/components/ui/badge.tsx";
import { Input } from "@/components/ui/input.tsx";
import { type ChangeEvent, useRef, useState } from "react";
import { getCurrentUser, updateUserProfile } from "@/features/auth/services";
import { isApiError } from "@/lib/api-helper.ts";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import { toast } from "sonner";
import { usePostHog } from "@posthog/react"

export const getInitials = (firstName?: string, lastName?: string) => {
  const first = firstName?.trim()?.[0] ?? '';
  const last = lastName?.trim()?.[0] ?? '';
  return (first + last).toUpperCase();
};

const NavUser = () => {
  const { isMobile } = useSidebar()
  const navigate = useNavigate()
  const { clearTokens, user } = useAuthStore();
  const [isUploading, setIsUploading] = useState(false)
  const posthog = usePostHog()

  const handleSignOut = async () => {
    clearTokens();
    posthog.reset()
    navigate('/auth/sign-in', { replace: true });
  }
  const AVAILABLE_lINKS = user?.organization_type === "Brand" ? user?.role === "Member" ? LINK_SETTINGS_SIDEBAR_MEMBER : LINK_SETTINGS_SIDEBAR_OWNER : LINK_SETTINGS_SIDEBAR_AGENCY

  const imgRef = useRef<HTMLInputElement | null>(null);

  const handleImageClick = () => {
    imgRef.current?.click();
  };

  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setIsUploading(true)
      const res = await updateUserProfile({ data: { image: file } })
      if (isApiError(res)) {
        setIsUploading(false)
        toast.error(res.message)
        return;
      }
      const user = await getCurrentUser()
      useAuthStore.getState().setUser(user)
      setIsUploading(false)
    }
  };

  const organization = user?.organization_type === "Brand" ? "brand" : "agency"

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
                <AvatarImage src={user?.image} alt={user?.firstName} />
                <AvatarFallback className="rounded-lg">{getInitials(user?.firstName, user?.lastName)}</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user?.firstName} {user?.lastName} - {user?.role}</span>
                <span className="truncate text-xs">{user?.email}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-max rounded-lg "
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage src={(user && user[organization] && user[organization]?.logo) || ""} alt={(user && user[organization] && user[organization]?.name) || ""} />
                  <AvatarFallback className="rounded-lg">{getInitials((user && user[organization]?.name) || "")}</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{user && user[organization]?.name}</span>
                  <span className="truncate text-xs">{user?.organization_type}</span>
                </div>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>

              {AVAILABLE_lINKS.map((item) => (
                <Link to={item.to} key={item?.name}>
                  <DropdownMenuItem>
                    {item?.icon}
                    {item?.name}
                  </DropdownMenuItem>
                </Link>
              ))}

            </DropdownMenuGroup>

            <DropdownMenuSeparator />
            <div className="flex items-center justify-between gap-2">
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                  <div className="relative inline-block group cursor-pointer" onClick={handleImageClick}>
                    <Input type="file" accept="image/*" className="hidden" id="user-image" ref={imgRef}
                      onChange={handleImageChange} />
                    <Avatar className="h-8 w-8 rounded-lg">
                      {isUploading ? <div className="w-full h-full flex items-center justify-center"><LoadingSpinner size={10} /></div> : (
                        <>
                          <AvatarImage src={user?.image} alt={user?.firstName} />
                          <AvatarFallback className="rounded-lg">{getInitials(user?.firstName,
                            user?.lastName)}</AvatarFallback>
                        </>
                      )}
                    </Avatar>
                    <div
                      className="absolute inset-0 flex items-end justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                      <Camera className="mb-1 h-4 w-4 text-white" />
                    </div>
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-medium">{user?.firstName} {user?.lastName}</span>
                      <Badge
                        variant="secondary"
                        className="text-accent bg-accent-foreground"
                      >
                        {user?.organization_type} {user?.role}
                      </Badge>
                    </div>
                    <span className="truncate text-xs">{user?.email}</span>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer">
                <LogOut />
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

export default NavUser
