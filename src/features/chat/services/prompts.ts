import { zRequest } from "@/lib/api-helper";
import { promptSchema, promptsInitialSchema } from "../schema/prompts";
import { promptClient } from "@/lib/axios";


export type TResponsePromptsInitial = {
    title: string
}


export const PromptsInitialAPI = async (
    signal: AbortSignal
) => {
    return zRequest(promptsInitialSchema, promptClient.get(`/prompts/suggestions?limit=3`, { signal }));

}

export const PromptsAPI = async (
    page: number,
    selectedCategories: string[],
    selectedSubCategories: string[],
    signal: AbortSignal,
    limit?: number
) => {

    const queryParams = new URLSearchParams();
    queryParams.append("page", page.toString());

    if (selectedCategories && selectedCategories.length > 0) {
        selectedCategories.forEach(cat => {
            queryParams.append("categories", cat);
        });
    }

    if (selectedSubCategories && selectedSubCategories.length > 0) {
        selectedSubCategories.forEach(sub => {
            queryParams.append("subCategories", sub);
        });
    }
    if (limit) {
        queryParams.append("limit", limit.toString());
    }
    return zRequest(promptSchema, promptClient.get(`/prompts?${queryParams.toString()}`, { signal }))

}


