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

const MetricsCards = () => {
  const [metricDataOpen, setMetricDataOpen] = useState<string | null>(null);
  const [expandMatrics, setExpandMatrics] = useState<boolean>(false);
  const { metrics, isLoading } = useMetrices();
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");

  return (
    <section className={cn(chatId && "-mt-6 lg:-mt-15  transition-all duration-300")}>
      {
        isLoading && <SkeletonCard count={chatId ? 4 : 8} isLarge={true} height={80} />
      }
      {!isLoading &&
        <div className={cn("grid gap-4 md:grid-cols-2 lg:grid-cols-4 w-full", chatId && "mx-auto w-fit")}>
          {metrics?.data[0] && Object.entries(metrics?.data[0]).slice(0, chatId && !expandMatrics ? 4 : undefined).map(([key, value]) => {
            const percentageCompare = metrics?.comparison[key]?.value;
            const isIncrease = metrics?.comparison[key]?.direction === "up" ? true : false
            const isPositive = percentageCompare > 0;
            return (
              <Card
                key={key}
                className={cn("cursor-pointer py-3", chatId && "py-2! pr-3", metricDataOpen === key && "border border-muted-foreground")}
                onClick={() => setMetricDataOpen(key)}
              >
                <CardHeader className={cn("flex flex-row items-center justify-between space-y-0 pb-2")}>
                  <CardTitle className="text-sm font-medium truncate">{key || ""}</CardTitle>

                </CardHeader>
                <CardContent className={cn("flex items-center justify-between -mt-7")}>
                  <div className={cn("text-xl font-bold", chatId && "text-lg")}>{value?.toFixed(2) || ""}</div>
                  <div className="flex gap-2 items-center">
                    {isIncrease ?
                      <TrendingUpIcon className="h-4 w-4 text-green-500" /> :
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    }

                    <p className="text-xs text-muted-foreground">
                      {isPositive ? "+" : ""}{percentageCompare.toFixed(2)}%
                    </p>
                  </div>

                </CardContent>
              </Card>
            )

          })}
        </div>
      }

      {chatId &&
        <div className="text-center mt-0.5">
          <Button variant={"ghost"} onClick={() => setExpandMatrics(!expandMatrics)}>
            {
              expandMatrics ?  <ChevronUp  /> : <ChevronDown /> 
            }

          </Button>
        </div>
      }

      {
        metricDataOpen && <MetricsChart metricDataOpen={metricDataOpen} setMetricDataOpen={setMetricDataOpen} />
      }



    </section>
  )
}

export default MetricsCards