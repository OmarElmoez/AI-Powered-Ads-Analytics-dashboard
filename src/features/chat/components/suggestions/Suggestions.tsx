import { Suggestion, Suggestions as ShadcnSuggestions } from "@/components/ui/shadcn-io/ai/suggestion";
import { useInitialPrompts } from "../../hooks/usePrompts";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "react-router-dom";
import { useFlags } from "launchdarkly-react-client-sdk";
import { cn } from "@/lib/utils";


const Suggestions = ({
  sendMessage,
  setOpenMoreSuggestions
}: {
  sendMessage: (question: string, promptId?: string) => void,
  setOpenMoreSuggestions: (open: boolean) => void
}) => {
  const { toggleEnableSystemMasterPrompt } = useFlags()
  const { data } = useInitialPrompts();
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");

  return (
    <section className={cn("flex flex-col items-center relative", toggleEnableSystemMasterPrompt ? "pb-33" : "pb-27")}>
      <ShadcnSuggestions className="w-full justify-center flex-wrap">
        {data?.map((item, index) => (
          <Suggestion className="text-xs md:text-sm" key={item.title + index} suggestion={item?.title} onClick={() => sendMessage(item.title, item.id)} />
        ))}


      </ShadcnSuggestions>
      {!chatId &&
        <Button
          variant="link"
          className='py-0! h-0! translate-y-3'
          onClick={() => setOpenMoreSuggestions(true)}
        >
          View Prompt Library...
        </Button>
      }
    </section>
  )
}

export default Suggestions