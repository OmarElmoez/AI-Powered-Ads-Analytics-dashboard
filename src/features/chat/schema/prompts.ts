import z from "zod";

export const singlePromptSchema = z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    authorId: z.string(),
    categoryId: z.string(),
    subCategoryId: z.string(),
    content: z.object({
        content: z.string(),
    }),
    tags: z.array(z.string()).optional(),
    suggested: z.boolean(),
    rating: z.string(),
    ratingCount: z.number(),
    useCount: z.coerce.number(),
    publishedAt: z.null(),
    createdAt: z.string().transform((d) => new Date(d)),
    updatedAt: z.string().transform((d) => new Date(d)),
    category: z.object({
        id: z.string(),
        name: z.string(),
    }),
    subCategory: z.object({
        id: z.string(),
        name: z.string(),
    }),
    author: z.object({
        id: z.string(),
        name: z.string(),
    }),
});

export const promptSchema = z.object({
    data: z.array(singlePromptSchema),
    meta: z.object({
        limit: z.number(),
        page: z.number(),
        total: z.number(),
        totalPages: z.number(),
    }),
});


export const promptInitialSchema = z.object({
    id: z.string(),
    title: z.string()
})

export const promptsInitialSchema = z.array(promptInitialSchema);
