import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar.tsx";
import ToggleTheme from "@/components/ToggleTheme.tsx";
import BrandsDropdown from "@/features/chat/components/header/BrandsDropdown";
import PlatformSelect from "@/features/chat/components/header/PlatformSelect";
import { Link, useMatch, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useAuthStore } from "@/features/auth/store";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip.tsx";
import ShareChat from "./ShareChat";
import MetricsCards from "../Metrics/MetricsCards";
import { useScrollNavbar } from "../../hooks/useScrollNavbar";
import DateRanges from "../date-ranges/DateRanges";
import { useGetBrands } from "@/features/brands/hooks";



const ToolipOpenSidebar = () => {
  const { setOpen } = useSidebar();
  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <SidebarTrigger className="-ml-1 hover:cursor-e-resize" aria-label="Open sidebar" onClick={() => setOpen(true)} />
        </TooltipTrigger>

        <TooltipContent side="bottom">
          Open sidebar
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}


const Header = () => {
  const isMatch = useMatch("/");
  const { user } = useAuthStore()
  const { isMobile } = useSidebar();
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");
  const { show, isFixed } = useScrollNavbar();
  const { brands } = useGetBrands();


  const positionHeader = () => {
    if (!chatId) return ""
    if (show) return "translate-y-0";
    return "-translate-y-[200%]"
  }

  if (isMatch)
    return (

      <header className={cn(
        "flex flex-col gap-3 bg-background transition-transform duration-100  pt-2 w-full",
        isFixed && chatId && "sticky top-0",
        chatId && "z-10",
        positionHeader()
      )}>
        <nav className="flex justify-between items-start gap-2 px-4">

          <div className="flex items-center gap-2">
            {isMobile && <ToolipOpenSidebar />}
            {user?.organization_type === 'Agency' && <BrandsDropdown />}
            <PlatformSelect />
          </div>

          <div
            className={cn(
              "transition-transform  duration-300 w-full max-w-4xl",
              chatId
                ? "translate-y-0 opacity-0 xl:opacity-100 max-h-0 xl:max-h-fit"
                : "overflow-hidden max-w-0 max-h-0 translate-y-6 opacity-100 pointer-events-none"
            )}
          >
            <MetricsCards />
          </div>

          <div className="flex items-center gap-2 ">

            {(user?.organization_type === "Agency" && !brands?.length) ? "" : <DateRanges />}
            {chatId && <ShareChat />}
            <ToggleTheme />
          </div>
        </nav>

        <div className={cn("max-w-5xl mx-auto w-full px-4",
          chatId && "xl:hidden")}
        >
          <MetricsCards />
        </div>

      </header>
    )

  return (
    <div className="flex items-center justify-between gap-4 px-4">

      <div className="flex items-center gap-2">

        {isMobile &&
          <ToolipOpenSidebar />
        }

        <Link to="/">
          <Button variant="link" className="text-muted-foreground px-0!">
            <ArrowLeft />
            Back to Chat
          </Button>
        </Link>

      </div>


      <ToggleTheme />

    </div>
  )
}

export default Header