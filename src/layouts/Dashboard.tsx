import { AppSidebar } from "@/components/app-sidebar"
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger, } from "@/components/ui/sidebar"
import ToggleTheme from "@/components/ToggleTheme.tsx";
import ChatInput from "@/features/chat/components/ChatInput.tsx";
import MetricsCards from "@/features/chat/components/MetricsCards.tsx";
import Suggestions from "@/features/chat/components/suggestions/Suggestions";
import BrandsDropdown from "@/features/chat/components/header/BrandsDropdown";
import PlatformSelect from "@/features/chat/components/header/PlatformSelect";
import DateRange from "@/features/chat/components/header/DateRanges";

const DashboardLayout = () => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="pt-2">
        <header
          className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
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
            <DateRange/>
            <ToggleTheme />
          </div>

        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 w-full max-w-6xl mx-auto">
          <MetricsCards />
          <MetricsCards />
          <div className="mt-auto">
            <Suggestions />
            <ChatInput />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default DashboardLayout
