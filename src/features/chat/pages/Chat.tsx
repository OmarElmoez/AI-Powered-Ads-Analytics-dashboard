import MetricsCards from "@/features/chat/components/Metrics/MetricsCards";
import ChatInput from "@/features/chat/components/ChatInput.tsx";
import { useEffect, useState } from "react";
import Suggestions from "../components/suggestions/Suggestions";
import { useSearchParams } from "react-router-dom";
import ResponseChat from "../components/response-chat/ResponseChat";
import { useChat } from "../hooks/useChat";
import { cn } from "@/lib/utils";
import { useChatStore } from "../store/chat";
import WelcomMessages from "../components/WelcomMessages";

const ChatPage = () => {
  const [question, setQuestion] = useState("");
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");
  const { sendMessage, status, models, model, setModel, controllerRef } = useChat();
  const [openMoreSuggestions, setOpenMoreSuggestions] = useState(false);
  const { setMessages } = useChatStore();

  useEffect(() => {
    if (!chatId) {
      setMessages([]);
    }
  }, [chatId])

  return (
    <div className={cn("flex flex-col justify-between h-full ")}>
      {!chatId &&
        <MetricsCards />
      }
      {
        chatId && <ResponseChat />
      }

      <div className="max-w-full">
        {!chatId && <WelcomMessages />}
        {!chatId && <Suggestions sendMessage={sendMessage} setOpenMoreSuggestions={setOpenMoreSuggestions} />}
        <ChatInput
          question={question}
          setQuestion={setQuestion}
          sendMessage={sendMessage}
          status={status}
          models={models}
          model={model}
          setModel={setModel}
          controllerRef={controllerRef}
          openMoreSuggestions={openMoreSuggestions}
          setOpenMoreSuggestions={setOpenMoreSuggestions}
        />
      </div>

    </div>
  )
}

export default ChatPage;