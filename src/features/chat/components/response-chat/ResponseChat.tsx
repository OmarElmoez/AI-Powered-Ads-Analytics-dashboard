import { Message, MessageContent } from "@/components/ui/shadcn-io/ai/message"
import { Response } from "@/components/ui/shadcn-io/ai/response"
import { AnimationResponse, ThinkingAnimationResponse } from "../AnimationResponse";
import { useGetConversitions, type TMessages } from "../../hooks/useChat";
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

const ResponseChat = () => {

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
    const result: TMessages[] = [];
    let current: TMessages | null = null;
    setCurrentConversation({
      label: conversition?.label,
    });
    for (let i = 0; i < conversition.messages.length; i++) {
      const msg = conversition.messages[i];

      if (msg.role === "user") {
        if (current) {
          current.isFinished = true;
          result.push(current);
        }

        current = {
          id: crypto.randomUUID(),
          user: msg.content,
          ai: [],
          isLoading: false,
          useTool: false,
          isFinished: false,
          messageTool: "",
        };
        continue;
      }


      if (msg.role === "assistant" && current) {
        current.ai.push({
          id: crypto.randomUUID(),
          text: "content" in msg ? msg.content : null,
          chart: "chart" in msg ? msg.chart : null,
        });

        const nextMsg = conversition.messages[i + 1];
        if (!nextMsg || nextMsg.role === "user") {
          current.isFinished = true;
          result.push(current);
          current = null;
        }
      }
    }

    setMessages(result);

  }, [conversition]);

  console.log(currentConversation)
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
        <div key={item.id}>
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
              {!item?.isLoading && item?.isFinished &&
                <ActionsChatResponse item={item} index={index} />
              }
            </div>
            <img src={LogoCollapse} alt="AI" />
          </Message>

        </div>
      ))}

    </div>
  )
}

export default ResponseChat