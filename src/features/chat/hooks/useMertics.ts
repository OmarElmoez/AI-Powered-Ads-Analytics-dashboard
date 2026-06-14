import { useQuery } from "@tanstack/react-query";
import { getMetricChart, getMetrics } from "../services/metrices";
import { chatKeys } from "@/lib/query-keys";
import { useChatStore } from "../store/chat";
import { useBrandStore } from "@/features/brands/store";
import { useDateStore } from "../store/dateRange";


export const useMetrices = () => {
    const { platform } = useChatStore()
    const { finalStartDate, finalEndDate, finalStartDateCompare, finalEndDateCompare } = useDateStore()
    const { selectBrand } = useBrandStore();
    const { data: metrics, isLoading, isError, refetch, error: errorMatrics } = useQuery({
        queryKey: [...chatKeys.metrics(),
            platform,
            finalStartDate,
            finalEndDate,
            finalStartDateCompare,
            finalEndDateCompare,
            selectBrand
        ],
        queryFn: ({ signal }) => getMetrics(signal, platform, finalStartDate, finalEndDate, finalStartDateCompare, finalEndDateCompare),
        enabled: !!platform,
        meta: {
            errorMessage: false
        }
    });
    return { metrics, isLoading, isError, refetch, errorMatrics }
};



export const useMetriceChart = (metric: string | null) => {
    const { platform } = useChatStore()
    const { finalStartDate, finalEndDate, finalStartDateCompare, finalEndDateCompare } = useDateStore()
    const { data: metricChart, isLoading } = useQuery({
        queryKey: [...chatKeys.metricChart(), finalStartDate, finalEndDate, finalStartDateCompare, finalEndDateCompare, metric],
        queryFn: ({ signal }) => getMetricChart(signal, platform, finalStartDate, finalEndDate, finalStartDateCompare, finalEndDateCompare, metric),
        enabled: !!metric && !!platform
    });
    return { metricChart, isLoading }
};

