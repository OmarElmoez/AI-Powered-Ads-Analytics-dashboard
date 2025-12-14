import { useEffect, useState } from "react";
import { getAiModels, streamMessage } from "../services/chat";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { chatKeys } from "@/lib/query-keys";


export type TMessages = {
    user: string;
    ai: string
    isLoading: boolean
}

export const useChat = () => {

    const [messages, setMessages] = useState<TMessages[]>([]);
    const [searchParams, setSearchParams] = useSearchParams();
    let chatId = searchParams.get("chatId");
    const [status, setStatus] = useState<'submitted' | 'streaming' | 'ready' | 'error'>('ready');
    const [model, setModel] = useState<string>("");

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
            setModel(models[0]?.models[0])
        }
    }, [models])


    const sendMessage = async (question: string) => {
        if (!question) return;
        if (!chatId) {
            chatId = `user-${crypto.randomUUID()}`;
            const params = new URLSearchParams(searchParams);
            params.set("chatId", chatId);
            setMessages([])
            setSearchParams(params);
        }
        setMessages((prev) => [...prev, { user: question, ai: "", isLoading: true }]);
        setStatus('submitted');

        try {
            setStatus('streaming');
            await streamMessage(question, chatId, model, (token) => {
                setMessages((prev) => {
                    const last = prev[prev.length - 1];
                    const updated = { ...last, ai: (last.ai || "") + token, isLoading: false };
                    return [...prev.slice(0, -1), updated];
                });
            });

            setStatus('ready');
        } catch (err) {
            console.error(err);
            setStatus('error');
            setMessages((prev) => {
                const last = prev[prev.length - 1];
                const updated = { ...last, isLoading: false };
                return [...prev.slice(0, -1), updated];
            });
        }
    };

    return { sendMessage, status, models, model, setModel, messages };

};




