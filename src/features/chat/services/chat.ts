import { zRequest } from "@/lib/api-helper";
import { apiClient } from "@/lib/axios";
import { aiModelsListSchema } from "../schema/chat";


export const getAiModels = async ({ signal }: { signal: AbortSignal }) => {
    return zRequest(
        aiModelsListSchema,
        apiClient.get('/agent/providers', { signal })
    )
}


export const streamMessage = async (
    message: string,
    chatId: string,
    model: string,
    onToken: (token: string) => void
) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/agent/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, threadId: chatId, model: model }),
    });

    if (!res.body) return;

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let done = false;
    let buffer = "";

    while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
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
                if (parsed.type === "token") {
                    onToken(parsed.content);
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
