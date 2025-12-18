import { Suggestion, Suggestions as ShadcnSuggestions } from "@/components/ui/shadcn-io/ai/suggestion";
import { useInitialPrompts } from "../../hooks/usePrompts";


const Suggestions = ({ sendMessage }: { sendMessage: (question: string) => void }) => {
  const { data } = useInitialPrompts();

  return (
    <section className="flex flex-col items-center relative  pb-25">
      <ShadcnSuggestions className="w-full justify-center flex-wrap">
        {data?.map((item, index) => (
          <Suggestion key={item.title + index} suggestion={item?.title} onClick={() => sendMessage(item.title)} />
        ))}


      </ShadcnSuggestions>
    </section>
  )
}

export default Suggestions