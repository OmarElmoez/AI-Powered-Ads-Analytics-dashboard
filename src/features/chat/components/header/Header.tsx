import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar.tsx";
import { Separator } from "@/components/ui/separator.tsx";
import ToggleTheme from "@/components/ToggleTheme.tsx";
import BrandsDropdown from "@/features/chat/components/header/BrandsDropdown";
import PlatformSelect from "@/features/chat/components/header/PlatformSelect";
import DateRanges from "@/features/chat/components/header/DateRanges";
import { Link, useMatch } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useAuthStore } from "@/features/auth/store";
import { cn } from "@/lib/utils";
import { useScrollNavbar } from "../../hooks/useScrollNavbar";

const Header = () => {
  const isMatch = useMatch("/");
  const { user } = useAuthStore()
  const { isMobileSidebar, state } = useSidebar();
  const {show , isFixed} = useScrollNavbar();

 


  if (isMatch)
    return (
      <header className={cn("transition-transform duration-300",
        !isMobileSidebar && isFixed ? state === "collapsed" ? "fixed w-[calc(100%-var(--sidebar-width-icon))]" : "fixed w-[calc(100%-var(--sidebar-width))]" : "w-full",
        show ? "translate-y-0" : "-translate-y-[200%]",
      )}>
        <div
          className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            {user?.organization_type !== 'Brand' && <BrandsDropdown />}
            <PlatformSelect />
          </div>

          <div className="flex items-center gap-2 ">
            <DateRanges />
            <ToggleTheme />
          </div>

        </div>
      </header>
    )

  return (
    <div className="flex items-center justify-between gap-4 px-4">

      <div className="flex items-center gap-2">

        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mr-2 data-[orientation=vertical]:h-4"
        />

        <Link to="/">
          <Button variant="link" className="text-muted-foreground px-0!">
            <ArrowLeft />
            Back To Chat
          </Button>
        </Link>

      </div>


      <ToggleTheme />

    </div>
  )
}

export default Header