import { ArrowRight, ChevronsUpDown, Clock3 } from "lucide-react";
import type { InputHeaderProps, TLastType } from "./types";
import { formatDate, formatDateInputValue, getToday, isFutureDate, normalizeRange, normalizeRangeInput, parseDateInputValue, withDatePart } from "./helper";
import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Field } from "@/components/ui/field";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import TimeSelect from "./TimeSelect";


const InputHeader = ({
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    setSelecting,
    setActivePreset,
    setRightView,
    typeLast,
    setTypeLast,
    lastValue,
    setLastValue,
    include,
    setInclude
}: InputHeaderProps) => {
    const t = getToday();
    const [editingStartDate, setEditingStartDate] = useState(false);
    const [editingEndDate, setEditingEndDate] = useState(false);
    const [showTimeInputs, setShowTimeInputs] = useState(false);
    const startInputRef = useRef<HTMLInputElement>(null);
    const endInputRef = useRef<HTMLInputElement>(null);

    function applyLastRange(value: string, unit: TLastType, shouldInclude: boolean) {
        const amount = Number(value);
        if (!Number.isFinite(amount) || amount <= 0) return;

        const today = getToday();
        const now = new Date();
        const end = new Date(now);
        const start = new Date(now);

        switch (unit) {
            case "Minutes":
                start.setMinutes(start.getMinutes() - amount);
                break;
            case "Hours": {
                if (shouldInclude) {
                    end.setTime(now.getTime());
                } else {
                    end.setHours(now.getHours() - 1, 59, 59, 999);
                }
                start.setHours(now.getHours() - (amount), 0, 0, 0);
                break;
            }
            case "Days": {
                const mustDecrease = shouldInclude ? 0 : 1
                const endDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() - mustDecrease);
                end.setFullYear(endDay.getFullYear(), endDay.getMonth(), endDay.getDate());
                start.setTime(end.getTime());
                start.setDate(start.getDate() - (amount - mustDecrease));
                break;

            }
            case "Weeks": {
                if (shouldInclude) {
                    end.setFullYear(today.getFullYear(), today.getMonth(), today.getDate());
                } else {
                    const dayOfWeek = today.getDay();
                    const diffToLastSunday = dayOfWeek === 0 ? 7 : dayOfWeek;
                    const lastSunday = new Date(today);
                    lastSunday.setDate(today.getDate() - diffToLastSunday);
                    end.setFullYear(lastSunday.getFullYear(), lastSunday.getMonth(), lastSunday.getDate());
                }
                start.setTime(end.getTime());
                const currentDay = start.getDay();
                const diffToMonday = currentDay === 0 ? 6 : currentDay - 1;
                start.setDate(start.getDate() - diffToMonday);
                const weeksToSubtract = shouldInclude ? amount : (amount - 1);
                start.setDate(start.getDate() - (weeksToSubtract * 7));
                break;
            }
            case "Months": {
                if (shouldInclude) {
                    end.setFullYear(today.getFullYear(), today.getMonth(), today.getDate());
                } else {
                    const lastDayOfLastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
                    end.setFullYear(lastDayOfLastMonth.getFullYear(), lastDayOfLastMonth.getMonth(), lastDayOfLastMonth.getDate());
                }
                start.setTime(end.getTime());
                start.setDate(1);
                const monthsToSubtract = shouldInclude ? amount : (amount - 1);
                start.setMonth(start.getMonth() - monthsToSubtract);
                break;
            }
            case "Quarters": {
                if (shouldInclude) {
                    end.setFullYear(today.getFullYear(), today.getMonth(), today.getDate());
                } else {
                    const currentQuarterStartMonth = Math.floor(today.getMonth() / 3) * 3;
                    const lastDayOfLastQuarter = new Date(today.getFullYear(), currentQuarterStartMonth, 0);
                    end.setFullYear(lastDayOfLastQuarter.getFullYear(), lastDayOfLastQuarter.getMonth(), lastDayOfLastQuarter.getDate());
                }
                start.setTime(end.getTime());
                const quarterStartMonth = Math.floor(start.getMonth() / 3) * 3;
                start.setMonth(quarterStartMonth);
                start.setDate(1);
                const quartersToSubtract = shouldInclude ? amount : (amount - 1);
                start.setMonth(start.getMonth() - (quartersToSubtract * 3));
                break;
            }
            case "Years": {
                if (shouldInclude) {
                    end.setFullYear(today.getFullYear(), today.getMonth(), today.getDate());
                } else {
                    const lastDayOfLastYear = new Date(today.getFullYear() - 1, 11, 31);
                    end.setFullYear(lastDayOfLastYear.getFullYear(), lastDayOfLastYear.getMonth(), lastDayOfLastYear.getDate());
                }
                start.setTime(end.getTime());
                start.setMonth(0);
                start.setDate(1);
                const yearsToSubtract = shouldInclude ? amount : (amount - 1);
                start.setFullYear(start.getFullYear() - yearsToSubtract);
                break;
            }
        }
        if (unit !== "Hours" && unit !== "Minutes") {
            start.setHours(0, 0, 0, 0);
            end.setHours(23, 59, 59, 999);
        }
        const normalized = normalizeRange(start, end);
        setStartDate(normalized.start);
        setEndDate(normalized.end);
        setSelecting(false);
        setActivePreset(null)
        setRightView({ y: end.getFullYear(), m: end.getMonth() });
    }

    function handleDateInputChange(field: "start" | "end", value: string) {
        if (value.length < 10) return;

        const parsed = parseDateInputValue(value);
        if (!parsed || isNaN(parsed.getTime()) || isFutureDate(parsed, t)) return;

        if (field === "start") {
            const nextStart = withDatePart(startDate, parsed, 0, 0);
            const normalized = normalizeRangeInput(nextStart, endDate, field);
            setStartDate(normalized.start);
            setEndDate(normalized.end);
            setRightView({ y: parsed.getFullYear(), m: parsed.getMonth() });
        } else {
            const nextEnd = withDatePart(endDate, parsed, 23, 59);
            const normalized = normalizeRangeInput(startDate, nextEnd, field);
            setStartDate(normalized.start);
            setEndDate(normalized.end);
            setRightView({ y: parsed.getFullYear(), m: parsed.getMonth() });
        }
    }

    useEffect(() => {
        if (editingStartDate && startInputRef.current) {
            startInputRef.current.focus();
        }
    }, [editingStartDate]);

    useEffect(() => {
        if (editingEndDate && endInputRef.current) {
            endInputRef.current.focus();
        }
    }, [editingEndDate]);

    useEffect(() => {
        if (typeLast === null) return;
        applyLastRange(lastValue, typeLast, include!);
    }, [lastValue, include, typeLast]);




    switch (typeLast) {
        case null:
            return (
                <div className="mb-5 flex items-start gap-3">
                    <div className="flex-1 grid grid-cols-[minmax(0,1fr)_20px_minmax(0,1fr)] gap-x-3 gap-y-3">


                        {editingStartDate ? (
                            <Input
                                ref={startInputRef}
                                type="text"
                                id="data-picker-start"
                                placeholder="YYYY-MM-DD"
                                defaultValue={formatDateInputValue(startDate)}
                                className="h-9"
                                onChange={(e) => handleDateInputChange("start", e.currentTarget.value)}
                                onBlur={() => setEditingStartDate(false)}
                            />
                        ) : (
                            <button
                                type="button"
                                onClick={() => setEditingStartDate(true)}
                                className="w-full text-left text-[13px] dark:bg-input/30 text-zinc-900 dark:text-gray-200 border border-input py-1.75 pl-2 rounded-lg"
                            >
                                {formatDate(startDate) || <span className="text-zinc-400 dark:text-gray-200">YYYY-MM-DD</span>}
                            </button>
                        )}

                        <div className="flex items-center justify-center text-zinc-400">
                            <ArrowRight className="w-4 h-4" />
                        </div>

                        {editingEndDate ? (
                            <Input
                                ref={endInputRef}
                                type="text"
                                id="data-picker-end"
                                placeholder="YYYY-MM-DD"
                                defaultValue={formatDateInputValue(endDate)}
                                className="h-9"
                                onChange={(e) => { handleDateInputChange("end", e.currentTarget.value) }}
                                onBlur={() => { setEditingEndDate(false) }}
                            />
                        ) : (
                            <button
                                type="button"
                                onClick={() => setEditingEndDate(true)}
                                className="w-full text-left text-[13px] dark:bg-input/30 text-zinc-900 dark:text-gray-200 border  border-input py-1.75 pl-2 rounded-lg"
                            >
                                {formatDate(endDate) || <span className="text-zinc-400 dark:text-gray-200">YYYY-MM-DD</span>}
                            </button>
                        )}

                        {showTimeInputs && (
                            <>
                                <TimeSelect
                                    valueDate={startDate}
                                    setValueDate={setStartDate}
                                />


                                <div className="flex items-center justify-center text-zinc-400">
                                    <ArrowRight className="w-4 h-4" />
                                </div>

                                <TimeSelect
                                    valueDate={endDate}
                                    setValueDate={setEndDate}
                                />
                            </>
                        )}
                    </div>

                    <Button
                        type="button"
                        variant="outline"
                        className={cn(
                            "h-8 w-8.5 rounded-lg outline-none! border shrink-0 hover:bg-gray-300 cursor-pointer",
                            showTimeInputs && "bg-gray-300"
                        )}
                        onClick={() => {
                            if (showTimeInputs) {
                                setShowTimeInputs(false);
                                return;
                            }
                            setShowTimeInputs(true)
                        }}
                    >
                        <Clock3 className="w-5 h-5 text-zinc-600" />
                    </Button>
                </div>
            )
        default:
            return (
                <div className="mb-5">
                    <div className="flex items-center gap-3">
                        <span className="text-[13px] font-medium text-zinc-900dark:text-gray-200 shrink-0">Last</span>

                        <Input
                            type="text"
                            inputMode="numeric"
                            value={lastValue}
                            onChange={(e) => {
                                const nextValue = e.target.value.replace(/[^\d]/g, "");
                                setLastValue(nextValue);
                            }}
                            className="h-8 w-36 rounded-md border border-gray-700 text-[13px] text-zinc-900 dark:text-gray-200"
                        />

                        <div className="relative inline-block">
                            <select
                                value={typeLast}
                                onChange={(e) => {
                                    setTypeLast(e.target.value as TLastType)
                                    setActivePreset(null)
                                }}
                                className={cn("h-8 w-36 appearance-none rounded-md",
                                    "border border-gray-700 dark:bg-input/30 text-[13px] text-zinc-900 dark:text-gray-200 px-2 pr-8 outline-none")}
                            >
                                <option value="Minutes" className="text-black">Minutes</option>
                                <option value="Hours" className="text-black">Hours</option>
                                <option value="Days" className="text-black">Days</option>
                                <option value="Weeks" className="text-black">Weeks</option>
                                <option value="Months" className="text-black">Months</option>
                                <option value="Quarters" className="text-black">Quarters</option>
                                <option value="Years" className="text-black">Years</option>
                            </select>

                            <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
                                <ChevronsUpDown size={14} className="text-gray-500" />
                            </div>
                        </div>


                        <Field
                            orientation="horizontal"
                            className=" w-fit"
                        >
                            <Checkbox
                                checked={include!}
                                onCheckedChange={() => setInclude(!include)}
                                id="include-today"
                                disabled={typeLast === "Minutes"}
                                name="include-today"
                                className="rounded-[5px] data-[state=checked]:text-white dark:data-[state=checked]:text-black cursor-pointer"

                            />
                            <Label htmlFor="include-today text-[10px]">
                                {typeLast === "Minutes" ?
                                    "Include current minute" :
                                    typeLast === "Hours" ?
                                        "Include current hour" :
                                        typeLast === "Days" ?
                                            "Include today" :
                                            typeLast === "Months" ?
                                                "Include current month" :
                                                typeLast === "Weeks" ?
                                                    "Include current week" :
                                                    typeLast === "Quarters" ?
                                                        "Include current quarter" :
                                                        typeLast === "Years" ?
                                                            "Include current year" :
                                                            ""
                                }

                            </Label>
                        </Field>

                    </div>
                </div>
            )
    }

}

export default InputHeader


