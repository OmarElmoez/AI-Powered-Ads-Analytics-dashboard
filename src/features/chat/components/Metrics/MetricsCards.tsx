import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useState } from "react"
import MetricsChart from "./MetricsChart"
import { useMetrices } from "../../hooks/useMertics"
import SkeletonCard from "@/components/shared/SkeletonCard"
import { cn } from "@/lib/utils"
import { useSearchParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp, TrendingDown, TrendingUpIcon } from "lucide-react"
import FaildLoadData from "@/components/shared/FaildLoadData"
import NotConnectedMetrics from "./NotConnectedMetrics"
import { useGetPlatformsConnection } from "@/features/connections/hooks"

const MetricsCards = () => {
  const [metricDataOpen, setMetricDataOpen] = useState<string | null>(null);
  const [expandMatrics, setExpandMatrics] = useState<boolean>(false);
  const { metrics, isLoading, isError, refetch } = useMetrices();
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");
  const { dataPlatformConnections } = useGetPlatformsConnection();


  if (!dataPlatformConnections || dataPlatformConnections.length === 0)
    return (
      <section>
        <NotConnectedMetrics />
      </section>
    )

  if (isLoading)
    return (
      <section>
        <SkeletonCard count={chatId ? 4 : 8} isLarge={true} height={"h-[60px] lg:h-[80px] "} />
      </section>
    )

  if (isError)
    return (
      <section>
        <FaildLoadData refetch={refetch} />
      </section>
    )
  if (metrics?.data?.length === 0 || metrics?.comparison === null) return (
    <section className={cn(chatId && "transition-all duration-300", "flex justify-center items-center text-xl")}>
      Not Found Data
    </section>
  )

  return (
    <section>
      <div className={cn("grid gap-2 md:gap-4 grid-cols-2 lg:grid-cols-4 w-full", chatId && "mx-auto w-fit")}>
        {metrics?.data[0] && Object.entries(metrics?.data[0]).slice(0, chatId && !expandMatrics ? 4 : undefined).map(([key, value]) => {
          const percentageCompare = metrics?.comparison && metrics?.comparison[key]?.value;
          const isIncrease = metrics?.comparison && metrics?.comparison[key]?.direction === "up" ? true : false
          const isPositive = percentageCompare && percentageCompare > 0;
          return (
            <Card
              key={key}
              className={cn("cursor-pointer py-3", chatId && "py-2! pr-3", metricDataOpen === key && "border border-muted-foreground")}
              onClick={() => setMetricDataOpen(key)}
            >
              <CardHeader className={cn("flex flex-row items-center justify-between space-y-0 pb-2 px-4 md:px-6")}>
                <CardTitle className="text-xs md:text-sm font-medium truncate ">{key || ""}</CardTitle>

              </CardHeader>
              <CardContent className={cn("flex items-center justify-between -mt-7 px-4 md:px-6")}>
                <div className={cn("text-xs sm:text-md md:text-xl font-bold", chatId && "text-lg")}>{value?.toFixed(2) || ""}</div>
                <div className="flex gap-1 sm:gap-2 items-center">
                  {isIncrease ?
                    <TrendingUpIcon className="w-3 h-3 sm:h-4 sm:w-4 text-green-500" /> :
                    <TrendingDown className="w-3 h-3 sm:h-4 sm:w-4 text-red-500" />
                  }

                  <p className="text-xs text-muted-foreground">
                    {isPositive ? "+" : ""}{percentageCompare && percentageCompare.toFixed(2)}%
                  </p>
                </div>

              </CardContent>
            </Card>
          )

        })}
      </div>

      {chatId &&
        <div className="text-center mt-0.5">
          <Button variant={"ghost"} onClick={() => setExpandMatrics(!expandMatrics)}>
            {
              expandMatrics ? <ChevronUp /> : <ChevronDown />
            }

          </Button>
        </div>
      }

      {metricDataOpen && <MetricsChart metricDataOpen={metricDataOpen} setMetricDataOpen={setMetricDataOpen} />}

    </section>
  )
}

export default MetricsCards