import z from "zod";

const metricSchema = z.record(z.string(), z.number());

const comparisonValueSchema = z.object({
    value: z.number(),
    direction: z.enum(["up", "down"]),
});

const comparisonSchema = z.record(
    z.string(),
    comparisonValueSchema
);


export const metricsSchema = z.object({
    data: z.array(metricSchema),
    comparison: z.union([comparisonSchema, z.null()]),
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
