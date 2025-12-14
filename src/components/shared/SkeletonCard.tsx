import { Skeleton } from "../ui/skeleton"

const SkeletonCard = ({ count }: { count: number }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: count }).map((_, index) => (
                <Skeleton key={index} className="h-54 rounded-md" />
            ))}

        </div>
    )
}

export default SkeletonCard