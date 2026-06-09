import z from "zod";



const comparisonSchema = z.object({
    value: z.number(),
    direction: z.enum(["up", "down"]).nullable(),
});

const metricItemSchema = z.object({
    metric: z.string(),
    display_name: z.string(),
    stands_for: z.string(),
    summary: z.string(),
    value: z.number(),
    type: z.string(),
    unit: z.string(),
    comparison: comparisonSchema,
    // When true, the metric is gated (e.g. LTV:CAC before the brand sets its
    // margin %). The UI shows a CTA instead of the value.
    locked: z.boolean().optional(),
});

export const metricsSchema = z.object({
    data: z.array(metricItemSchema),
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
