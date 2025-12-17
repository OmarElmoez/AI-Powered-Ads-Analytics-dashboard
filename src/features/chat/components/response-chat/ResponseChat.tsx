import { Message, MessageAvatar, MessageContent } from "@/components/ui/shadcn-io/ai/message"
import { Response } from "@/components/ui/shadcn-io/ai/response"
import { Fragment } from "react/jsx-runtime";
import { AnimationResponse, ThinkingAnimationResponse } from "../AnimationResponse";
import type { TMessages } from "../../hooks/useChat";
import { Action, Actions } from "@/components/ui/shadcn-io/ai/actions.tsx";
import { Check, Copy, RefreshCcw, Share2, ThumbsDown, ThumbsUp } from "lucide-react";
import LogoCollapse from '@/assets/collapse-logo.svg'
import { useState } from "react";
import ChartChat from "./ChartChat";


const ResponseChat = ({ messages }: { messages: TMessages[] }) => {

  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  if (messages?.length === 0) return

  const handleCopy = async (ai: { text?: string | null | undefined, chart?: any }[], index: number) => {
    if (!ai) return
    let result = "";
    ai.map((item) => item?.text ? result += item?.text : "")
    await navigator.clipboard.writeText(result);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  return (
    <div className="flex flex-col gap-4 min-h-[80vh] p-8 pt-0 w-full max-w-full  overflow-y-auto pb-24">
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

              {item?.useTool && <ThinkingAnimationResponse text={item?.messageTool}/>}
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