import { Suggestion, Suggestions as ShadcnSuggestions } from "@/components/ui/shadcn-io/ai/suggestion";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Tooltip, TooltipContent, TooltipTrigger, } from "@/components/ui/tooltip"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import type { Dispatch, SetStateAction } from "react";

type SuggestionProps = {
  setQuestion: Dispatch<SetStateAction<string>>;
}

const Suggestions = ({setQuestion}: SuggestionProps) => {
  return (
    <section className="flex">
      <ShadcnSuggestions className="w-full justify-center">
        <Suggestion onClick={setQuestion} suggestion={"Why is MER trending down despite stable or increasing ad spend?"}/>
        <Suggestion onClick={setQuestion} suggestion="Why is customer acquisition cost (CAC) rising over time?"/>
        <Suggestion onClick={setQuestion}
          suggestion="Why are conversions increasing but profitability (Pre-Tax Profit or Blended ROAS) not improving?"/>
        <Suggestion onClick={setQuestion} suggestion={"Why is MER trending down despite stable or increasing ad spend?"}/>
        <Suggestion onClick={setQuestion} suggestion="Why is customer acquisition cost (CAC) rising over time?"/>
        <Suggestion onClick={setQuestion}
          suggestion="Why are conversions increasing but profitability (Pre-Tax Profit or Blended ROAS) not improving?"/>
      </ShadcnSuggestions>
      <Drawer direction="right">
        <Tooltip>
          <TooltipTrigger asChild>
            <DrawerTrigger asChild>
              <Button variant="outline" size="icon" className="cursor-pointer">
                <Eye/>
                <span className="sr-only">New suggestions</span>
              </Button>
            </DrawerTrigger>
          </TooltipTrigger>
          <TooltipContent>
            <p>All suggestions</p>
          </TooltipContent>
        </Tooltip>
        <DrawerContent>
          <div className="mx-auto w-full max-w-sm">
            <DrawerHeader>
              <DrawerTitle>Top Drawer</DrawerTitle>
              <DrawerDescription>This drawer slides down from the top.</DrawerDescription>
            </DrawerHeader>
            <div className="p-4">
              <p className="text-sm text-muted-foreground">
                Useful for notifications or secondary actions.
              </p>
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button>Close</Button>
              </DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </section>
  )
}

export default Suggestions