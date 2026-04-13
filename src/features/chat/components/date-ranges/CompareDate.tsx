import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { ArrowLeft, CalendarSync, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react'
import { useDateStore } from '../../store/dateRange';
import { COMPAREOPTIONS } from './constant';
import { formatSmartDate, getToday, isFutureDate, normalizeRange, withDatePart } from './helper';
import { cn } from '@/lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import InputHeaderCustom from './InputHeaderCustom';
import Calendar from './Calendar';
import { useSearchParams } from 'react-router-dom';

const CompareDate = () => {
    const [searchParams] = useSearchParams();
    const chatId = searchParams.get("chatId");
    const [openCompare, setOpenCompare] = useState(false);
    const [openCustomCompare, setOpenCustomCompare] = useState(false);
    const {
        finalStartDateCompare,
        finalEndDateCompare,
        compareOption,
        setCompareOption,
        setCompareDates
    } = useDateStore()

    const t = getToday();
    const [startDateCompare, setStartDateCompare] = useState<Date | null>(finalStartDateCompare);
    const [endDateCompare, setEndDateCompare] = useState<Date | null>(finalEndDateCompare);

    const [hoverDate, setHoverDate] = useState<Date | null>(null);
    const [selecting, setSelecting] = useState(false);
    const [rightView, setRightView] = useState({
        y: finalEndDateCompare?.getFullYear() ?? t.getFullYear(),
        m: finalEndDateCompare?.getMonth() ?? t.getMonth(),
    });


    useEffect(() => {
        if (!openCustomCompare) return;

        setStartDateCompare(finalStartDateCompare);
        setEndDateCompare(finalEndDateCompare);
        setSelecting(false);
        setHoverDate(null);
        setRightView({
            y: finalEndDateCompare?.getFullYear() ?? t.getFullYear(),
            m: finalEndDateCompare?.getMonth() ?? t.getMonth(),
        });
    }, [openCustomCompare, finalStartDateCompare, finalEndDateCompare]);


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

        if (!selecting || !startDateCompare) {
            const newStart = withDatePart(null, d, 0, 0);
            const newEnd = withDatePart(null, d, 23, 59);

            setStartDateCompare(newStart);
            setEndDateCompare(newEnd);
            setSelecting(true);
            return;
        }

        if (d < startDateCompare) {
            const nextStart = withDatePart(null, d, 0, 0);
            const nextEnd = new Date(startDateCompare);
            nextEnd.setHours(23, 59, 59, 999);

            const normalized = normalizeRange(nextStart, nextEnd);
            setStartDateCompare(normalized.start);
            setEndDateCompare(normalized.end);
        } else {
            const nextEnd = withDatePart(null, d, 23, 59);
            setEndDateCompare(nextEnd);
        }

        setSelecting(false);
    }

    const canNavigateNext =
        rightView.y < t.getFullYear() ||
        (rightView.y === t.getFullYear() && rightView.m < t.getMonth());

    console.log(finalStartDateCompare, 'startDate Compare')
    console.log(finalEndDateCompare, 'final startDate comp')


    return (
        <>
            <DropdownMenu open={openCompare} onOpenChange={setOpenCompare}>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="outline"
                        className="justify-start items-center text-left text-gray-700 bg-white shadow-md text-[13px] gap-1"
                    >
                        <CalendarSync className="w-3.5! h-3.5! mt-0.5" />
                        <p className={cn(chatId && "hidden")}>{compareOption === "No comparison" ? "No comparison" : formatSmartDate(finalStartDateCompare, finalEndDateCompare)}</p>
                        <ChevronDown  className={cn(chatId && "hidden w-3.5! h-3.5! mt-0.5")} />
                    </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                    align="start"
                    className="min-w-60 rounded-xl border border-zinc-200 bg-white p-2 shadow-xl"
                >
                    {COMPAREOPTIONS.map((option) => (
                        <DropdownMenuItem
                            key={option}
                            onSelect={() => {
                                setCompareOption(option)
                                if (option === "Custom") {
                                    setOpenCustomCompare(true)
                                }

                            }}
                            className={cn(
                                "min-h-8 rounded-lg px-2 text-[13px] text-zinc-700 outline-none transition-colors mt-0.5",
                                option === compareOption && "bg-zinc-200 font-semibold text-zinc-900",
                            )}
                        >
                            {option}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>

            <Popover open={openCustomCompare}>
                <PopoverTrigger asChild>
                    <button className='-ml-3'></button>
                </PopoverTrigger>
                <PopoverContent
                    align="end"
                    className="w-auto p-0 flex flex-col mt-4"
                >

                    <div className=" pt-2 pb-1 px-2 border-b">

                        <Button
                            variant={"ghost"}
                            className="text-gray-900 outline-none! pb-1 w-full justify-start text-[12px]"
                            size={"sm"}
                            onClick={() => {
                                setOpenCustomCompare(false)
                                setOpenCompare(true)
                            }}
                        >
                            <ArrowLeft className=" text-gray-600 mt-px w-3.5!" />Back
                        </Button>
                    </div>

                    <InputHeaderCustom
                        startDateCompare={startDateCompare}
                        setStartDateCompare={setStartDateCompare}
                        endDateCompare={endDateCompare}
                        setEndDateCompare={setEndDateCompare}
                        normalizeRange={normalizeRange}
                        setSelecting={setSelecting}
                        setRightView={setRightView}
                    />

                    <div className="p-4 flex flex-col">
                        <div className="flex gap-6 ">
                            <Calendar
                                year={rightView.y}
                                month={rightView.m}
                                startDate={startDateCompare}
                                endDate={endDateCompare}
                                hoverDate={hoverDate}
                                selecting={selecting}
                                onPickDay={pickDay}
                                onHoverDay={setHoverDate}
                                onNavPrev={navPrev}
                                onNavNext={navNext}
                                maxDate={t}
                                showPrev={true}
                                showNext={canNavigateNext}
                                width="w-full"
                            />
                        </div>

                        <div className="flex justify-end items-center gap-2 mt-5 pt-4 border-t border-zinc-100">
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm" onClick={() => setOpenCustomCompare(false)}>
                                    Cancel
                                </Button>
                                <Button
                                    size="sm"
                                    className="bg-zinc-900 hover:bg-zinc-800 text-white"
                                    disabled={!startDateCompare || !endDateCompare}
                                    onClick={() => {
                                        if (!startDateCompare || !endDateCompare) return
                                        setCompareDates(startDateCompare, endDateCompare);
                                        setOpenCustomCompare(false)
                                    }}
                                >
                                    Apply
                                </Button>
                            </div>

                        </div>
                    </div>
                </PopoverContent>
            </Popover>
        </>
    )
}

export default CompareDate