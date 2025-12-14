import { useQuery } from "@tanstack/react-query";
import { PromptsAPI, PromptsInitialAPI } from "../services/prompts";
import { promptKeys } from "@/lib/query-keys";
import { useState } from "react";

export const useInitialPrompts = () => {
    return useQuery({
        queryKey: promptKeys.intialPrompts(),
        queryFn: ({ signal }) => PromptsInitialAPI(signal),
    });
};




export const usePrompts = (enabled: boolean) => {
    const [page, setPage] = useState(1);
    const [selectedCategory, setSelectedCategory] = useState("all");

    const { data, isLoading } = useQuery({
        queryKey: promptKeys.allPrompts(page, selectedCategory),
        queryFn: ({ signal }) => PromptsAPI(page, selectedCategory, signal),
        enabled
    });

    const currentPage = data?.meta?.page ?? 1;
    const totalPages = data?.meta?.totalPages ?? 1;
    const prompts = data?.data ?? [];
    return {
        setPage,
        currentPage,
        totalPages,
        selectedCategory, setSelectedCategory,
        prompts, isLoading
    };
};