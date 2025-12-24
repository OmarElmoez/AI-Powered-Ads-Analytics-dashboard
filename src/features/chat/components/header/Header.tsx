import { SidebarTrigger } from "@/components/ui/sidebar.tsx";
import { Separator } from "@/components/ui/separator.tsx";
import ToggleTheme from "@/components/ToggleTheme.tsx";
import BrandsDropdown from "@/features/chat/components/header/BrandsDropdown";
import PlatformSelect from "@/features/chat/components/header/PlatformSelect";
import DateRanges from "@/features/chat/components/header/DateRanges";
import { Link, useMatch } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useAuthStore } from "@/features/auth/store";

const Header = () => {
  const isMatch = useMatch("/");
  const {user} = useAuthStore()
  
  if (isMatch)
    return (
      <header
        className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          {user?.organization_type !== 'Brand' && <BrandsDropdown/>}
          <PlatformSelect />
        </div>
        <div className="flex items-center gap-2 ">
          <DateRanges />
          <ToggleTheme />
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