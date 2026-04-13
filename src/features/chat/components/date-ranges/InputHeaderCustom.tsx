import { Input } from "@/components/ui/input";
import { formatDate, formatDateInputValue, getToday, isFutureDate, normalizeRangeInput, parseDateInputValue, withDatePart } from "./helper";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { InputHeaderCustomProps } from "./types";
import TimeSelect from "./TimeSelect";


const InputHeaderCustom = ({
    startDateCompare,
    setStartDateCompare,
    endDateCompare,
    setEndDateCompare,
    setRightView
}: InputHeaderCustomProps) => {
    const t = getToday();
    const [editingStartDate, setEditingStartDate] = useState(false);
    const [editingEndDate, setEditingEndDate] = useState(false);
    const [showTimeInputs, setShowTimeInputs] = useState(false);
    const startInputRef = useRef<HTMLInputElement>(null);
    const endInputRef = useRef<HTMLInputElement>(null);


    function handleDateInputChange(field: "start" | "end", value: string) {
        if (value.length < 10) return;

        const parsed = parseDateInputValue(value);
        if (!parsed || isNaN(parsed.getTime()) || isFutureDate(parsed, t)) return;

        if (field === "start") {
            const nextStart = withDatePart(startDateCompare, parsed, 0, 0);
            const normalized = normalizeRangeInput(nextStart, endDateCompare, field);
            setStartDateCompare(normalized.start);
            setEndDateCompare(normalized.end);
            setRightView({ y: parsed.getFullYear(), m: parsed.getMonth() });
        } else {
            const nextEnd = withDatePart(endDateCompare, parsed, 23, 59);
            const normalized = normalizeRangeInput(startDateCompare, nextEnd, field);
            setStartDateCompare(normalized.start);
            setEndDateCompare(normalized.end);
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

    return (
        <div className="flex items-start gap-3 pt-4 px-4 w-full ">
            <div className="flex flex-col gap-3 w-full">
                <div className="flex justify-between w-full  gap-2">
                    {editingStartDate ? (
                        <Input
                            ref={startInputRef}
                            type="text"
                            id="data-picker-compare-start"
                            placeholder="YYYY-MM-DD"
                            defaultValue={formatDateInputValue(startDateCompare)}
                            className="h-9"
                            onChange={(e) => handleDateInputChange("start", e.target.value)}
                            onBlur={() => setEditingStartDate(false)}
                        />
                    ) : (
                        <button
                            type="button"
                            onClick={() => setEditingStartDate(true)}
                            className="w-full text-left text-[13px] dark:bg-input/30 text-zinc-900 dark:text-gray-200 border border-input py-1.75 pl-2 rounded-sm"
                        >
                            {formatDate(startDateCompare) || <span className="text-zinc-400">Start date</span>}
                        </button>
                    )}

                    <div className="flex items-center justify-center text-zinc-400">
                        <ArrowRight className="w-4 h-4" />
                    </div>

                    {editingEndDate ? (
                        <Input
                            ref={endInputRef}
                            type="text"
                            id="data-picker-compare-end"
                            placeholder="YYYY-MM-DD"
                            defaultValue={formatDateInputValue(endDateCompare)}
                            className="h-9"
                            onChange={(e) => handleDateInputChange("end", e.target.value)}
                            onBlur={() => setEditingStartDate(false)}
                        />
                    ) : (
                        <button
                            type="button"
                            onClick={() => setEditingEndDate(true)}
                            className="w-full text-left text-[13px] dark:bg-input/30 text-zinc-900 dark:text-gray-200 border border-input py-1.75 pl-2 rounded-sm"
                        >
                            {formatDate(endDateCompare) || <span className="text-zinc-400">End date</span>}
                        </button>
                    )}
                </div>
                <div >
                    {showTimeInputs && (
                        <div className="flex max-w-full justify-between items-center gap-2">
                            <TimeSelect
                                valueDate={startDateCompare}
                                setValueDate={setStartDateCompare}
                            />


                            <div className="flex items-center justify-center text-zinc-400">
                                <ArrowRight className="w-4 h-4" />
                            </div>

                            <TimeSelect
                                valueDate={endDateCompare}
                                setValueDate={setEndDateCompare}
                            />
                        </div>
                    )}
                </div>
            </div>


            <Button
                type="button"
                variant="outline"
                className={cn(
                    "h-8.5 w-9 rounded-lg outline-none! border shrink-0 hover:bg-gray-300 cursor-pointer",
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
}

export default InputHeaderCustom