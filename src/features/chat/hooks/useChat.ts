import { useEffect, useRef, useState } from "react";
import { getAiModels, getChatHistory, getConversitions, streamMessage } from "../services/chat";
import { useSearchParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { chatKeys } from "@/lib/query-keys";
import { useChatStore } from "../store/chat";
import { toast } from "sonner";
import { useAuthStore } from "@/features/auth/store";


export type TMessages = {
    user: string;
    ai: {
        text?: string | null,
        chart?: any | null
    }[]
    isLoading: boolean,
    useTool: boolean,
    isFinished: boolean,
    messageTool: string
}


export const useChat = () => {
    const {isLoggin} = useAuthStore();
    const controllerRef = useRef<AbortController | null>(null);
    const queryClient = useQueryClient();
    const { rangeFrom, messages, setMessages, updateLastMessage, setisNewConversition, model, setModel } = useChatStore();
    const [searchParams, setSearchParams] = useSearchParams();
    const scrollRef = useRef(false);
    let chatId = searchParams.get("chatId");
    const [status, setStatus] = useState<'submitted' | 'streaming' | 'ready' | 'error'>('ready');


    useEffect(() => {
        if (scrollRef.current) {
            window.scrollTo({
                top: document.body.scrollHeight,
                behavior: "smooth",
            });

            scrollRef.current = false;
            return;
        }
    }, [messages]);



    const { data: models } = useQuery({
        queryKey: chatKeys.aiModels(),
        queryFn: ({ signal }) => getAiModels({ signal }),
        staleTime: Infinity,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        gcTime: 1000 * 60 * 60,
        enabled: isLoggin
    })

    useEffect(() => {
        if (models) {
            setModel(models[models.length - 1]?.models[0])
        }
    }, [models])




    const sendMessage = async (question: string, promptId?: string) => {
        if (!question) return;
        if (!model) {
            toast.error("please select model ai")
            return
        }
        let requireRefetch = false;
        if (!chatId) {
            chatId = `user-${crypto.randomUUID()}`;
            const params = new URLSearchParams(searchParams);
            params.set("chatId", chatId);
            setMessages([]);
            setSearchParams(params);
            setisNewConversition(true);
            requireRefetch = true;
        }
        const controller = new AbortController();
        controllerRef.current = controller;
        scrollRef.current = true;
        setMessages([
            ...messages,
            {
                user: question,
                ai: [{ text: null, chart: null }],
                isLoading: true,
                useTool: false,
                isFinished: false,
                messageTool: "",
            }
        ]);


        setStatus('submitted');

        try {
            setStatus('streaming');
            await streamMessage(
                question,
                chatId,
                model,
                (token) => {
                    updateLastMessage((last) => ({
                        ...last,
                        ai: [
                            ...last.ai.slice(0, -1),
                            {
                                text: (last.ai[last.ai.length - 1]?.text || "") + token,
                                chart: last.ai[last.ai.length - 1]?.chart || null,
                            }
                        ],
                        isLoading: false,
                        useTool: false,
                    }));
                }
                ,
                (content) => {
                    updateLastMessage((last) => ({
                        ...last,
                        useTool: true,
                        messageTool: content,
                    }));
                },

                (chart) => {

                    updateLastMessage((last) => ({
                        ...last,
                        ai: [
                            ...last.ai,
                            { text: null, chart },
                            { text: "", chart: null }
                        ],
                        useTool: false,
                        isLoading: false,
                    }));
                }
                ,
                rangeFrom,
                controller.signal,
                promptId
            );

            setStatus('ready');
            updateLastMessage((last) => ({
                ...last,
                isLoading: false,
                useTool: false,
                isFinished: true,
            }));

            if (requireRefetch) {
                queryClient.invalidateQueries({ queryKey: chatKeys.chatHistory() })
            }
        } catch (err) {
            setStatus("ready");
            updateLastMessage((last) => ({
                ...last,
                isLoading: false,
                useTool: false,
                isFinished: true,
            }));
        }
    };

    return { sendMessage, status, models, model, setModel, messages, controllerRef };

};


export const useChatHistory = () => {
    const { isLoggin } = useAuthStore();
    const { data: chatHistory, isLoading: isLoadingChatHistory } = useQuery({
        queryKey: chatKeys.chatHistory(),
        queryFn: ({ signal }) => getChatHistory(signal),
        enabled: isLoggin
    });
    return { chatHistory, isLoadingChatHistory }
}


export const useGetConversitions = () => {
    const [searchParams] = useSearchParams();
    const isNewConversition = useChatStore((s) => s.isNewConversition);
    let chatId = searchParams.get("chatId");

    const { data: conversition, isLoading: isLoadingConversition } = useQuery({
        queryKey: chatKeys.getConversitions(chatId),
        queryFn: ({ signal }) => getConversitions(signal, chatId),
        enabled: !!chatId && !isNewConversition
    });

    return { conversition, isLoadingConversition }
}


