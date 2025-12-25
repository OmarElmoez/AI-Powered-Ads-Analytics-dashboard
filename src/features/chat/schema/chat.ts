import z from "zod";

export const aiModelSchema = z.object({
    provider: z.string(),
    models: z.array(z.string())
});
export const aiModelsListSchema = z.array(aiModelSchema);

export const chatHistorySchema = z.object({
    threadId: z.string(),
    label: z.string()
});
export const chatHistoryListSchema = z.array(chatHistorySchema);

