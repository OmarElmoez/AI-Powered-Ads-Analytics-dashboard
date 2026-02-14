import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, XAxis } from "recharts";



const ChartChat = ({ chart, id }: { chart: any, id: string }) => {
    let data;
    let parsed;
    let firstKey: string | undefined;
    let secondKey: string | undefined;

    try {
        parsed = typeof chart === "string" ? JSON.parse(chart) : chart;
        if (parsed.data && parsed.data.length > 0) {
            [firstKey, secondKey] = Object.keys(parsed.data[0]);
        }
        data = parsed?.data?.map((item: any) => ({
            [firstKey!]: item[firstKey!],
            [secondKey!]: item[secondKey!],
        }));
    } catch (err) {
        console.log(err, 'erro')
    }




    const COLORS = [
        "#2a2f3b",
        "#3a4256",
        "#5f6a7d",
        "#717887",
        "#8f939f",
        "#bcc3cc",
        "#e2e5e8",
        "#2b2b2b",
        "#353535",
        "#5f5f5f",
        "#6d6d6d",
        "#8f8f8f",
        "#b0b0b0",
        "#d6d6d6",
    ];

    switch (parsed?.type) {
        case "line":
            return (
                <div className="w-full mb-20" id={id}>
                    <ChartContainer config={{}} className="w-full h-[250px]">
                        <LineChart
                            accessibilityLayer
                            data={data}

                        >
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey={firstKey}
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                tickFormatter={(value) => typeof value === "string" ? value.slice(0, 10) : value}
                            />
                            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                            <Line
                                dataKey={secondKey}
                                type="monotone"
                                stroke="#000"
                                strokeWidth={2}
                                dot={false}
                            />
                        </LineChart>
                    </ChartContainer>
                </div>
            )
        case "pie":
            return (
                <div className="w-full  flex justify-center items-center mb-20" id={id}>
                    <ChartContainer config={{}} className="aspect-square w-80 h-80 ">
                        <PieChart>
                            <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent hideLabel />}
                            />

                            <Pie
                                data={data}
                                dataKey={secondKey!}
                                nameKey={firstKey}
                                outerRadius={100}
                            >
                                {data?.map((_: any, index: number) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={COLORS[index % COLORS.length]}
                                    />
                                ))}
                            </Pie>
                        </PieChart>
                    </ChartContainer>
                </div>
            )

        case "default":
            return (
                <div id={id}>
                    <ChartContainer config={{}} className="h-[400px] w-fit max-w-full mb-20" >
                        <BarChart
                            accessibilityLayer
                            data={data}
                            margin={{ left: 10 }}
                        >
                            <CartesianGrid vertical={false} />

                            <XAxis
                                dataKey={firstKey!}
                                tickLine={false}
                                axisLine={false}

                            />

                            <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent />}
                            />

                            <Bar
                                dataKey={secondKey!}
                                radius={6}
                                fill="#9ca3af"
                            />
                        </BarChart>
                    </ChartContainer>
                </div>
            )
    }
}

export default ChartChat







