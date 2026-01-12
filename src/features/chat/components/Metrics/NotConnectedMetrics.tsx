import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthStore } from "@/features/auth/store";
import { cn } from "@/lib/utils";
import { TrendingDown, TrendingUpIcon } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";


const metricsFakeData = [
    {
        title: "CAC", value: "5436.75", percentage: 54.6, isIncrease: true,
    },
    {
        title: "LTV", value: "12345.67", percentage: 32.1, isIncrease: false,
    },
    {
        title: "ROAS", value: "4.5", percentage: 12.3, isIncrease: true,
    },
    {
        title: "Conversion Rate", value: "2.3%", percentage: 5.4, isIncrease: false,
    },
    {
        title: "AOV", value: "$78.90", percentage: 8.9, isIncrease: true,
    },
    {
        title: "CTR", value: "1.2%", percentage: 3.2, isIncrease: false,
    },
    {
        title: "Impressions", value: "1,234,567", percentage: 4.5, isIncrease: true,
    },
    {
        title: "Clicks", value: "12,345", percentage: 2.1, isIncrease: false,
    },
];

const NotConnectedMetrics = () => {
    const [searchParams] = useSearchParams();
    const chatId = searchParams.get("chatId");
    const organizationType = useAuthStore((state)=>state?.user?.organization_type)
    return (
        <section className="relative">

            <article className={cn("grid gap-4 md:gap-4 grid-cols-2 lg:grid-cols-4 w-full p-px", chatId && "mx-auto w-fit")}>
                {metricsFakeData.slice(0, chatId ? 4 : metricsFakeData.length).map((metric) => (
                    <Card
                        className={cn("cursor-pointer py-3", chatId && "py-2! pr-3")}
                        key={metric?.title}
                    >
                        <CardHeader className={cn("flex flex-row items-center justify-between space-y-0 pb-2 px-4 md:px-6")}>
                            <CardTitle className="text-sm font-medium truncate">{metric.title}</CardTitle>
                        </CardHeader>
                        <CardContent className={cn("flex items-center justify-between  px-4 md:px-6")}>
                            <div className={cn("text-xl font-bold", chatId && "text-lg")}>{metric.value}</div>
                            <div className="flex gap-2 items-center">
                                {metric?.isIncrease ?
                                    <TrendingUpIcon className="h-4 w-4 text-green-500" /> :
                                    <TrendingDown className="h-4 w-4 text-red-500" />
                                }
                                <p className="text-xs text-muted-foreground">
                                    {metric.percentage}%
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </article>

            <article className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-background/60 backdrop-blur-sm pb-2">
                <p className="text-sm font-medium text-foreground">
                    You’re not connected
                </p>

                <p className="text-xs text-muted-foreground">
                    Please connect your account to view metrics.
                </p>

                <Link to={organizationType === "Brand" ? "/settings/connections" : "/settings/brands"} className="mt-4" >
                    <Button>
                        Connect account
                    </Button>
                </Link>
            </article>

        </section>
    )
}

export default NotConnectedMetrics