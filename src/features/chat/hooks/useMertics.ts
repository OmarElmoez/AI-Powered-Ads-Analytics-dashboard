import { useQuery } from "@tanstack/react-query";
import { getMetricChart, getMetrics } from "../services/metrices";
import { chatKeys } from "@/lib/query-keys";
import { useChatStore } from "../store/chat";
import { useBrandStore } from "@/features/brands/store";


export const useMetrices = () => {
    const { platform, rangeFrom, rangeTo } = useChatStore()
    const { selectBrand } = useBrandStore();
    const { data: metrics, isLoading, isError, refetch, error: errorMatrics } = useQuery({
        queryKey: chatKeys.metrics(platform, rangeFrom, rangeTo , selectBrand),
        queryFn: ({ signal }) => getMetrics(signal, platform, rangeFrom, rangeTo),
        enabled: !!platform,
        meta: {
            errorMessage: false
        }
    });
    return { metrics, isLoading, isError, refetch, errorMatrics }
};



export const useMetriceChart = (metric: string | null) => {
    const { platform, rangeFrom, rangeTo } = useChatStore()
    const { data: metricChart, isLoading } = useQuery({
        queryKey: chatKeys.metricChart(rangeFrom, rangeTo, metric),
        queryFn: ({ signal }) => getMetricChart(signal, platform, rangeFrom, rangeTo, metric),
        enabled: !!metric && !!platform
    });
    return { metricChart, isLoading }
};
