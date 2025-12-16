import type { Dispatch, SetStateAction } from "react"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { CartesianGrid, Line, LineChart, XAxis } from "recharts"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { useMetriceChart } from "../../hooks/useMertics"
import { Spinner } from "@/components/ui/spinner"

const MetricsChart = ({
    metricDataOpen,
    setMetricDataOpen
}: {
    metricDataOpen: string | null,
    setMetricDataOpen: Dispatch<SetStateAction<string | null>>
}) => {
    const { isLoading, metricChart } = useMetriceChart(metricDataOpen);

    const chartDataPrimary = metricChart ? metricChart.primary.map(item => ({
        date: item.date,
        value: item.value
    })) : [];

    const chartDataComparison = metricChart ? metricChart.comparison.map(item => ({
        date: item.date,
        value: item.value
    })) : [];


    const allDates = Array.from(new Set([
        ...chartDataPrimary.map(d => d.date),
        ...chartDataComparison.map(d => d.date)
    ])).sort();


    const mergedChartData = allDates.map(date => ({
        date,
        primary: chartDataPrimary.find(d => d.date === date)?.value ?? null,
        comparison: chartDataComparison.find(d => d.date === date)?.value ?? null,
    }));



    if (isLoading) return (
        <div className=" h-[250px] flex justify-center items-center">
            <Spinner />
        </div>
    )


    return (
        <div className="my-10">
            <section className="flex items-center justify-between mb-6">
                <h4 >Line Chart - {metricDataOpen}</h4>
                <Button variant={"ghost"} onClick={() => setMetricDataOpen(null)}><X /></Button>
            </section>
            <section className="flex-1 flex items-center justify-center min-h-0">
                <ChartContainer config={{}} className="w-full h-[250px]">
                    <LineChart
                        accessibilityLayer
                        data={mergedChartData}

                    >
                        <CartesianGrid vertical={true} />
                        <XAxis
                            dataKey="date"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            tickFormatter={(value) => value.slice(0, 7)}
                        />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                        <Line
                            dataKey="primary"
                            type="monotone"
                            stroke="#ccc"
                            strokeWidth={2}
                            dot={false}
                        />


                        <Line
                            dataKey="comparison"
                            type="monotone"
                            stroke="#000"
                            strokeWidth={2}
                            dot={false}
                        />

                    </LineChart>
                </ChartContainer>
            </section>
        </div>
    )
}

export default MetricsChart