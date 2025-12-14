export const chatKeys = {
    all: ['chat'],
    allPrompts: (page: number, selectedCategory: string | null) => [
        ...chatKeys.all,
        "all-prompts",
        page,
        selectedCategory,
    ],
    intialPrompts: () => [...chatKeys.all, 'initial-prompts'],
    aiModels: () => [...chatKeys.all, 'ai-models'],
}
