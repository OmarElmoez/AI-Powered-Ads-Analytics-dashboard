import { zRequest } from "@/lib/api-helper"
import { apiClient } from "@/lib/axios"
import { metricsSchema } from "../schema/metrics"

export const getMetrics = async (signal: AbortSignal, platform: string, rangeFrom: any, rangeTo: any) => {
    const startFrom = new Date(rangeFrom[0].startDate).toISOString().split("T")[0]
    const endFrom = new Date(rangeFrom[0].endDate).toISOString().split("T")[0]
 
    return zRequest(
        metricsSchema,
        apiClient.post('/insights', {
            channel: platform,
            startDate: startFrom,
            endDate: endFrom
        }, { signal })
    )
}