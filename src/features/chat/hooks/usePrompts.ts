import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { PromptsAPI } from "../services/prompts";
import { useEffect, useState } from "react";
import { chatKeys } from "@/lib/query-keys";
import { useAuthStore } from "@/features/auth/store";
import { useChatStore } from "../store/chat";

export const useInitialPrompts = () => {
    const { isLoggin } = useAuthStore();
    const platform = useChatStore((s) => s.platform)
    const categories = platform === "ecomm_health" ?
        ["cross-channel"] :
        platform === "shopify" ?
            ["shopify-performance", "shopify-merch-planning"]
            : platform ? [platform] : []

    return useQuery({
        queryKey: [...chatKeys.intialPrompts(), categories],
        queryFn: ({ signal }) => PromptsAPI(1, categories, [], signal, 3),
        enabled: isLoggin && !!platform
    });
};




export const usePrompts = (enabled: boolean) => {
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedSubCategories, setSelectedSubCategories] = useState<string[]>([]);
    const platform = useChatStore((s) => s.platform)
    useEffect(() => {
        if (platform) {
            if (platform === "ecomm_health") {
                setSelectedCategories(["cross-channel"])
            } else if (platform === "shopify") {
                setSelectedCategories(["shopify-performance"])
            } else {
                setSelectedCategories([platform])
            }
        }
    }, [platform])

    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading
    } = useInfiniteQuery({
        queryKey: chatKeys.allPrompts(selectedCategories, selectedSubCategories),
        queryFn: ({ pageParam = 1, signal }) => PromptsAPI(pageParam, selectedCategories, selectedSubCategories, signal),
        initialPageParam: 1,
        enabled,
        getNextPageParam: (lastPage) => {
            const { page, totalPages } = lastPage.meta;
            return page < totalPages ? page + 1 : undefined;
        },
    });

    const prompts = data?.pages.flatMap((page) => page.data) ?? [];
    return {
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        selectedCategories,
        setSelectedCategories,
        selectedSubCategories,
        setSelectedSubCategories,
        prompts,
        isLoading
    };
};