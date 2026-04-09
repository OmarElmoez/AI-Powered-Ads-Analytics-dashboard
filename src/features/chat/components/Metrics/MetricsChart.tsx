import { ChartContainer, ChartTooltip } from "@/components/ui/chart"
import { CartesianGrid, Line, LineChart, XAxis } from "recharts"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { useMetriceChart } from "../../hooks/useMertics"
import { Spinner } from "@/components/ui/spinner"
import { useTheme } from "@/providers/Theme"
import { useChatStore } from "../../store/chat"
import { useDateStore } from "../../store/dateRange"

const MetricsChart = () => {
    const { compareOption } = useDateStore()
    const metricDataOpen = useChatStore((s) => s.metricDataOpen);
    const setMetricDataOpen = useChatStore((s) => s.setMetricDataOpen);
    const { isLoading, metricChart } = useMetriceChart(metricDataOpen);
    const { theme } = useTheme();


    const chartDataPrimary = metricChart ? metricChart.primary.map(item => ({
        date: item.date,
        value: item.value
    })) : [];

    const chartDataComparison = metricChart ? metricChart.comparison.map(item => ({
        date: item.date,
        value: item.value
    })) : [];


    const maxLength = compareOption !== "No comparison" ? Math.max(
        chartDataPrimary.length,
        chartDataComparison.length
    ) : Math.max(
        chartDataPrimary.length,
    )

    const chartData = compareOption !== "No comparison" ? Array.from({ length: maxLength }).map((_, index) => ({
        index: index + 1,
        primary: chartDataPrimary[index]?.value ?? null,
        comparison: chartDataComparison[index]?.value ?? null,
        primaryDate: chartDataPrimary[index]?.date,
        comparisonDate: chartDataComparison[index]?.date,
    })) : Array.from({ length: maxLength }).map((_, index) => ({
        index: index + 1,
        primary: chartDataPrimary[index]?.value ?? null,
        primaryDate: chartDataPrimary[index]?.date,
    }));

    if (isLoading) return (
        <div className=" h-[250px] flex justify-center items-center">
            <Spinner />
        </div>
    )

    return (
        <div className="my-5 w-full">
            <section className="flex items-center justify-end mb-6">
                <Button variant={"ghost"} onClick={() => setMetricDataOpen(null)}><X /></Button>
            </section>
            <section className="flex-1 flex items-center justify-center min-h-0">
                <ChartContainer config={{}} className="w-full h-[250px]">
                    <LineChart
                        accessibilityLayer
                        data={chartData}

                    >
                        <CartesianGrid vertical={true} />
                        <XAxis
                            dataKey="index"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                        />
                        <ChartTooltip
                            content={({ payload }) => {
                                if (!payload?.length) return null;
                                const data = payload[0].payload;
                                const hasComparison = compareOption !== "No comparison";
                                return (
                                    <div className="rounded-md border bg-background p-2 text-xs space-y-1">
                                        <div><b>Day {data.index}</b></div>
                                        <div>Primary: {data?.primary?.toFixed(2)} - {data?.primaryDate}</div>
                                        {hasComparison && data.comparison !== null && (
                                            <div>
                                                Comparison: {data?.comparison?.toFixed(2)} - {data?.comparisonDate}
                                            </div>
                                        )}
                                        {/* <div>Comparison: {data?.comparison?.toFixed(2)} - {data?.comparisonDate}</div> */}
                                    </div>
                                );
                            }}
                        />

                        <Line
                            dataKey="primary"
                            type="monotone"
                            stroke={theme === "dark" ? "#EEE" : "#000"}
                            strokeWidth={2}
                            dot={false}
                        />

                        {compareOption !== "No comparison" && (
                            <Line
                                dataKey="comparison"
                                type="monotone"
                                stroke={theme === "dark" ? "#888" : "#CCC"}
                                strokeWidth={2}
                                dot={false}
                            />
                        )}

                    </LineChart>
                </ChartContainer>
            </section>
        </div>
    )
}

export default MetricsChart