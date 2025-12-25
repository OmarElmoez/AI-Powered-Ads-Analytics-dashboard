import MetricsCards from "@/features/chat/components/Metrics/MetricsCards";
import ChatInput from "@/features/chat/components/ChatInput.tsx";
import { useEffect, useState } from "react";
import Suggestions from "../components/suggestions/Suggestions";
import { useNavigate, useSearchParams } from "react-router-dom";
import ResponseChat from "../components/response-chat/ResponseChat";
import { useChat } from "../hooks/useChat";
import { cn } from "@/lib/utils";
import { authenticateGoogleUser } from "@/features/auth/services";
import { isApiError } from "@/lib/api-helper.ts";
import { toast } from "sonner";
import { useAuthStore } from "@/features/auth/store";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import { useChatStore } from "../store/chat";


const ChatPage = () => {
  const [question, setQuestion] = useState("");
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");
  const navigate = useNavigate();
  const { sendMessage, status, models, model, setModel, controllerRef } = useChat();
  const [openMoreSuggestions, setOpenMoreSuggestions] = useState(false);
  const { setMessages } = useChatStore();

  useEffect(() => {
    if (!chatId) {
      setMessages([]);
    }
  }, [chatId])

  const [params] = useSearchParams()
  const googleAccessToken = params.get('googleAccessToken')

  const [loadingGoogleAuthentication, setLoadingGoogleAuthentication] = useState(false)

  useEffect(() => {
    const authenticateUser = async () => {
      setLoadingGoogleAuthentication(true)
      const res = await authenticateGoogleUser({ googleAccessToken: googleAccessToken! })
      if (isApiError(res)) {
        toast.error(res.message)
        setLoadingGoogleAuthentication(false)
        return;
      }

      useAuthStore.getState().setTokens({
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
      })

      params.delete('googleAccessToken')
      setLoadingGoogleAuthentication(false)
      navigate('/')

    }

    if (googleAccessToken) {
      authenticateUser()
    }
  }, [googleAccessToken, navigate, params])

  return (
    <>
      {loadingGoogleAuthentication && <section className="flex items-center justify-center h-full">
        <LoadingSpinner size={50} />
      </section>}
      {!loadingGoogleAuthentication && <div className={cn("flex flex-col justify-between h-full ")}>
        <MetricsCards />

        {
          chatId && <ResponseChat />
        }

        <div className="max-w-full">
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

      </div>}
    </>
  )
}

export default ChatPage;