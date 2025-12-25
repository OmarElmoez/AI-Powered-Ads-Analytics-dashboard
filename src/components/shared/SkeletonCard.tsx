import { cn } from "@/lib/utils"
import { Skeleton } from "../ui/skeleton"
import { useSearchParams } from "react-router-dom"

const SkeletonCard = ({
    count,
    isLarge = false,
    height
}: {
    count: number,
    isLarge?: boolean,
    height?: string
}) => {
    const [searchParams] = useSearchParams();
    const chatId = searchParams.get("chatId");
    return (
        <div className={cn("grid grid-cols-2 gap-2 md:gap-5 mb-3", chatId ? "w-full md:w-xl mx-auto" : "w-full", isLarge ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
            {Array.from({ length: count }).map((_, index) => (
                <Skeleton key={index} className={cn("rounded-md", height ? height : "h-[100px] lg:h-[120px]")} />
            ))}

        </div>
    )
}

export default SkeletonCard