import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuAction, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import { MoreHorizontal, Trash2 } from "lucide-react"
import { Link } from "react-router-dom"
import { useChatHistory } from "../hooks/useChat"
import { Skeleton } from "@/components/ui/skeleton"

const ChatHistory = () => {
    const { chatHistory, isLoadingChatHistory } = useChatHistory();
    if (isLoadingChatHistory) return (
        <SidebarGroup className={cn("p-0 pb-2")}>
            <SidebarGroupLabel className="text-xs text-muted-foreground">Your Chats</SidebarGroupLabel>
            <SidebarMenu className="pr-3 mt-6">
                {[...Array(15)].map((item) => (
                    <Skeleton className="w-full h-8 bg-gray-200 dark:bg-gray-800 mt-1"/>
                ))}
            </SidebarMenu>
        </SidebarGroup>
    )
    return (
        <SidebarGroup className={cn("p-0 pb-2")}>
            <SidebarGroupLabel className="text-xs text-muted-foreground">Your Chats</SidebarGroupLabel>
            <SidebarMenu className="pr-3">
                {chatHistory &&chatHistory?.length > 1 ? chatHistory?.map((item, i) => (
                    <SidebarMenuItem key={i}>
                        <SidebarMenuButton asChild >
                            <Link to="/#">
                                <span className=" text-black dark:text-white text-[13px]">{item?.label}</span>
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
                )): <div className="bg-red-500">h</div>}
            </SidebarMenu>
        </SidebarGroup>
    )
}

export default ChatHistory



// side={isMobile ? "bottom" : "right"}
// align={isMobile ? "end" : "start"}