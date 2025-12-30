import { useQuery } from "@tanstack/react-query";
import { PromptsAPI, PromptsInitialAPI } from "../services/prompts";
import { useState } from "react";
import { chatKeys } from "@/lib/query-keys";
import { useAuthStore } from "@/features/auth/store";

export const useInitialPrompts = () => {
    const { isLoggin } = useAuthStore();
    return useQuery({
        queryKey: chatKeys.intialPrompts(),
        queryFn: ({ signal }) => PromptsInitialAPI(signal),
        enabled: isLoggin
    });
};




export const usePrompts = (enabled: boolean) => {
    const [page, setPage] = useState(1);
    const [selectedCategory, setSelectedCategory] = useState("all");

    const { data, isLoading } = useQuery({
        queryKey: chatKeys.allPrompts(page, selectedCategory),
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