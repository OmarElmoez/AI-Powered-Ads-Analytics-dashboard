import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { useState } from "react"
import { DateRange, type Range } from 'react-date-range';
import "react-date-range/dist/styles.css"
import "react-date-range/dist/theme/default.css"

const DateRanges = () => {
    const [rangeFrom, setRangeFrom] = useState<Range[]>([
        {
            startDate: undefined,
            endDate: undefined,
            key: "selection",
        },
    ]);

    const [rangeTo, setRangeTo] = useState<Range[]>([
        {
            startDate: undefined,
            endDate: undefined,
            key: "selection",
        },
    ]);

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    data-empty={true}
                    className="data-[empty=true]:text-muted-foreground w-fit max-w-[350px] justify-start text-left font-normal"
                >
                    <CalendarIcon />
                    <div className="mt-2 text-sm  flex items-center gap-2 -translate-y-1.5 text-muted-foreground">
                        <div>
                            <span className="text-black dark:text-white font-medium">From : </span> {rangeFrom[0].startDate ? rangeFrom[0].startDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "2-digit" }) : "__"}
                        </div>
                        <div>
                            <span className="text-black dark:text-white font-medium">To : </span>  {rangeFrom[0].endDate ? rangeFrom[0].endDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "2-digit" }) : "__"}
                        </div>
                    </div>

                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0 flex gap-2">

                <DateRange
                    ranges={rangeFrom}
                    onChange={(item) => setRangeFrom([item.selection])}
                    className="rounded-lg border border-border shadow-sm"
                />

                <DateRange
                    ranges={rangeTo}
                    onChange={(item) => setRangeTo([item.selection])}
                    className="rounded-lg border border-border shadow-sm"
                />

            </PopoverContent>
        </Popover>
    )
}

export default DateRanges