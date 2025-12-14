import { Suggestion, Suggestions as ShadcnSuggestions } from "@/components/ui/shadcn-io/ai/suggestion";
import SuggestionsDialog from "./SuggestionsDialog";
import { useState, type Dispatch, type SetStateAction } from "react";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { useInitialPrompts } from "../../hooks/usePrompts";


const Suggestions = ({ setQuestion }: { setQuestion: Dispatch<SetStateAction<string>> }) => {
  const [open, setOpen] = useState(false);
  const { data } = useInitialPrompts();

  return (
    <section className="flex items-center relative mb-3  pr-6">
      <ShadcnSuggestions className="w-full justify-center">
        {data?.map((item) => (
          <Suggestion key={item.title} suggestion={item?.title} onClick={() => setQuestion(item.title)} />
        ))}

      </ShadcnSuggestions>
      <Button variant={"ghost"} className="absolute right-0 top-1/2 translate-y-[-50%]" onClick={() => setOpen(true)}>
        <Eye />
      </Button>
      <SuggestionsDialog open={open} setOpen={setOpen} />
    </section>
  )
}

export default Suggestions