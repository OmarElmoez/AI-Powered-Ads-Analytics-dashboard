import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DAYS, MONTHS } from "./constant";
import type { CalendarProps } from "./types";



function sameDay(a: Date | null, b: Date | null): boolean {
    return (
        !!a && !!b &&
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );
}

function isAfterMaxDate(date: Date, maxDate: Date | null): boolean {
    return !!maxDate && date > maxDate;
}



export default function Calendar({
    year,
    month,
    startDate,
    endDate,
    hoverDate,
    selecting,
    maxDate = null,
    onPickDay,
    onHoverDay,
    onNavPrev,
    onNavNext,
    showPrev = true,
    showNext = true,
    width = "w-68"
}: CalendarProps) {
    const firstDow = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const effEnd = selecting && startDate ? hoverDate : endDate;

    const cells: (Date | null)[] = [];
    for (let i = 0; i < firstDow; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) cells.push(new Date(year, month, d));

    return (
        <div className={cn(`${width} select-none`)}>
            {/* Navigation */}
            <div className="flex items-center justify-between mb-3">
                <button
                    onClick={onNavPrev}
                    className={cn(
                        "p-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-600/20 text-zinc-500 transition-colors",
                        !showPrev && "invisible pointer-events-none"
                    )}
                >
                    <ChevronLeft className="w-4 h-4 dark:text-gray-300" />
                </button>
                <span className="text-[13px] font-medium text-zinc-900 dark:text-gray-300">
                    {MONTHS[month]} {year}
                </span>
                <button
                    onClick={onNavNext}
                    className={cn(
                        "p-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-600/20 text-zinc-500 transition-colors",
                        !showNext && "invisible pointer-events-none"
                    )}
                >
                    <ChevronRight className="w-4 h-4 dark:text-gray-300" />
                </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 mb-1">
                {DAYS.map((d) => (
                    <div key={d} className="text-center text-[11px] font-medium text-zinc-400 py-1">
                        {d}
                    </div>
                ))}
            </div>

            {/* Day cells */}
            <div className="grid grid-cols-7">
                {cells.map((d, i) => {
                    if (!d) return <div key={`empty-${i}`} className="py-1.25" />;

                    const isDisabled = isAfterMaxDate(d, maxDate);
                    const isStart = sameDay(d, startDate);
                    const isEnd = !selecting && sameDay(d, endDate);
                    const isHoverEnd =
                        selecting && !!startDate && !!hoverDate &&
                        sameDay(d, hoverDate) && d > startDate;
                    const inRange =
                        !!startDate && !!effEnd && d > startDate && d < effEnd;
                    const isEdge = isStart || isEnd || isHoverEnd;
                    const isSingleDay = isStart && (sameDay(startDate, endDate) || !endDate);

                    return (
                        <div
                            key={d.getTime()}
                            onClick={() => {
                                if (isDisabled) return;
                                onPickDay(d);
                            }}
                            onMouseEnter={() => {
                                if (isDisabled) return;
                                onHoverDay(d);
                            }}
                            className={cn(
                                "relative text-center text-[13px] p-2  leading-4",
                                // range background strip (no rounding)
                                !isDisabled && inRange && "bg-zinc-100 dark:bg-zinc-800/50",
                                // start edge
                                !isDisabled && isStart && !isSingleDay && "bg-zinc-900 text-white rounded-l-md dark:bg-zinc-100 dark:text-zinc-900",
                                // end edge
                                !isDisabled && (isEnd || isHoverEnd) && "bg-zinc-900 text-white rounded-r-md dark:bg-zinc-100 dark:text-zinc-900",
                                // single day
                                !isDisabled && isSingleDay && "bg-zinc-900 text-white rounded-md dark:bg-zinc-100 dark:text-zinc-900",
                                // hover on non-selected
                                !isDisabled && !isEdge && !inRange && "hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md cursor-pointer",
                                // default color
                                !isDisabled && !isEdge && "text-zinc-800 dark:text-zinc-200",
                                isDisabled && "cursor-not-allowed text-zinc-300 dark:text-zinc-700"
                            )}
                        >
                            {d.getDate()}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}



//    <div
//                         key={d.getTime()}
//                         onClick={() => {
//                             if (isDisabled) return;
//                             onPickDay(d);
//                         }}
//                         onMouseEnter={() => {
//                             if (isDisabled) return;
//                             onHoverDay(d);
//                         }}
//                         className={cn(
//                             "relative text-center text-[13px] p-2  leading-4",
//                             // range background strip (no rounding)
//                             !isDisabled && inRange && "bg-zinc-100",
//                             // start edge
//                             !isDisabled && isStart && !isSingleDay && "bg-zinc-900 text-white rounded-l-md",
//                             // end edge
//                             !isDisabled && (isEnd || isHoverEnd) && "bg-zinc-900 text-white rounded-r-md",
//                             // single day
//                             !isDisabled && isSingleDay && "bg-zinc-900 text-white rounded-md",
//                             // hover on non-selected
//                             !isDisabled && !isEdge && !inRange && "hover:bg-zinc-100 rounded-md cursor-pointer",
//                             // default color
//                             !isDisabled && !isEdge && "text-zinc-800",
//                             isDisabled && "cursor-not-allowed text-zinc-300"
//                         )}
//                     >
//                         {d.getDate()}
//                     </div>
