import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, XAxis, YAxis } from "recharts";



const ChartChat = ({ chart }: { chart: any }) => {
    let data: { name: string; value: number }[] = [];
    const parsed = JSON.parse(chart);
    const [firstKey, secondKey] = Object.keys(parsed?.data[0]);
    try {

        console.log(parsed)
        data = parsed?.data?.map((item: any) => ({
            [firstKey]: item[firstKey],
            [secondKey]: item[secondKey],
        }));
    } catch {
    }

    console.log(data, 'hgh trtr')
    console.log(parsed)


    const COLORS = [
        "#ff6467",
        "#4ade80",
        "#60a5fa",
        "#facc15",
        "#a78bfa",
        "#fb923c",
        "#2dd4bf",
    ];

    switch (parsed?.type) {
        case "line":
            return (
                <div className="w-full h-[450px]">
                    <ChartContainer config={{}} className="w-full h-[250px]">
                        <LineChart
                            accessibilityLayer
                            data={data}

                        >
                            <CartesianGrid vertical={true} />
                            <XAxis
                                dataKey={firstKey}
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                tickFormatter={(value) => value?.slice(0, 7)}
                            />
                            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                            <Line
                                dataKey={secondKey}
                                type="monotone"
                                stroke="#ccc"
                                strokeWidth={2}
                                dot={false}
                            />
                        </LineChart>
                    </ChartContainer>
                </div>
            )
        case "pie":
            return (
                <div className="w-full  flex justify-center items-center">
                    <ChartContainer config={{}} className="aspect-square w-80 h-80 ">
                        <PieChart>
                            <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent hideLabel />}
                            />

                            <Pie
                                data={data}
                                dataKey={firstKey}
                                nameKey={secondKey}
                                outerRadius={100}
                            >
                                {data.map((_, index) => (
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
                <div className="w-full h-[450px]">
                    <ChartContainer config={{}} className="h-[400px] w-fit">
                        <BarChart
                            accessibilityLayer
                            data={data}
                            layout="vertical"
                            margin={{ left: 10 }}
                        >
                            <CartesianGrid horizontal={false} />

                            <YAxis
                                dataKey={firstKey}
                                type="category"
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) =>
                                    value.length > 10 ? value?.slice(0, 10) + "…" : value
                                }
                                width={200}
                            />

                            <XAxis
                                type="number"
                                tickLine={false}
                                axisLine={false}
                            />

                            <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent />}
                            />

                            <Bar
                                dataKey={secondKey}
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







