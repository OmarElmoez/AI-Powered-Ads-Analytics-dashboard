import { zRequest } from "@/lib/api-helper";
import { apiClient } from "@/lib/axios";
import { aiModelsListSchema, chatHistoryListSchema, conversitonListSchema } from "../schema/chat";
import { format } from "date-fns";
import { useAuthStore } from "@/features/auth/store";
import { useBrandStore } from "@/features/brands/store";
import { formatDateChannel } from "../constants";
import type { TModelName } from "../store/chat";


export const getAiModels = async ({ signal }: { signal: AbortSignal }) => {
    return zRequest(
        aiModelsListSchema,
        apiClient.get('/agent/providers', { signal })
    )
}


export const streamMessage = async (
    message: string,
    chatId: string,
    model: TModelName,
    informAI: boolean,
    onToken: (token: string) => void,
    onTool: (content: string) => void,
    onChart: (chart: string) => void,
    onSummarization: () => void,
    finalStartDate: Date,
    finalEndDate: Date,
    toggleEnableSystemMasterPrompt: boolean,
    enableSystemPrompt: boolean,
    enableMasterPrompt: boolean,
    signal?: AbortSignal,
    promptId?: string,
) => {
    const dateFormat = formatDateChannel();
    const selectedBrand = useBrandStore.getState().selectBrand;
    const startFrom = format(finalStartDate, dateFormat)
    const endFrom = format(finalEndDate, dateFormat)
    const accessToken = useAuthStore.getState().accessToken
    const data = promptId ? {
        threadId: chatId,
        startDate: startFrom,
        endDate: endFrom,
        expertPromptId: promptId,
        informAI,
        model,
    } : {
        message,
        threadId: chatId,
        startDate: startFrom,
        endDate: endFrom,
        informAI,
        model,
    }

    const newData = toggleEnableSystemMasterPrompt ? {
        ...data,
        includeSystemPrompt: enableSystemPrompt,
        includeMasterPrompt: enableMasterPrompt
    } : data
    const res = await fetch(`${import.meta.env.VITE_API_URL}/agent/stream`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
            "x-brand-id": selectedBrand?.id || ""
        },
        body: JSON.stringify(newData),
        signal
    });

    if (!res.body) return;

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let done = false;
    let buffer = "";

    while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        if (signal?.aborted) break;
        const chunk = decoder.decode(value, { stream: true });
        buffer += chunk;

        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
            if (!line.startsWith("data:")) continue;
            const json = line.replace("data:", "").trim();
            if (!json) continue;
            try {
                const parsed = JSON.parse(json);
                if (parsed.type === "token" && (parsed.node === "model_request" || parsed.node === "image")) {
                    onToken(parsed.content);
                }
                if (parsed.node === "tool") {
                    onTool(parsed.content)
                }
                if (parsed.node === "chart") {
                    onChart(parsed.content)
                }
                if (parsed.node === "SummarizationMiddleware.before_model") {
                    onSummarization();
                }
            } catch (err) {
                console.warn("Invalid JSON chunk, waiting for more data:", json); 
            }
        }
    }

    if (buffer.trim()) {
        try {
            const parsed = JSON.parse(buffer.replace("data:", "").trim());
            if (parsed.type === "token") {
                onToken(parsed.content);
            }
        } catch (err) {
            console.warn("Invalid final JSON chunk:", buffer);
        }
    }
};





export const getChatHistory = async (signal: AbortSignal) => {
    return zRequest(
        chatHistoryListSchema,
        apiClient.get('/agent/chats', { signal })
    )
}


export const getConversitions = async (signal: AbortSignal, chatId: string | null) => {
    return zRequest(
        conversitonListSchema,
        apiClient.get(`/agent/chat/${chatId}`, { signal })
    )
}


export const getConversitionsShare = async (signal: AbortSignal, chatId: string | undefined) => {
    return zRequest(
        conversitonListSchema,
        apiClient.get(`/agent/chat/shared/${chatId}`, { signal })
    )
}


export const deleteConversitions = async (threadId: string) => {
    const res = await apiClient.delete(`/agent/chat/${threadId}`);
    return res.data
}


export const shareConversition = async (chatId: string) => {
    const res = await apiClient.put(`/agent/chat/${chatId}/share`);
    return res.data
}


