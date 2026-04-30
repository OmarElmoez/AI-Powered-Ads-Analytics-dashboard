import { useAuthStore } from "@/features/auth/store";
import { useBrandStore } from "@/features/brands/store";
import { chatKeys } from "@/lib/query-keys";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useFlags } from "launchdarkly-react-client-sdk";
import { useEffect, useRef, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import {
  getChatHistory,
  getConversitions,
  getConversitionsShare,
  streamMessage,
} from "../services/chat";
import { useChatStore } from "../store/chat";
import { useDateStore } from "../store/dateRange";

export type TMessages = {
  id: string,
  turnId?: string,
  user: string;
  ai: {
    text?: string | null,
    chart?: any | null,
    id: string
  }[]
  isLoading: boolean,
  useTool: boolean,
  isFinished: boolean,
  messageTool: string
}


export const useChat = () => {
  const selectBrand = useBrandStore((state) => state?.selectBrand?.id);
  const controllerRef = useRef<AbortController | null>(null);
  const queryClient = useQueryClient();
  const { finalStartDate, finalEndDate } = useDateStore()

  const {
    currentConversation,
    setMessages,
    updateMessageByTurnId,
    setisNewConversition,
    setCurrentConversation,
    enableSystemPrompt,
    enableMasterPrompt,
    informAI,
    model,
    setInformAI
  } = useChatStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const scrollRef = useRef(false);
  let chatId = searchParams.get("chatId");
  const [status, setStatus] = useState<
    "submitted" | "streaming" | "ready" | "error"
  >("ready");
  const { toggleEnableSystemMasterPrompt } = useFlags();

  useEffect(() => {
    if (scrollRef.current) {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });

      scrollRef.current = false;
      return;
    }
  }, [currentConversation.messages]);

  const sendMessage = async (question: string, promptId?: string) => {
    if (!question) return;
    // let outgoingQuestion = question;
    const currentInformAI = informAI;
    if (currentInformAI) {
      setInformAI(false);
    }
    let requireRefetchConverstionHistory = false;
    if (!chatId) {
      chatId = `user-${crypto.randomUUID()}`;
      const params = new URLSearchParams(searchParams);
      params.set("chatId", chatId);
      setMessages([]);
      setSearchParams(params);
      setisNewConversition(true);
      requireRefetchConverstionHistory = true;
    }
    const controller = new AbortController();
    controllerRef.current = controller;
    scrollRef.current = true;
    const turnId = crypto.randomUUID();
    setMessages([
      ...currentConversation.messages,
      {
        user: question,
        turnId,
        ai: [{ text: null, chart: null, id: crypto.randomUUID() }],
        isLoading: true,
        useTool: false,
        isFinished: false,
        messageTool: "",
        id: crypto.randomUUID(),
      },
    ]);

    setStatus("submitted");

    try {
      setStatus("streaming");
      await streamMessage(
        question,
        chatId,
        model,
        currentInformAI,
        (token) => {
          updateMessageByTurnId(turnId, (last) => ({
            ...last,
            ai: [
              ...last.ai.slice(0, -1),
              {
                id: last.ai[last.ai.length - 1].id,
                text: (last.ai[last.ai.length - 1]?.text || "") + token,
                chart: last.ai[last.ai.length - 1]?.chart || null,
              },
            ],
            isLoading: false,
            useTool: false,
          }));
        },
        (content) => {
          updateMessageByTurnId(turnId, (last) => ({
            ...last,
            useTool: true,
            isLoading: false,
            messageTool: content,
          }));
        },

        (chart) => {
          updateMessageByTurnId(turnId, (last) => ({
            ...last,
            ai: [
              ...last.ai,
              { id: crypto.randomUUID(), text: null, chart },
              { id: crypto.randomUUID(), text: "", chart: null },
            ],
            useTool: false,
            isLoading: false,
          }));
        },
        () => {
          setCurrentConversation({
            isSummarization: true,
          });
        },
        finalStartDate,
        finalEndDate,
        toggleEnableSystemMasterPrompt,
        enableSystemPrompt,
        enableMasterPrompt,
        controller.signal,
        promptId,
      );

      setStatus("ready");
      if (requireRefetchConverstionHistory) {
        const newHistory = await queryClient.fetchQuery({
          queryKey: chatKeys.chatHistory(selectBrand),
          queryFn: ({ signal }) => getChatHistory(signal),
        });
        const currentConv = newHistory.find((conv) => conv.threadId === chatId);
        if (!currentConv) return;
        setCurrentConversation({
          label: currentConv?.label || "",
        });
      }

      updateMessageByTurnId(turnId, (last) => ({
        ...last,
        isLoading: false,
        useTool: false,
        isFinished: true,
      }));
    } catch (err) {
      setStatus("ready");
      updateMessageByTurnId(turnId, (last) => ({
        ...last,
        isLoading: false,
        useTool: false,
        isFinished: true,
      }));
    }
  };

  return { sendMessage, status, controllerRef, setInformAI };
};

export const useChatHistory = () => {
  const { isLoggin } = useAuthStore();
  const selectBrand = useBrandStore((state) => state?.selectBrand?.id);
  const { data: chatHistory, isLoading: isLoadingChatHistory } = useQuery({
    queryKey: chatKeys.chatHistory(selectBrand),
    queryFn: ({ signal }) => getChatHistory(signal),
    enabled: isLoggin,
  });
  return { chatHistory, isLoadingChatHistory };
};

export const useGetConversitions = () => {
  const [searchParams] = useSearchParams();
  let chatId = searchParams.get("chatId");
  const { chatIdShare } = useParams();
  const isNewConversition = useChatStore((s) => s.isNewConversition);

  const {
    data: conversitionNormall,
    isLoading: isLoadingConversitionNormal,
    isError: isErrorConversitionNormal,
    error: errorConversitionNormal,
    refetch: refetchConversitionNormal,
  } = useQuery({
    queryKey: chatKeys.getConversitions(chatId),
    queryFn: ({ signal }) => getConversitions(signal, chatId),
    enabled: !!chatId && !isNewConversition,
  });

  const {
    data: conversitionShare,
    isLoading: isLoadingConversitionShare,
    isError: isErrorConversitionShare,
    error: errorConversitionShare,
    refetch: refetchConversitionShare,
  } = useQuery({
    queryKey: chatKeys.getConversitionsShare(chatIdShare),
    queryFn: ({ signal }) => getConversitionsShare(signal, chatIdShare),
    enabled: !!chatIdShare,
  });

  const conversition = chatIdShare ? conversitionShare : conversitionNormall;
  const isLoadingConversition = chatIdShare
    ? isLoadingConversitionShare
    : isLoadingConversitionNormal;
  const isErrorConversition = chatIdShare
    ? isErrorConversitionShare
    : isErrorConversitionNormal;
  const errorConversition = chatIdShare
    ? errorConversitionShare
    : errorConversitionNormal;
  const refetchConversition = chatIdShare
    ? refetchConversitionShare
    : refetchConversitionNormal;

  return {
    conversition,
    isLoadingConversition,
    isErrorConversition,
    errorConversition,
    refetchConversition,
  };
};
