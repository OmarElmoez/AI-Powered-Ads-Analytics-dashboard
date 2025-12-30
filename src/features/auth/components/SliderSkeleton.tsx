import { Skeleton } from "@/components/ui/skeleton";

const SliderSkeleton = () => {
  return (
    <div className="w-full h-full relative overflow-hidden bg-gray-50">
      <Skeleton className="w-full h-full rounded-none" />

      <div className="absolute bottom-10 left-10 right-10 flex flex-col gap-4">
        <Skeleton className="h-8 w-3/4 bg-white/20 backdrop-blur-sm" />
        <Skeleton className="h-4 w-1/2 bg-white/20 backdrop-blur-sm" />

        <div className="flex gap-2 mt-4">
          <Skeleton className="h-2 w-2 rounded-full bg-white/30" />
          <Skeleton className="h-2 w-2 rounded-full bg-white/30" />
          <Skeleton className="h-2 w-2 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  );
}

export default SliderSkeleton;