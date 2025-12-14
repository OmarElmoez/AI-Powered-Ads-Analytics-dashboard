import MetricsCards from "@/features/chat/components/MetricsCards.tsx";
import ChatInput from "@/features/chat/components/ChatInput.tsx";
import { useState } from "react";
import Suggestions from "../components/suggestions/Suggestions";

const ChatPage = () => {

  const [question, setQuestion] = useState("")

  return (
    <>
      <MetricsCards/>
      <MetricsCards/>
      <div className="mt-auto">
        <Suggestions />
        <ChatInput question={question} setQuestion={setQuestion} />
      </div>
    </>
  )
}

export default ChatPage;