import { zRequest } from "@/lib/api-helper"
import { apiClient } from "@/lib/axios"
import { metricChartSchema, metricsSchema } from "../schema/metrics"
import { format } from "date-fns"

export const getMetrics = async (signal: AbortSignal, platform: string | null, rangeFrom: any, rangeTo: any) => {
    const startFrom = format(rangeFrom[0].startDate, "yyyy-MM-dd");
    const endFrom = format(rangeFrom[0].endDate, "yyyy-MM-dd");
    const startTo = format(rangeTo[0].startDate, "yyyy-MM-dd");
    const endTo = format(rangeTo[0].endDate, "yyyy-MM-dd");

    const response = await apiClient.post('/insights', {
        channel: platform,
        startDate: startFrom,
        endDate: endFrom,
        comparisonStartDate: startTo,
        comparisonEndDate: endTo
    }, { signal });

    const data = metricsSchema.parse(response.data);

    return {
        data,
        statusCode: response.status
    };
}

export const getMetricChart = async (signal: AbortSignal, platform: string | null, rangeFrom: any, rangeTo: any, metric: string | null) => {

    const startFrom = format(rangeFrom[0].startDate, "yyyy-MM-dd")
    const endFrom = format(rangeFrom[0].endDate, "yyyy-MM-dd")
    const startTo = format(rangeTo[0].startDate, "yyyy-MM-dd");
    const endTo = format(rangeTo[0].endDate, "yyyy-MM-dd");

    return zRequest(
        metricChartSchema,
        apiClient.post('/insights/chart', {
            channel: platform,
            metric: metric,
            startDate: startFrom,
            endDate: endFrom,
            comparisonStartDate: startTo,
            comparisonEndDate: endTo
        }, { signal })
    )
}