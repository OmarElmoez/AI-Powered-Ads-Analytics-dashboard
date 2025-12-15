import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react"
import { DateRange } from 'react-date-range';
import "react-date-range/dist/styles.css"
import "react-date-range/dist/theme/default.css"
import { useChatStore } from "../../store/chat";
import { useSearchParams } from "react-router-dom";
import { cn } from "@/lib/utils";

const DateRanges = () => {
    const [searchParams] = useSearchParams();
    const chatId = searchParams.get("chatId")
    const rangeFrom = useChatStore((s) => s.rangeFrom);
    const setRangeFrom = useChatStore((s) => s.setRangeFrom);

    const rangeTo = useChatStore((s) => s.rangeTo);
    const setRangeTo = useChatStore((s) => s.setRangeTo);


    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    data-empty={true}
                    className="data-[empty=true]:text-muted-foreground w-fit justify-start text-left font-normal "
                >
                    <CalendarIcon />
                    <div
                        className={cn("mt-2 text-sm  flex flex-wrap max-w-fit gap-2 -translate-y-1.5 text-muted-foreground",chatId && "hidden")}
                    >
                        <div>
                            <span className="text-black dark:text-white font-medium">From : </span> {rangeFrom[0]?.startDate ? format(rangeFrom[0].startDate, "PP") : "__"} → {rangeFrom[0]?.endDate ? format(rangeFrom[0]?.endDate, "PP") : "__"}
                        </div>
                        <div>
                            <span className="text-black dark:text-white font-medium">To : </span>   {rangeTo[0]?.startDate ? format(rangeTo[0].startDate, "PP") : "__"} → {rangeTo[0]?.endDate ? format(rangeTo[0]?.endDate, "PP") : "__"}
                        </div>
                    </div>



                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0 flex gap-2">

                <DateRange
                    ranges={rangeFrom}
                    onChange={(item) => setRangeFrom([item.selection])}
                    maxDate={new Date()}
                />

                <DateRange
                    ranges={rangeTo}
                    onChange={(item) => setRangeTo([item.selection])}
                    maxDate={new Date()}
                />

            </PopoverContent>
        </Popover>
    )
}

export default DateRanges