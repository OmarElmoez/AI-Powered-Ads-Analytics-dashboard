import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuAction, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import { MoreHorizontal, Trash2 } from "lucide-react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { useChatHistory } from "../hooks/useChat"
import { Skeleton } from "@/components/ui/skeleton"
import { useChatStore } from "../store/chat"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteConversitions } from "../services/chat"
import { chatKeys } from "@/lib/query-keys"
import { useBrandStore } from "@/features/brands/store"

const ChatHistory = () => {
    const { chatHistory, isLoadingChatHistory } = useChatHistory();
    const selectBrand = useBrandStore((state)=>state?.selectBrand?.id);
    const [searchParams] = useSearchParams();
    const chatId = searchParams.get("chatId");
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const { setisNewConversition } = useChatStore();

    const handleUpdateStateChat = () => {
        setisNewConversition(false);
    }



    const deleteChatMutation = useMutation({
        mutationFn: deleteConversitions,
        onSuccess: (data) => {
            if (data?.threadId === chatId) {
                navigate("/")
            }
            queryClient.invalidateQueries({ queryKey: chatKeys.chatHistory(selectBrand) })

        },
        meta:{
            successMessage:"Delete chat successfully !"
        }
    });


    const handleDeleteChat = (threadId: string) => {
        deleteChatMutation.mutate(threadId)
    }


    if (isLoadingChatHistory) return (
        <SidebarGroup className={cn("p-0 pb-2")}>
            <SidebarGroupLabel className="text-xs text-muted-foreground">Your Chats</SidebarGroupLabel>
            <SidebarMenu className="pr-3 mt-6">
                {[...Array(15)].map((_, index) => (
                    <Skeleton key={index} className="w-full h-8 bg-gray-200 dark:bg-gray-800 mt-1" />
                ))}
            </SidebarMenu>
        </SidebarGroup>
    )
    return (
        <SidebarGroup className={cn("p-0 pb-2")}>
            <SidebarGroupLabel className="text-xs text-muted-foreground">Your Chats</SidebarGroupLabel>
            <SidebarMenu className="pr-3">
                {chatHistory && chatHistory?.length > 0 ? chatHistory?.map((item) => (
                    <SidebarMenuItem key={item.threadId}>
                        <SidebarMenuButton asChild >
                            <Link to={`/?chatId=${item?.threadId}`} onClick={handleUpdateStateChat}>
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
                                <DropdownMenuItem className="p-2" onClick={() => handleDeleteChat(item?.threadId)}>
                                    <Trash2 className="text-muted-foreground" />
                                    <span>Delete Chat</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>

                        </DropdownMenu>

                    </SidebarMenuItem>
                )) : <div className="h-full w-full min-h-[150px] flex justify-center items-center">Not Found Chats Yet</div>}
            </SidebarMenu>
        </SidebarGroup>
    )
}

export default ChatHistory