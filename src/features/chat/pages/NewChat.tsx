import MetricsCards from "@/features/chat/components/MetricsCards.tsx";
import Suggestions from "@/features/chat/components/Suggestions.tsx";
import ChatInput from "@/features/chat/components/ChatInput.tsx";

const NewChat = () => {
  return (
    <>
      <MetricsCards/>
      <MetricsCards/>
      <div className="mt-auto">
        <Suggestions/>
        <ChatInput/>
      </div>
    </>
  )
}

export default NewChat;