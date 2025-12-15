import z from "zod";

const metricSchema = z.record(z.string(), z.number());

export const metricsSchema = z.object({
    data: z.array(metricSchema),
    source: z.string(),
});

