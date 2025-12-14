import MetricsCards from "@/features/chat/components/MetricsCards.tsx";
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
  const { sendMessage, messages, status, models, model, setModel } = useChat();
  useEffect(() => {
    if (!question) navigate("/");
  }, []);

  return (
    <div className={cn( chatId ? "h-full max-h-[88vh]":"h-full" , "flex flex-col justify-between  gap-1 ")}>
      {!chatId &&
        <MetricsCards />
      }
      
      {
        chatId && <ResponseChat
          messages={messages}
        />
      }

      <div className="max-w-full">
        {!chatId && <Suggestions setQuestion={setQuestion} />}
        <ChatInput
          question={question}
          setQuestion={setQuestion}
          sendMessage={sendMessage}
          status={status}
          models={models}
          model={model}
          setModel={setModel}
        />
      </div>

    </div>
  )
}

export default ChatPage;