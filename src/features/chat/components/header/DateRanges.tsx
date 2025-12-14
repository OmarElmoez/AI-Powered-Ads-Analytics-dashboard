import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns";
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
                    className="data-[empty=true]:text-muted-foreground w-fit justify-start text-left font-normal "
                >
                    <CalendarIcon />
                    <div className="mt-2 text-sm  flex flex-wrap max-w-fit gap-2 -translate-y-1.5 text-muted-foreground">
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
                    ranges={[
                        {
                            ...rangeFrom[0],
                            startDate: rangeFrom[0].startDate ?? new Date(),
                            endDate: rangeFrom[0].endDate ?? new Date(),
                        },
                    ]}
                    onChange={(item) => setRangeFrom([item.selection])}
                />

                <DateRange
                    ranges={[
                        {
                            ...rangeTo[0],
                            startDate: rangeTo[0].startDate ?? new Date(),
                            endDate: rangeTo[0].endDate ?? new Date(),
                        },
                    ]}
                    onChange={(item) => setRangeTo([item.selection])}
                />

            </PopoverContent>
        </Popover>
    )
}

export default DateRanges