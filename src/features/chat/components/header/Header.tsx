import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar.tsx";
import ToggleTheme from "@/components/ToggleTheme.tsx";
import BrandsDropdown from "@/features/chat/components/header/BrandsDropdown";
import PlatformSelect from "@/features/chat/components/header/PlatformSelect";
import DateRanges from "@/features/chat/components/header/DateRanges";
import { Link, useMatch, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useAuthStore } from "@/features/auth/store";
import { cn } from "@/lib/utils";
import { useScrollNavbar } from "../../hooks/useScrollNavbar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip.tsx";

const Header = () => {
  const isMatch = useMatch("/");
  const { user } = useAuthStore()
  const { show } = useScrollNavbar();
  const { isMobile, state, setOpen } = useSidebar();
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");

  if (isMatch)
    return (

      <header className={cn(" transition-transform duration-300 z-50",
        !isMobile && chatId ? state === "collapsed" ? "w-[calc(100%-var(--sidebar-width-icon))]" : "w-[calc(100%-var(--sidebar-width))]" : "w-full",
        show ? "translate-y-0" : "-translate-y-[200%]",
        chatId && "fixed",
      )}>
        <div
          className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">

          <div className="flex items-center gap-2">
            {isMobile &&
              <TooltipProvider delayDuration={200}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      className="rounded-md hover:bg-muted transition"
                      aria-label="Close sidebar"
                      onClick={() => setOpen(true)}
                    >
                      <SidebarTrigger className="-ml-1 hover:cursor-e-resize" />
                    </button>
                  </TooltipTrigger>

                  <TooltipContent side="bottom">
                    Open sidebar
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            }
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

        {isMobile &&
          <TooltipProvider delayDuration={200}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  className="rounded-md hover:bg-muted transition"
                  aria-label="Close sidebar"
                  onClick={() => setOpen(true)}
                >
                  <SidebarTrigger className="-ml-1 hover:cursor-e-resize" />
                </button>
              </TooltipTrigger>

              <TooltipContent side="bottom">
                Open sidebar
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        }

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