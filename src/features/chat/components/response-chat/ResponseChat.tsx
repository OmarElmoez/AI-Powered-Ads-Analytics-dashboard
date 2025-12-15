import { Message, MessageAvatar, MessageContent } from "@/components/ui/shadcn-io/ai/message"
import { Response } from "@/components/ui/shadcn-io/ai/response"
import { Fragment } from "react/jsx-runtime";
import { NormallAnimationResponse } from "../AnimationResponse";
import type { TMessages } from "../../hooks/useChat";
import { Action, Actions } from "@/components/ui/shadcn-io/ai/actions.tsx";
import { Check, Copy, RefreshCcw, Share2, ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";


const ResponseChat = ({messages}: { messages: TMessages[] }) => {

  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  if (messages?.length === 0) return

  const handleCopy = async (text: string, index: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);

    setTimeout(() => setCopiedIndex(null), 1500);
  };
  return (
    <div className="flex flex-col gap-4 p-8 pt-0 w-full h-[70vh] max-w-full  overflow-y-auto">
      {messages?.map((item, index) => (
        <Fragment key={index}>
          <Message from="user">
            <MessageAvatar src="https://github.com/dovazencot.png" name="User"/>
            <MessageContent>
              {item?.user}
            </MessageContent>
          </Message>
          <Message from="assistant" className="relative items-start">
            <div className="flex flex-col">
              <Response>
                {item?.ai}
              </Response>
              {item?.isLoading && <NormallAnimationResponse/>}
              {!item?.isLoading && <Actions className="mt-2">
                <Action label="Try Again" tooltip="Try Again">
                  <RefreshCcw className="size-4"/>
                </Action>
                <Action label="Good Answer" tooltip="Good Answer">
                  <ThumbsUp className="size-4"/>
                </Action>
                <Action label="Bad Answer" tooltip="Bad Answer">
                  <ThumbsDown className="size-4"/>
                </Action>
                <Action label="Copy" tooltip="Copy" onClick={() => handleCopy(item?.ai, index)}>
                  {copiedIndex === index ? (
                    <Check className="size-4 text-green-500" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </Action>
                <Action label="Share" tooltip="Share">
                  <Share2 className="size-4"/>
                </Action>
              </Actions>}
            </div>
            <MessageAvatar src="https://github.com/openai.png" name="AI"/>
          </Message>

        </Fragment>
      ))}

    </div>
  )
}

export default ResponseChat