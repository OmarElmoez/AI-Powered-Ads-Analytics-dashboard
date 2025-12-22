import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuAction, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import { MoreHorizontal, Trash2 } from "lucide-react"
import { Link } from "react-router-dom"

const ChatHistory = () => {
    const { state , isMobileSidebar} = useSidebar();
    return (
        <SidebarGroup className={cn("p-0 pb-2", !isMobileSidebar ? state === "expanded" ? "block " : "hidden" : "block")}>
            <SidebarGroupLabel className="text-xs text-muted-foreground">Your Chats</SidebarGroupLabel>
            <SidebarMenu className="pr-3">
                {["How are my ads performing?", "What's my daily spend?", "What's my click-through rate?", "What's the ACOS for Ad B?", "What's my CPA this week?", ...Array(15)].map((item, i) => (
                    <SidebarMenuItem key={i}>
                        <SidebarMenuButton asChild >
                            <Link to="/#">
                                <span className=" text-black dark:text-white text-[13px]">{i < 5 ? item : "Lorem ipsum dolor siti"} </span>
                            </Link>
                        </SidebarMenuButton>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <SidebarMenuAction className="mr-1" showOnHover>
                                    <MoreHorizontal />
                                    <span className="sr-only">More</span>
                                </SidebarMenuAction>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent
                                className="w-48 rounded-lg">
                                <DropdownMenuItem className="p-2">
                                    <Trash2 className="text-muted-foreground" />
                                    <span>Delete Chat</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>

                        </DropdownMenu>

                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarGroup>
    )
}

export default ChatHistory



// side={isMobile ? "bottom" : "right"}
// align={isMobile ? "end" : "start"}