
import { useEffect, useState } from "react";
import { CalendarIcon, ChevronDown } from "lucide-react";
import Calendar from "./Calendar";
import InputHeader from "./InputHeader";
import { finalFormat, formatSmartDate, getToday, isFutureDate, normalizeRange, withDatePart } from "./helper";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import SidebarDateRanges from "./SidebarDateRanges";
import type { Preset, TActivePreset, TCurrentView, TLastType } from "./types";
import { useDateStore } from "../../store/dateRange";
import CompareDate from "./CompareDate";
import { cn } from "@/lib/utils";
import { useSearchParams } from "react-router-dom";


export default function DateRanges() {
    const [searchParams] = useSearchParams();
    const chatId = searchParams.get("chatId");
    const {
        finalStartDate,
        finalEndDate,
        setDates,
        finalActivePerset,
        finalCurrentView,
        finalTypeLast,
        finalLastValue,
        finalInclude
    } = useDateStore()

    const [open, setOpen] = useState(false);
    const t = getToday();
    const [startDate, setStartDate] = useState<Date | null>(
        finalStartDate
    );
    const [endDate, setEndDate] = useState<Date | null>(
        finalEndDate
    );
    const [hoverDate, setHoverDate] = useState<Date | null>(null);
    const [selecting, setSelecting] = useState(false);
    const [activePreset, setActivePreset] = useState<TActivePreset>(finalActivePerset);
    const [currentView, setCurrentView] = useState<TCurrentView>(finalCurrentView);
    const [typeLast, setTypeLast] = useState<TLastType>(finalTypeLast);
    const [lastValue, setLastValue] = useState(finalLastValue);
    const [include, setInclude] = useState<boolean | null>(null);
    const [rightView, setRightView] = useState({
        y: finalEndDate?.getFullYear() ?? t.getFullYear(),
        m: finalEndDate?.getMonth() ?? t.getMonth(),
    });


    const leftView = (() => {
        let m = rightView.m - 1;
        let y = rightView.y;
        if (m < 0) {
            m = 11;
            y--;
        }
        return { y, m };
    })();

    function navPrev() {
        setRightView((v) => {
            const m = v.m === 0 ? 11 : v.m - 1;
            const y = v.m === 0 ? v.y - 1 : v.y;
            return { y, m };
        });
    }

    function navNext() {
        const currentMonth = new Date(t.getFullYear(), t.getMonth(), 1);
        const nextMonth = new Date(rightView.y, rightView.m + 1, 1);
        if (nextMonth > currentMonth) return;

        setRightView((v) => {
            const m = v.m === 11 ? 0 : v.m + 1;
            const y = v.m === 11 ? v.y + 1 : v.y;
            return { y, m };
        });
    }


    function pickDay(d: Date) {
        if (isFutureDate(d, t)) return;

        if (!selecting || !startDate) {
            const newStart = withDatePart(null, d, 0, 0);
            const newEnd = withDatePart(null, d, 23, 59);
            setTypeLast(null)
            setCurrentView("current")
            setStartDate(newStart);
            setEndDate(newEnd);
            setSelecting(true);
            setActivePreset("Custom Range");
            return;
        }

        if (d < startDate) {
            const nextStart = withDatePart(null, d, 0, 0);
            const nextEnd = new Date(startDate);
            nextEnd.setHours(23, 59, 59, 999);

            const normalized = normalizeRange(nextStart, nextEnd);
            setStartDate(normalized.start);
            setEndDate(normalized.end);
        } else {
            const nextEnd = withDatePart(null, d, 23, 59);
            setEndDate(nextEnd);
        }

        setSelecting(false);
        setTypeLast(null)
    }


    function applyPreset(p: Preset) {
        if (p.typeLast === "Hours" || p.typeLast === "Minutes") {
            setInclude(true)
        } else if (p.typeLast === "Days" || p.typeLast === "Months" || p.typeLast === "Weeks" || p.typeLast === "Quarters" || p.typeLast === "Years") {
            setInclude(false)
        }
        if (!p.getRange) return
        const { start, end } = p.getRange();

        const isPreciseTime = p.label.toLowerCase().includes('minutes') ||
            p.label.toLowerCase().includes('hours')

        if (!isPreciseTime) {
            start.setHours(0, 0, 0, 0);
            end.setHours(23, 59, 59, 999);
        }
        setStartDate(start);
        setEndDate(end);
        setSelecting(false);
        setActivePreset(p.label);
        setRightView({ y: end.getFullYear(), m: end.getMonth() });
    }

    useEffect(() => {
        if (!include) {
            setInclude(finalInclude)
            return
        }
    }, []);

    const canNavigateNext =
        rightView.y < t.getFullYear() ||
        (rightView.y === t.getFullYear() && rightView.m < t.getMonth());


    return (
        <div className="flex items-center gap-3">
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        data-empty={true}
                        className="justify-start items-center text-left text-gray-700 shadow-md text-[13px] gap-1"
                    >
                        <CalendarIcon className="w-3.5! h-3.5! dark:text-gray-200" />
                        <p className={cn(
                            chatId ? "hidden" : "hidden md:block",
                            "dark:text-gray-200"
                            )}>
                            {finalFormat(
                                finalStartDate,
                                finalEndDate,
                                finalCurrentView,
                                finalTypeLast,
                                finalLastValue,
                                finalActivePerset,
                                finalInclude!
                            )}
                        </p>
                        <ChevronDown className={cn("w-3.5! h-3.5! dark:text-gray-200", chatId ? "hidden" : "hidden md:block")} />
                    </Button>
                </PopoverTrigger>

                <PopoverContent
                    className="w-[350px] sm:w-[550px] md:w-195 p-0 flex flex-col ml-5 overflow-x-auto"
                    align="end"
                >
                    <div className="inline-flex shadow-sm text-sm  bg-gray-50 dark:bg-[#0b0b0b]">
                        <SidebarDateRanges
                            activePreset={activePreset}
                            setActivePreset={setActivePreset}
                            setStartDate={setStartDate}
                            setEndDate={setEndDate}
                            applyPreset={applyPreset}
                            currentView={currentView}
                            setCurrentView={setCurrentView}
                            typeLast={typeLast}
                            setTypeLast={setTypeLast}
                            lastValue={lastValue}
                            setLastValue={setLastValue}
                        />

                        <div className="p-4 flex flex-col rounded-md border bg-white dark:bg-[#1a1a1a]">

                            <InputHeader
                                startDate={startDate}
                                setStartDate={setStartDate}
                                endDate={endDate}
                                setEndDate={setEndDate}
                                setSelecting={setSelecting}
                                setActivePreset={setActivePreset}
                                setRightView={setRightView}
                                typeLast={typeLast}
                                setTypeLast={setTypeLast}
                                lastValue={lastValue}
                                setLastValue={setLastValue}
                                include={include}
                                setInclude={setInclude}
                            />
                            <div className="flex gap-6  min-h-74">
                                <Calendar
                                    year={leftView.y}
                                    month={leftView.m}
                                    startDate={startDate}
                                    endDate={endDate}
                                    hoverDate={hoverDate}
                                    selecting={selecting}
                                    onPickDay={pickDay}
                                    onHoverDay={setHoverDate}
                                    onNavPrev={navPrev}
                                    onNavNext={navNext}
                                    maxDate={t}
                                    showPrev={true}
                                    showNext={false}
                                />
                                <Calendar
                                    year={rightView.y}
                                    month={rightView.m}
                                    startDate={startDate}
                                    endDate={endDate}
                                    hoverDate={hoverDate}
                                    selecting={selecting}
                                    onPickDay={pickDay}
                                    onHoverDay={setHoverDate}
                                    onNavPrev={navPrev}
                                    onNavNext={navNext}
                                    maxDate={t}
                                    showPrev={false}
                                    showNext={canNavigateNext}
                                />
                            </div>

                            <div className="flex justify-between items-center gap-2 mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-500">
                                <div className="text-[13px] font-medium text-gray-500 dark:text-gray-300">
                                    {formatSmartDate(startDate, endDate)}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="sm" onClick={() => setOpen(false)}>
                                        Cancel
                                    </Button>
                                    <Button
                                        size="sm"
                                        className="bg-zinc-900 dark:bg-zinc-700 dark:hover:bg-zinc-600 dark:border hover:bg-zinc-800 text-white"
                                        disabled={!startDate || !endDate}
                                        onClick={() => {
                                            if (!startDate || !endDate) return
                                            setDates(
                                                startDate,
                                                endDate,
                                                activePreset,
                                                currentView,
                                                typeLast,
                                                lastValue,
                                                include!
                                            );
                                            setOpen(false)
                                        }}
                                    >
                                        Apply
                                    </Button>
                                </div>

                            </div>
                        </div>
                    </div>
                </PopoverContent>
            </Popover>

            <CompareDate />

        </div>
    );
}
