import { Message,MessageContent } from "@/components/ui/shadcn-io/ai/message"
import { Response } from "@/components/ui/shadcn-io/ai/response"
import { Fragment } from "react/jsx-runtime";
import { AnimationResponse, ThinkingAnimationResponse } from "../AnimationResponse";
import { useGetConversitions, type TMessages } from "../../hooks/useChat";
import { Action, Actions } from "@/components/ui/shadcn-io/ai/actions.tsx";
import { Check, Copy, Download, Share2 } from "lucide-react";
import LogoCollapse from '@/assets/collapse-logo.svg'
import { useEffect, useState } from "react";
import ChartChat from "./ChartChat";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useChatStore } from "../../store/chat";
import { useAuthStore } from "@/features/auth/store";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/components/nav-user";

const ResponseChat = () => {

  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const messages = useChatStore((s) => s.messages);
  const setMessages = useChatStore((s) => s.setMessages);
  const { user } = useAuthStore();
  console.log(user, 'gfg')
  const handleCopy = async (ai: { text?: string | null | undefined, chart?: any }[], index: number) => {
    if (!ai) return
    let result = "";
    ai.map((item) => item?.text ? result += item?.text : "")
    await navigator.clipboard.writeText(result);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };


  const handleDownloadPdf = async (item: any, index: number) => {
    const aiItems = item.ai;
    for (let i = 0; i < aiItems.length; i++) {
      if (aiItems[i].chart) {
        const chartNode = document.getElementById(`index-chart-${index}-${i}`);
        if (chartNode) {
          const { toPng } = await import('html-to-image');
          const dataUrl = await toPng(chartNode, {
            pixelRatio: 2,
            backgroundColor: '#fff',
          });
          aiItems[i].chartImage = dataUrl;
        }
      }
    }

    const [{ pdf }, { default: ChatPdf }] = await Promise.all([
      import('@react-pdf/renderer'),
      import('./ChatPdf')
    ]);

    const blob = await pdf(<ChatPdf item={item} />).toBlob();

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `chat-${index + 1}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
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
            <Avatar className="h-8 w-8 rounded-full">

              <AvatarImage src={user?.image} alt={user?.firstName} />
              <AvatarFallback className="rounded-full">{getInitials(user?.firstName,
                user?.lastName)}</AvatarFallback>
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
                <Actions className="mt-2">
                  <Action
                    tooltip="Export Pdf"
                    onClick={() => handleDownloadPdf(item, index)}
                  >
                    <Download className="size-4" />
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