import { zRequest } from "@/lib/api-helper"
import { apiClient } from "@/lib/axios"
import { metricChartSchema, metricsSchema } from "../schema/metrics"
import { format } from "date-fns"
import { useDateStore } from "../store/dateRange"
import { formatDateChannel } from "../constants"

export const getMetrics = async (
    signal: AbortSignal,
    platform: string | null,
    finalStartDate: Date,
    finalEndDate: Date,
    finalStartDateCompare: Date,
    finalEndDateCompare: Date) => {
        
    const dateFormat = formatDateChannel()

    const startFrom = format(finalStartDate, dateFormat);
    const endFrom = format(finalEndDate, dateFormat);
    const startTo = format(finalStartDateCompare, dateFormat);
    const endTo = format(finalEndDateCompare, dateFormat);


    return zRequest(
        metricsSchema,
        apiClient.post('/insights', {
            channel: platform,
            startDate: startFrom,
            endDate: endFrom,
            comparisonStartDate: startTo,
            comparisonEndDate: endTo
        }, { signal })
    )
}


export const getMetricChart = async (
    signal: AbortSignal,
    platform: string | null,
    finalStartDate: Date,
    finalEndDate: Date,
    finalStartDateCompare: Date,
    finalEndDateCompare: Date,
    metric: string | null
) => {

    const dateFormat = formatDateChannel()
    const { compareOption } = useDateStore.getState();

    const startFrom = format(finalStartDate, dateFormat)
    const endFrom = format(finalEndDate, dateFormat)
    const startTo = format(finalStartDateCompare, dateFormat);
    const endTo = format(finalEndDateCompare, dateFormat);
    const date = compareOption !== "No comparison" ? {
        channel: platform,
        metric: metric,
        startDate: startFrom,
        endDate: endFrom,
        comparisonStartDate: startTo,
        comparisonEndDate: endTo
    } : {
        channel: platform,
        metric: metric,
        startDate: startFrom,
        endDate: endFrom,
    }

    return zRequest(
        metricChartSchema,
        apiClient.post('/insights/chart', date, { signal })
    )
}