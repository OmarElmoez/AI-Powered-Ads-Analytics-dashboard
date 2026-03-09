import ChatInput from "@/features/chat/components/ChatInput.tsx";
import { useEffect, useState } from "react";
import Suggestions from "../components/suggestions/Suggestions";
import { Link, useSearchParams } from "react-router-dom";
import ResponseChat from "../components/response-chat/ResponseChat";
import { useChat } from "../hooks/useChat";
import { cn } from "@/lib/utils";
import { useChatStore } from "../store/chat";
import WelcomMessages from "../components/WelcomMessages";
import { useAuthStore } from "@/features/auth/store";
import NotHaveBrands from "../components/NotHaveBrands";
import { useGetBrands } from "@/features/brands/hooks";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import MetricsChart from "../components/Metrics/MetricsChart";
import { Button } from "@/components/ui/button.tsx";
import { useQuery } from "@tanstack/react-query";
import { getBrandProfile } from "@/features/brands/services";
import { useFlags } from "launchdarkly-react-client-sdk";

const ChatPage = () => {
  const [question, setQuestion] = useState("");
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");
  const { sendMessage, status, controllerRef } = useChat();
  const [openMoreSuggestions, setOpenMoreSuggestions] = useState(false);
  const setCurrentConversation = useChatStore((s) => s.setCurrentConversation);
  const metricDataOpen = useChatStore((s) => s.metricDataOpen)
  const { brands, isLoadingBrands } = useGetBrands();
  const user = useAuthStore((s) => s.user);
  const { enableBrandProfile } = useFlags();

  useEffect(() => {
    if (!chatId) {
      setCurrentConversation({
        label: "",
        isSummarization: false,
        messages: []
      });
    }
  }, [chatId])

  const { data: brandProfile } = useQuery({
    queryKey: ["brand-profile"],
    queryFn: getBrandProfile,
    enabled: enableBrandProfile
  })

  if (isLoadingBrands) return <LoadingSpinner />
  if (user?.organization_type === "Agency" && (!brands || brands?.filter((item) => item?.status === "Active").length === 0)) return <NotHaveBrands />
  return (
    <div className={cn("flex flex-col justify-between h-full ")}>

      <div className="flex flex-col gap-2">
        {metricDataOpen && <MetricsChart />}
        {chatId && <ResponseChat />}
      </div>


      <div className="max-w-full">
        {!chatId && <WelcomMessages />}
        <div className="relative">
          {enableBrandProfile && (brandProfile && (!brandProfile.metaBudget && !brandProfile.googleBudget)) &&
            <article className={cn(
              "absolute top-0 inset-0 flex flex-col items-center justify-center gap-1 bg-background/60 backdrop-blur-sm",
              chatId ? "z-0" : "z-20")}>
              <p className="text-sm font-medium text-foreground">
                Empty Brand Profile
              </p>

              <p className="text-xs text-muted-foreground">
                Please set your brand profile to use chat.
              </p>

              <Link to="/settings/data-sources" className="mt-4">
                <Button>
                  Set Profile
                </Button>
              </Link>
            </article>
          }
          {!chatId && <Suggestions sendMessage={sendMessage} setOpenMoreSuggestions={setOpenMoreSuggestions} />}
          <ChatInput
            question={question}
            setQuestion={setQuestion}
            sendMessage={sendMessage}
            status={status}
            controllerRef={controllerRef}
            openMoreSuggestions={openMoreSuggestions}
            setOpenMoreSuggestions={setOpenMoreSuggestions}
          />
        </div>
      </div>

    </div>
  )
}

export default ChatPage;