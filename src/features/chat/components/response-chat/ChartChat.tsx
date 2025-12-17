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




    const COLORS = [
        "#1c202b",
        "#2b3242",
        "#4b5566",
        "#5c6370",
        "#7a7d88",
        "#a6aeb7",
        "#d6d9dc",
        "#1a1a1a",
        "#242424",
        "#4c4c4c",
        "#5a5a5a",
        "#787878",
        "#999999",
        "#c2c2c2",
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







