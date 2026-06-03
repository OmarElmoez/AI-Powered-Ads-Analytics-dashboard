import { useTheme } from "@/providers/Theme";
import { SidebarTrigger, useSidebar } from "./ui/sidebar";
import { Link } from "react-router-dom";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip.tsx";
import LogoCollabse from '@/assets/collapse-logo.svg?react'
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const HeaderSidebar = () => {
    const { open, toggleSidebar } = useSidebar();
    const { theme } = useTheme()
    const logoClass = cn("shrink-0", theme === 'dark' && "brightness-0 invert")
    return (
        <div className="flex items-center justify-between gap-2 pl-0.5">
            {open && <Link to="/" className="flex items-center gap-1.5">
                <LogoCollabse className={logoClass} />
                <Badge variant="secondary" className="text-xs px-2 py-0.5 h-5 rounded bg-white text-gray-700">Beta</Badge>
            </Link>}
            {
                !open && <TooltipProvider delayDuration={200}>
                    <Tooltip>
                        <TooltipTrigger asChild className="rounded-md hover:bg-muted transition hover:cursor-e-resize"
                            aria-label="Open sidebar"
                            onClick={toggleSidebar}>
                            <LogoCollabse className={logoClass} />
                        </TooltipTrigger>

                        <TooltipContent side="bottom">
                            Open Sidebar
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            }
            {
                open && <TooltipProvider delayDuration={200}>
                    <Tooltip>
                        <TooltipTrigger asChild
                            className="rounded-md hover:bg-muted transition hover:cursor-w-resize"
                            aria-label="Close sidebar"
                        >
                            <SidebarTrigger className="-ml-1" />
                        </TooltipTrigger>

                        <TooltipContent side="bottom">
                            Close Sidebar
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            }
        </div>
    )
}