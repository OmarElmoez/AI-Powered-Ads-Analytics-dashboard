import { Message, MessageContent } from "@/components/ui/shadcn-io/ai/message"
import { Response } from "@/components/ui/shadcn-io/ai/response"
import {  AnimationResponse, ThinkingAnimationResponse } from "../AnimationResponse";
import { useGetConversitions } from "../../hooks/useChat";
import LogoCollapse from '@/assets/collapse-logo.svg'
import { useEffect } from "react";
import ChartChat from "./ChartChat";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useChatStore } from "../../store/chat";
import { useAuthStore } from "@/features/auth/store";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/components/nav-user";
import FaildLoadData from "@/components/shared/FaildLoadData";
import ActionChatQuestion from "./ActionChatQuestion";
import ActionsChatResponse from "./ActionsChatResponse";
import { hydrateConversationTurns } from "../../utils/conversation";
import type { TMessages } from "../../hooks/useChat";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";

type ResponseChatProps = {
  retryMessage?: (message: TMessages) => void | Promise<void>;
};

const ResponseChat = ({ retryMessage }: ResponseChatProps) => {

  const currentConversation = useChatStore((s) => s.currentConversation);
  const setMessages = useChatStore((s) => s.setMessages);
  const setCurrentConversation = useChatStore((s) => s.setCurrentConversation)
  const { user } = useAuthStore();

  const {
    conversition,
    isLoadingConversition,
    isErrorConversition,
    errorConversition,
    refetchConversition
  } = useGetConversitions();

  useEffect(() => {
    if (!conversition?.messages || isLoadingConversition) return;
    setCurrentConversation({
      label: conversition?.label,
    });
    setMessages(hydrateConversationTurns(conversition.messages));

  }, [conversition, isLoadingConversition, setCurrentConversation, setMessages]);

  if (isLoadingConversition)
    return (
      <div className="flex flex-col gap-4 min-h-[80vh]  pt-6 w-full  overflow-y-auto pb-56">
        {[...Array(4)].map((_, index) => (
          <Skeleton key={index} className={cn(index % 2 === 0 ? "w-[50%] h-12 ml-auto" : "w-[50%] h-50 mr-auto", " bg-gray-200 dark:bg-gray-800")} />
        ))}
      </div>
    )

  if (isErrorConversition) return <FaildLoadData refetch={refetchConversition} text={errorConversition?.message} />
  return (
    <div className="flex flex-col gap-4 min-h-[80vh]  pt-0 w-full  pb-56">
      {currentConversation?.messages?.map((item, index) => (
        <div key={item.turnId ?? item.id}>
          <div className="flex flex-col">
            <Message from="user">
              <Avatar className="h-10 w-10 rounded-full">
                <AvatarImage src={user?.image} alt={user?.firstName} />
                <AvatarFallback
                  className="rounded-full">
                  {getInitials(user?.firstName,
                    user?.lastName) || "BR"}
                </AvatarFallback>
              </Avatar>
              <MessageContent>
                {item?.user}
              </MessageContent>
            </Message>
            <ActionChatQuestion item={item?.user} />
          </div>

          {(item?.ai?.length > 0 || item?.useTool || item?.isLoading) && (
            <Message from="assistant" className="relative items-start">
              <div
                className="flex flex-col"
                id={`pdf-message-${index}`}
              >
                {item?.ai?.map((item, idx) => {
                  if (item?.text !== null)
                    return (
                      <Response key={item.id}>
                        {item.text}
                      </Response>
                    );

                  if (item?.chart !== null)
                    return (
                      <ChartChat key={item.id} chart={item?.chart} id={`index-chart-${index}-${idx}`} />
                    )
                })}

                {item?.useTool && <ThinkingAnimationResponse text={item?.messageTool} />}
                {item?.isLoading && <AnimationResponse />}
                {item?.error && (
                  <div className="mt-3 max-w-3xl rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-foreground">
                    <p className="font-medium text-destructive">
                      The response stopped before finishing.
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      {item.error}
                    </p>
                    {retryMessage && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="mt-3 gap-2"
                        onClick={() => retryMessage(item)}
                      >
                        <RotateCcw className="size-4" />
                        Retry
                      </Button>
                    )}
                  </div>
                )}
                {!item?.error && !item?.isLoading && item?.isFinished &&
                  <ActionsChatResponse item={item} index={index} />
                }
              </div>
              <img src={LogoCollapse} alt="AI" />
            </Message>
          )}

        </div>
      ))}

    </div>
  )
}

export default ResponseChat
