import MetricsCards from "@/features/chat/components/MetricsCards.tsx";
import Suggestions from "@/features/chat/components/Suggestions.tsx";
import ChatInput from "@/features/chat/components/ChatInput.tsx";
import { useEffect, useState } from "react";

const ChatPage = () => {

  const [question, setQuestion] = useState("")

  return (
    <>
      <MetricsCards/>
      <MetricsCards/>
      <div className="mt-auto">
        <Suggestions setQuestion={setQuestion} />
        <ChatInput question={question} setQuestion={setQuestion} />
      </div>
    </>
  )
}

export default ChatPage;