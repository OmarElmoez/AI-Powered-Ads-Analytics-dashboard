import z from "zod";

export const aiModelSchema = z.object({
    provider: z.string(),
    models: z.array(z.string())
});
export const aiModelsListSchema = z.array(aiModelSchema);

export const chatHistorySchema = z.object({
    threadId: z.string(),
    label: z.string().nullable()
});

export const chatHistoryListSchema = z.array(chatHistorySchema);


const chartSchema = z.object({
    data: z.array(z.record(z.string(), z.any())),
    type: z.enum(["line", "pie", "default"]),
    title: z.string(),
    nameKey: z.string(),
    valueKey: z.string(),
});

const textMessageSchema = z.object({
    role: z.enum(["user", "assistant"]),
    content: z.string(),
    turnId: z.string().optional(),
});

const chartMessageSchema = z.object({
    role: z.literal("assistant"),
    chart: chartSchema,
    turnId: z.string().optional(),
});

export const messageSchema = z.union([
    textMessageSchema,
    chartMessageSchema,
]);

export const conversitonListSchema = z.object({
    id: z.string(),
    threadId: z.string(),
    userId: z.string().optional(),
    shared: z.boolean().optional(),
    label: z.string(),
    messages: z.array(messageSchema),
    createdAt: z.string(),
    updatedAt: z.string()
});
