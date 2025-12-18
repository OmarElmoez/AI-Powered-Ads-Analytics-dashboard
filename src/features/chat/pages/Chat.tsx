import MetricsCards from "@/features/chat/components/Metrics/MetricsCards";
import ChatInput from "@/features/chat/components/ChatInput.tsx";
import { useEffect, useState } from "react";
import Suggestions from "../components/suggestions/Suggestions";
import { useNavigate, useSearchParams } from "react-router-dom";
import ResponseChat from "../components/response-chat/ResponseChat";
import { useChat } from "../hooks/useChat";
import { cn } from "@/lib/utils";


const ChatPage = () => {
  const [question, setQuestion] = useState("");
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");
  const navigate = useNavigate();
  const { sendMessage, messages, status, models, model, setModel, controllerRef } = useChat();
  useEffect(() => {
    if (!question) navigate("/");
  }, []);

  return (
    <div className={cn("flex flex-col justify-between h-full ")}>
      <MetricsCards />

      {
        chatId && <ResponseChat
          messages={messages}
        />
      }




      <div className="max-w-full">
        {!chatId && <Suggestions sendMessage={sendMessage} />}
        <ChatInput
          question={question}
          setQuestion={setQuestion}
          sendMessage={sendMessage}
          status={status}
          models={models}
          model={model}
          setModel={setModel}
          controllerRef={controllerRef}
        />
      </div>

    </div>
  )
}

export default ChatPage;