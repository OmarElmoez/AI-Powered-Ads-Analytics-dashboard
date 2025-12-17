import { SidebarTrigger } from "@/components/ui/sidebar.tsx";
import { Separator } from "@/components/ui/separator.tsx";
import ToggleTheme from "@/components/ToggleTheme.tsx";
import BrandsDropdown from "@/features/chat/components/header/BrandsDropdown";
import PlatformSelect from "@/features/chat/components/header/PlatformSelect";
import DateRanges from "@/features/chat/components/header/DateRanges";

const Header = () => {
  return (
    <header
      className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 z-50">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mr-2 data-[orientation=vertical]:h-4"
        />
        <BrandsDropdown />
        <PlatformSelect />
      </div>
      <div className="flex items-center gap-2 ">
        <DateRanges />
        <ToggleTheme />
      </div>

    </header>
  )
}

export default Header