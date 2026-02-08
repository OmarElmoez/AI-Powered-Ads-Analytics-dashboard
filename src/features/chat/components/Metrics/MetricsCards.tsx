import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useEffect, useState } from "react"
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
import { Tooltip, TooltipContent } from "@/components/ui/tooltip"
import { TooltipTrigger } from "@radix-ui/react-tooltip"
import { useScrollNavbar } from "../../hooks/useScrollNavbar"
import { useSidebar } from "@/components/ui/sidebar"

const MetricsCards = () => {
  const { open } = useSidebar()
  const [metricDataOpen, setMetricDataOpen] = useState<string | null>(null);
  const [expandMatrics, setExpandMatrics] = useState<boolean>(false);
  const { metrics, isLoading, isError, refetch, errorMatrics } = useMetrices();
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");
  const { dataPlatformConnections, isLoadingPlatformConnections } = useGetPlatformsConnection();
  const { show, isFixed } = useScrollNavbar();
  const firstItemMetric = metrics?.data[0];

  useEffect(() => {
    if (firstItemMetric) {
      setMetricDataOpen(firstItemMetric?.metric)
    }
  }, [metrics])

  if (isLoading || isLoadingPlatformConnections)
    return (
      <section className={cn(chatId && "transition-all duration-300 mt-12 xl:mt-0")}>
        <SkeletonCard count={chatId ? 4 : 8} height={"h-[60px] lg:h-[80px] "} />
      </section>
    )


  if (!dataPlatformConnections || dataPlatformConnections?.length === 0)
    return (
      <section className={cn(chatId && "transition-all duration-300 mt-12 xl:mt-0")}>
        <NotConnectedMetrics />
      </section>
    )

  if (isError) {
    return (
      <section className={cn(chatId && "transition-all duration-300 mt-12 xl:mt-0")}>
        <FaildLoadData refetch={refetch} text={errorMatrics?.message} />
      </section>
    )

  }

  if (metrics?.data?.length === 0) return (
    <section className={cn(chatId && "transition-all duration-300", "flex justify-center items-center text-xl")}>
      Not Found Data
    </section>
  )

  const classTranslateMetricsCards = () => {
    if (!chatId) return;
    if (!show) return "-translate-y-[200%]";
    if (open) {
      return `translate-y-12 2xl:translate-y-0`
    }
    return `translate-y-12 xl:translate-0`
  }

  const formatNumber = (num: number, unit: string) => {
    if (unit === "%") {
      if (Number.isInteger(num)) return `${num}${unit}`;
      return `${num.toFixed(2).replace(/\.?0+$/, '')}${unit}`;
    }

    const formatted = new Intl.NumberFormat("en", {
      notation: "compact",
      compactDisplay: "short",
      maximumFractionDigits: 1
    }).format(num);

    return `${unit}${formatted}`;
  };


  return (
    <section className={cn(chatId && "flex items-center  flex-col")}>
      <div className={cn("grid gap-2 md:gap-4 grid-cols-2 lg:grid-cols-4 w-full transition-all",
        chatId && "  w-fit xl:max-w-4xl z-50 mb-4",
        chatId && isFixed && show && "fixed",
        classTranslateMetricsCards(),
      )}>

        {metrics?.data?.slice(0, chatId && !expandMatrics ? 4 : undefined).map((item) => {
          const percentageCompare = item?.comparison && item?.comparison?.value;
          const isIncrease = item?.comparison && item?.comparison?.direction === "up" ? true : false

          return (
            <Tooltip
              key={item?.metric}
            >

              <TooltipTrigger asChild>
                <Card
                  className={cn(
                    "cursor-pointer py-3",
                    chatId && "py-2!",
                    metricDataOpen === item?.metric && "border border-muted-foreground"
                  )}
                  onClick={() => setMetricDataOpen(item?.metric)}
                >
                  <CardHeader className={cn(
                    "flex flex-row items-center justify-between space-y-0 pb-2",
                    chatId ? "px-4" : "px-4 md:px-6")}>
                    <CardTitle className="text-xs md:text-sm font-medium truncate ">{item?.display_name || ""}</CardTitle>

                  </CardHeader>
                  <CardContent className={cn(
                    "flex items-center justify-between gap-2 -mt-7",
                    chatId ? "px-4 " : "px-4 md:px-6"
                  )}>
                    <div className={cn(
                      "text-xs sm:text-md font-bold truncate",
                      chatId ? "md:text-[16px]" : "md:text-xl"
                    )}>
                      {formatNumber(item?.value, item?.unit)}
                    </div>

                    <div className="flex gap-1 sm:gap-2 items-center">
                      {
                        percentageCompare >= 0 ?
                          <TrendingUpIcon className={cn(`w-3 h-3 sm:h-4 sm:w-4`, isIncrease ? `text-green-500` : `text-red-500`)} /> :
                          <TrendingDown className={cn(`w-3 h-3 sm:h-4 sm:w-4`, isIncrease ? `text-green-500` : `text-red-500`)} />
                      }

                      <p className="text-xs text-muted-foreground">
                        {percentageCompare > 0 ? "+" : ""}{percentageCompare && percentageCompare?.toFixed(2)}%
                      </p>
                    </div>

                  </CardContent>
                </Card>
              </TooltipTrigger>
              <TooltipContent>

                <p>
                  <span className="text-lg">Stands for : </span>
                  <span>{item?.stands_for}</span>
                </p>

                <p>
                  <span className="text-lg">Summary :  </span>
                  <span>{item?.summary}</span>
                </p>

                <p>
                  <span className="text-lg">Value : </span>
                  <span>{formatNumber(item?.value, item?.unit)}</span>
                </p>

              </TooltipContent>
            </Tooltip>
          )

        })}


        {chatId &&
          <div className="mt-0.5 mb-4 sm:mb-0 col-span-full text-center">
            <Button className="hover:bg-transparent dark:hover:bg-transparent" variant={"ghost"} onClick={() => setExpandMatrics(!expandMatrics)}>
              {
                expandMatrics ? <ChevronUp /> : <ChevronDown />
              }

            </Button>
          </div>
        }

      </div>


      {metricDataOpen && <MetricsChart metricDataOpen={metricDataOpen} setMetricDataOpen={setMetricDataOpen} />}

    </section>
  )
}

export default MetricsCards