import { Message, MessageContent } from "@/components/ui/shadcn-io/ai/message"
import { Response } from "@/components/ui/shadcn-io/ai/response"
import { Fragment } from "react/jsx-runtime";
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
import ActionsChat from "./ActionsChat";
import FaildLoadData from "@/components/shared/FaildLoadData";

const ResponseChat = () => {

  const messages = useChatStore((s) => s.messages);
  const setMessages = useChatStore((s) => s.setMessages);
  const { user } = useAuthStore();

  const { conversition, isLoadingConversition, isErrorConversition, errorConversition, refetchConversition } = useGetConversitions();

  useEffect(() => {
    if (!conversition?.messages || isLoadingConversition) return;
    const result: TMessages[] = [];
    let current: TMessages | null = null;

    for (let i = 0; i < conversition.messages.length; i++) {
      const msg = conversition.messages[i];

      if (msg.role === "user") {
        if (current) {
          current.isFinished = true;
          result.push(current);
        }

        current = {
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




  if (isLoadingConversition)
    return (
      <div className="flex flex-col gap-4 min-h-[80vh]  pt-6 w-full  overflow-y-auto pb-56">
        {[...Array(4)].map((_, index) => (
          <Skeleton key={crypto.randomUUID()} className={cn(index % 2 === 0 ? "w-[50%] h-12 ml-auto" : "w-[50%] h-50 mr-auto", " bg-gray-200 dark:bg-gray-800")} />
        ))}
      </div>
    )
  if (isErrorConversition) return <FaildLoadData refetch={refetchConversition} text={errorConversition?.message} />
  return (
    <div className="flex flex-col gap-4 min-h-[80vh]  pt-0 w-full  pb-56">
      {messages?.map((item, index) => (
        <Fragment key={crypto.randomUUID()}>

          <Message from="user">
            <Avatar className="h-8 w-8 rounded-full">

              <AvatarImage src={user?.image} alt={user?.firstName} />
              <AvatarFallback className="rounded-full">{getInitials(user?.firstName,
                user?.lastName) || "BR"}</AvatarFallback>
            </Avatar>
            <MessageContent>
              {item?.user}
            </MessageContent>
          </Message>

          <Message from="assistant" className="relative items-start">
            <div
              className="flex flex-col"
              id={`pdf-message-${index}`}
            >
              {item?.ai?.map((item, idx) => {
                if (item?.text !== null)
                  return (
                    <Response key={idx}>
                      {item.text}
                    </Response>
                  );

                if (item?.chart !== null)
                  return (
                    <ChartChat key={idx} chart={item?.chart} id={`index-chart-${index}-${idx}`} />
                  )
              })}

              {item?.useTool && <ThinkingAnimationResponse text={item?.messageTool} />}
              {item?.isLoading && <AnimationResponse />}
              {!item?.isLoading && item?.isFinished &&
                <ActionsChat item={item} index={index} />
              }
            </div>
            <img src={LogoCollapse} alt="AI" />
          </Message>

        </Fragment>
      ))}

    </div>
  )
}

export default ResponseChat