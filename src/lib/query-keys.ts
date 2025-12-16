import type { Range } from "react-date-range";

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
    metrics: (platform: string, rangeFrom: Range[], rangeTo: Range[]) => [...chatKeys.all, 'metrics', platform, rangeFrom, rangeTo],
    metricChart: (rangeFrom: Range[], rangeTo: Range[], metric: string | null) => [...chatKeys.all, 'metricChart', rangeFrom, rangeTo, metric]
}
