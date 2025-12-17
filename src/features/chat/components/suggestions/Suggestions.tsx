import { Suggestion, Suggestions as ShadcnSuggestions } from "@/components/ui/shadcn-io/ai/suggestion";
import SuggestionsDrower from "./SuggestionsDialog";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useInitialPrompts } from "../../hooks/usePrompts";


const Suggestions = ({  sendMessage }: {  sendMessage: (question: string) => void }) => {
  const [open, setOpen] = useState(false);
  const { data } = useInitialPrompts();

  return (
    <section className="flex flex-col items-center relative pr-6 pb-20">
      <ShadcnSuggestions className="w-full justify-center">
        {data?.map((item, index) => (
          <Suggestion key={item.title + index} suggestion={item?.title} onClick={() => sendMessage(item.title)} />
        ))}

      </ShadcnSuggestions>
      <Button variant={"link"} onClick={() => setOpen(true)}>
        View more...
      </Button>
      <SuggestionsDrower open={open} setOpen={setOpen} sendMessage={sendMessage}/>
    </section>
  )
}

export default Suggestions