import { Suggestion, Suggestions as ShadcnSuggestions } from "@/components/ui/shadcn-io/ai/suggestion";
import { useInitialPrompts } from "../../hooks/usePrompts";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";


const Suggestions = ({
  sendMessage,
}: {
  sendMessage: (question: string, promptId?: string) => void,
}) => {
  const { data, isLoading } = useInitialPrompts();

  if (isLoading) return <div className="flex justify-center items-center mb-3">
    <Skeleton className="h-12 w-1/2" />
  </div>
  return (
    <section className={cn("flex flex-col items-center relative pb-10")}>
      <ShadcnSuggestions className="w-full justify-center flex-wrap">
        {data?.data?.map((item, index) => (
          <Suggestion className="text-xs md:text-sm" key={item.title + index} suggestion={item?.title} onClick={() => sendMessage(item.title, item.id)} />
        ))}


      </ShadcnSuggestions>
    </section>
  )
}

export default Suggestions