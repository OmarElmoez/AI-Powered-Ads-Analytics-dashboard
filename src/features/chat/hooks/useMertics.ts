import { useQuery } from "@tanstack/react-query";
import { getMetricChart, getMetrics } from "../services/metrices";
import { chatKeys } from "@/lib/query-keys";
import { useChatStore } from "../store/chat";


export const useMetrices = () => {
    const { platform, rangeFrom, rangeTo } = useChatStore();

    const { data, isLoading, isError, refetch, error } = useQuery({
        queryKey: chatKeys.metrics(platform, rangeFrom, rangeTo),
        queryFn: ({ signal }) => getMetrics(signal, platform, rangeFrom, rangeTo),
        enabled: !!platform,
        meta: { errorMessage: false }
    });

    return {
        metrics: data?.data, 
        statusCode: data?.statusCode,
        isLoading,
        isError,
        refetch,
        errorMatrics: error
    };
};



export const useMetriceChart = (metric: string | null) => {
    const { platform, rangeFrom, rangeTo } = useChatStore()
    const { data: metricChart, isLoading } = useQuery({
        queryKey: chatKeys.metricChart(rangeFrom, rangeTo, metric),
        queryFn: ({ signal }) => getMetricChart(signal, platform, rangeFrom, rangeTo, metric),
        enabled: !!metric
    });
    return { metricChart, isLoading }
};
