import { useTheme } from "@/providers/Theme";
import { SidebarTrigger, useSidebar } from "./ui/sidebar";
import { Link } from "react-router-dom";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip.tsx";
import LogoCollabse from '@/assets/collapse-logo.svg?react'
import DarkLogo from "@/assets/collapse-dark-logo.svg?react"

export const HeaderSidebar = () => {
    const { open, toggleSidebar } = useSidebar();
    const { theme } = useTheme()
    return (
        <div className="flex items-center justify-between gap-2 pl-0.5">
            {open && <Link to="/">
                {theme === 'dark' ? <DarkLogo className="shrink-0" /> : <LogoCollabse className="shrink-0" />}
            </Link>}
            {
                !open && <TooltipProvider delayDuration={200}>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <button
                                className="rounded-md hover:bg-muted transition hover:cursor-e-resize"
                                aria-label="Open sidebar"
                                onClick={toggleSidebar}
                            >
                                {theme === 'dark' ? <DarkLogo className="shrink-0" /> : <LogoCollabse className="shrink-0" />}
                            </button>
                        </TooltipTrigger>

                        <TooltipContent side="bottom">
                            Open sidebar
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            }
            {
                open && <TooltipProvider delayDuration={200}>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <button
                                className="rounded-md hover:bg-muted transition hover:cursor-w-resize"
                                aria-label="Close sidebar"
                            >
                                <SidebarTrigger className="-ml-1" />
                            </button>
                        </TooltipTrigger>

                        <TooltipContent side="bottom">
                            Close sidebar
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            }
        </div>
    )
}