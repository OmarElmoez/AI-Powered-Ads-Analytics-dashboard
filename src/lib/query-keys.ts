export const promptKeys = {
    all: ['prompts'],
    allPrompts: (page: number, selectedCategory: string | null) => [
        ...promptKeys.all,
        "all-prompts",
        page,
        selectedCategory,
    ],
    intialPrompts: () => [...promptKeys.all, 'initial-prompts']
}