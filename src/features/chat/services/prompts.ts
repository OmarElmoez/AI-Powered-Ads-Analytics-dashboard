import { zRequest } from "@/lib/api-helper";
import { promptSchema, promptsInitialSchema } from "../schema/prompts";
import { promptClient } from "@/lib/axios";


export type TResponsePromptsInitial = {
    title: string
}


export const PromptsInitialAPI = async (
    signal: AbortSignal
) => {
    return zRequest(promptsInitialSchema, promptClient.get(`/prompts/suggestions?limit=5`, { signal }));

}


export const PromptsAPI = async (
    page: number,
    selectedCategory: string,
    signal: AbortSignal
) => {
    const queryParams = new URLSearchParams();
    queryParams.append("page", page.toString());

    // if (selectedCategory !== "all") {
        queryParams.append("category", selectedCategory);
    // }
    return zRequest(promptSchema, promptClient.get(`/prompts?${queryParams.toString()}`, { signal }))

}
