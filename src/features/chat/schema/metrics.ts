import z from "zod";

const metricSchema = z.record(z.string(), z.number());

export const metricsSchema = z.object({
    data: z.array(metricSchema),
    comparison: metricSchema,
    source: z.string(),
});



export const metricChartSchema = z.object({
    primary: z.array(z.object({
        date: z.string(),
        value: z.number(),
    })),
    comparison: z.array(z.object({
        date: z.string(),
        value: z.number(),
    })),
})
