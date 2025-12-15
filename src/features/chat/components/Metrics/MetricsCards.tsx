import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useState } from "react"
import MetricsChartDialog from "./MetricsChartDialog"
import { useMetrices } from "../../hooks/useMertics"
import SkeletonCard from "@/components/shared/SkeletonCard"
import { cn } from "@/lib/utils"
import { useSearchParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

// export type Metric = {
//   id: string,
//   name: string,
//   count: number,
//   increase: boolean,
//   percentage: number
// }

// const metrics = [
//   {
//     id: "1",
//     name: "Metric1",
//     count: 123,
//     increase: true,
//     percentage: 10
//   },
//   {
//     id: "2",
//     name: "Metric2",
//     count: 123,
//     increase: false,
//     percentage: 10
//   },
//   {
//     id: "3",
//     name: "Metric3",
//     count: 123,
//     increase: true,
//     percentage: 10
//   },
//   {
//     id: "4",
//     name: "Metric4",
//     count: 123,
//     increase: false,
//     percentage: 10
//   },
//   {
//     id: "5",
//     name: "Metric5",
//     count: 123,
//     increase: true,
//     percentage: 10
//   },
//   {
//     id: "6",
//     name: "Metric6",
//     count: 123,
//     increase: false,
//     percentage: 10
//   },
//   {
//     id: "7",
//     name: "Metric7",
//     count: 123,
//     increase: true,
//     percentage: 10
//   },
//   {
//     id: "8",
//     name: "Metric8",
//     count: 123,
//     increase: false,
//     percentage: 10
//   },
// ]
const MetricsCards = () => {
  const [metricDataOpen, setMetricDataOpen] = useState<string | null>(null);
  const [expandMatrics, setExpandMatrics] = useState<boolean>(false);
  const { metrics, isLoading } = useMetrices();
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");

  return (
    <section className={cn(chatId && "-mt-14 transition-all duration-300 ")}>
      {
        isLoading && <SkeletonCard count={chatId ? 4 : 8} isLarge={true} height={!chatId ?  160 : 80} />
      }
      {!isLoading &&
        <div className={cn("grid gap-4 md:grid-cols-2 lg:grid-cols-4 w-full", chatId && "mx-auto w-fit")}>
          {metrics?.data[0] && Object.entries(metrics?.data[0]).slice(0, chatId && !expandMatrics ? 4 : undefined).map(([key, value]) => (
            <Card
              key={key}
              className={cn("cursor-pointer", chatId && "py-2! pr-3")}
              onClick={() => setMetricDataOpen(key)}
            >
              <CardHeader className={cn("flex flex-row items-center justify-between space-y-0 pb-2")}>
                <CardTitle className="text-sm font-medium truncate">{key || ""}</CardTitle>
                {/* {item.increase ?
                <TrendingUpIcon className="h-4 w-4 text-green-500" /> :
                <TrendingDown className="h-4 w-4 text-red-500" />
              } */}
              </CardHeader>
              <CardContent className={cn(chatId && "-mt-7")}>
                <div className={cn("text-2xl font-bold", chatId && "text-lg")}>{value?.toFixed(2) || ""}</div>
                {/* <p className="text-xs text-muted-foreground">
                {item.increase ? "+" : "-"}{item.percentage}% from last month
              </p> */}
              </CardContent>
            </Card>
          ))}
        </div>
      }
      <MetricsChartDialog metricDataOpen={metricDataOpen} setMetricDataOpen={setMetricDataOpen} />
      {chatId &&
        <div className="text-center mt-0.5">
          <Button variant={"ghost"} onClick={() => setExpandMatrics(!expandMatrics)}>
            <ChevronDown />
          </Button>
        </div>
      }
    </section>
  )
}

export default MetricsCards