import { cn } from "@/lib/utils"
import { Skeleton } from "../ui/skeleton"
import { useSearchParams } from "react-router-dom"

const SkeletonCard = ({
    count,
    height
}: {
    count: number,
    height?: string
}) => {
    const [searchParams] = useSearchParams();
    const chatId = searchParams.get("chatId");
    return (
        <div className={cn("grid grid-cols-2 lg:grid-cols-4 gap-2  md:gap-5 mb-3", chatId ? "w-full md:w-xl mx-auto" : "w-full")}>
            {Array.from({ length: count }).map(() => (
                <Skeleton key={crypto.randomUUID()} className={cn("rounded-md", height ? height : "h-[100px] lg:h-[120px]")} />
            ))}

        </div>
    )
}

export default SkeletonCard