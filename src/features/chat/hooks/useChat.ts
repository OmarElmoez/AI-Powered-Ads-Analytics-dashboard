import { useEffect, useRef, useState } from "react";
import { getAiModels, getChatHistory, streamMessage } from "../services/chat";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { chatKeys } from "@/lib/query-keys";
import { useChatStore } from "../store/chat";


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
    const controllerRef = useRef<AbortController | null>(null);
    const [messages, setMessages] = useState<TMessages[]>([]);
    const { rangeFrom } = useChatStore();
    const [searchParams, setSearchParams] = useSearchParams();
    const scrollRef = useRef(false);
    let chatId = searchParams.get("chatId");
    const [status, setStatus] = useState<'submitted' | 'streaming' | 'ready' | 'error'>('ready');
    const [model, setModel] = useState<string>("");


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
        gcTime: 1000 * 60 * 60
    })

    useEffect(() => {
        if (models) {
            setModel(models[models.length - 1]?.models[0])
        }
    }, [models])




    const sendMessage = async (question: string) => {
        if (!question || !model) return;
        if (!chatId) {
            chatId = `user-${crypto.randomUUID()}`;
            const params = new URLSearchParams(searchParams);
            params.set("chatId", chatId);
            setMessages([])
            setSearchParams(params);
        }
        const controller = new AbortController();
        controllerRef.current = controller;
        scrollRef.current = true;
        setMessages((prev) => [...prev, { user: question, ai: [{ text: null, chart: null }], isLoading: true, useTool: false, isFinished: false, messageTool: "" }]);
        setStatus('submitted');

        try {
            setStatus('streaming');
            await streamMessage(
                question,
                chatId,
                model,
                (token) => {
                    setMessages((prev) => {
                        const last = prev[prev.length - 1];
                        const updated = {
                            ...last,
                            ai: [
                                ...last.ai.slice(0, -1),
                                {
                                    text: (last.ai[last.ai.length - 1]?.text || "") + token,
                                    chart: last.ai[last.ai.length - 1]?.chart || null
                                }
                            ],
                            isLoading: false,
                            useTool: false
                        };
                        return [...prev.slice(0, -1), updated];
                    });
                }
                ,
                (content) => {
                    setMessages((prev) => {
                        const last = prev[prev.length - 1];
                        const updated = { ...last, useTool: true, messageTool: content };
                        return [...prev.slice(0, -1), updated];
                    });
                },

                (chart) => {

                    setMessages((prev) => {
                        const last = prev[prev.length - 1];

                        const updated = {
                            ...last,
                            ai: [
                                ...last.ai,
                                { text: null, chart },
                                { text: "", chart: null }
                            ],
                            useTool: false,
                            isLoading: false
                        };

                        return [...prev.slice(0, -1), updated];
                    });
                }
                ,
                rangeFrom,
                controller.signal
            );

            setStatus('ready');
            setMessages((prev) => {
                const last = prev[prev.length - 1];
                const updated = { ...last, isLoading: false, useTool: false, isFinished: true };
                return [...prev.slice(0, -1), updated];
            });
        } catch (err) {
            setStatus("ready");
            setMessages((prev) => {
                const last = prev[prev.length - 1];
                const updated = { ...last, isLoading: false, useTool: false, isFinished: true };
                return [...prev.slice(0, -1), updated];
            })
        }
    };

    return { sendMessage, status, models, model, setModel, messages, controllerRef };

};






export const useChatHistory = () => {
    const { data: chatHistory, isLoading: isLoadingChatHistory } = useQuery({
        queryKey: chatKeys.chatHistory(),
        queryFn: ({ signal }) => getChatHistory(signal)
    });
    return { chatHistory, isLoadingChatHistory }
}




