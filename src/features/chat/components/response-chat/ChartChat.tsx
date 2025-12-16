import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, XAxis } from "recharts";



const ChartChat = ({ chart }: { chart: any }) => {
    let data;
    let parsed;
    let firstKey: string | undefined;
    let secondKey: string | undefined;

    try {
        parsed = JSON?.parse(chart);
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


    console.log(data, parsed, 'hgh trtr')


    const COLORS = [
        "#111827", 
        "#1f2937", 
        "#374151",
        "#4b5563", 
        "#6b7280", 
        "#9ca3af", 
        "#d1d5db",
        "#000000",
        "#1a1a1a",
        "#333333",
        "#4d4d4d",
        "#666666",
        "#808080",
        "#b3b3b3",
    ];



    switch (parsed?.type) {
        case "line":
            return (
                <div className="w-full mb-20">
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
                <div className="w-full  flex justify-center items-center mb-20">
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
                <div >
                    <ChartContainer config={{}} className="h-[400px] w-fit mb-20">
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







