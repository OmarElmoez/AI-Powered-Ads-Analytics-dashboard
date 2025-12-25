import { Message, MessageAvatar, MessageContent } from "@/components/ui/shadcn-io/ai/message"
import { Response } from "@/components/ui/shadcn-io/ai/response"
import { Fragment } from "react/jsx-runtime";
import { AnimationResponse, ThinkingAnimationResponse } from "../AnimationResponse";
import { useGetConversitions, type TMessages } from "../../hooks/useChat";
import { Action, Actions } from "@/components/ui/shadcn-io/ai/actions.tsx";
import { Check, Copy, RefreshCcw, Share2, ThumbsDown, ThumbsUp } from "lucide-react";
import LogoCollapse from '@/assets/collapse-logo.svg'
import { useEffect, useState } from "react";
import ChartChat from "./ChartChat";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useChatStore } from "../../store/chat";


const ResponseChat = () => {

  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const messages = useChatStore((s) => s.messages);
  const setMessages = useChatStore((s) => s.setMessages);

  const handleCopy = async (ai: { text?: string | null | undefined, chart?: any }[], index: number) => {
    if (!ai) return
    let result = "";
    ai.map((item) => item?.text ? result += item?.text : "")
    await navigator.clipboard.writeText(result);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };


  const { conversition, isLoadingConversition } = useGetConversitions();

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

    // if (current) {
    //   current.isFinished = true;
    //   result.push(current);
    // }

    setMessages(result);

  }, [conversition]);


  if (isLoadingConversition)
    return (
      <div className="flex flex-col gap-4 min-h-[80vh]  pt-6 w-full  overflow-y-auto pb-56">
        {[...Array(4)].map((_, index) => (
          <Skeleton key={index} className={cn(index % 2 === 0 ? "w-[50%] h-12 ml-auto" : "w-[50%] h-50 mr-auto", " bg-gray-200 dark:bg-gray-800")} />
        ))}
      </div>
    )

  return (
    <div className="flex flex-col gap-4 min-h-[80vh]  pt-0 w-full  overflow-y-auto pb-56">
      {messages?.map((item, index) => (
        <Fragment key={index}>
          <Message from="user">
            <MessageAvatar src="https://github.com/dovazencot.png" name="User" />
            <MessageContent>
              {item?.user}
            </MessageContent>
          </Message>
          <Message from="assistant" className="relative items-start">
            <div className="flex flex-col">
              {item?.ai?.map((item, idx) => {
                if (item?.text !== null)
                  return (
                    <Response key={idx}>
                      {item.text}
                    </Response>
                  );

                if (item?.chart !== null)
                  return (
                    <ChartChat key={idx} chart={item?.chart} />
                  )
              })}

              {item?.useTool && <ThinkingAnimationResponse text={item?.messageTool} />}
              {item?.isLoading && <AnimationResponse />}
              {!item?.isLoading && item?.isFinished && <Actions className="mt-2">
                <Action label="Try Again" tooltip="Try Again">
                  <RefreshCcw className="size-4" />
                </Action>
                <Action label="Good Answer" tooltip="Good Answer">
                  <ThumbsUp className="size-4" />
                </Action>
                <Action label="Bad Answer" tooltip="Bad Answer">
                  <ThumbsDown className="size-4" />
                </Action>
                <Action label="Copy" tooltip="Copy" onClick={() => handleCopy(item?.ai, index)}>
                  {copiedIndex === index ? (
                    <Check className="size-4 text-green-500" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </Action>
                <Action label="Share" tooltip="Share">
                  <Share2 className="size-4" />
                </Action>
              </Actions>}
            </div>
            <img src={LogoCollapse} alt="AI" />
          </Message>
        </Fragment>
      ))}

    </div>
  )
}

export default ResponseChat