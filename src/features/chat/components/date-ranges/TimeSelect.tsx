import { Clock3 } from "lucide-react";
import { useRef, useState, type Dispatch, type SetStateAction } from "react";
import { parse, set, isValid } from "date-fns";
import { formatTimeToInput } from "./helper";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const TimeSelect = ({
    valueDate,
    setValueDate
}: {
    valueDate: Date | null,
    setValueDate: Dispatch<SetStateAction<Date | null>>
}) => {

    const [open, setOpen] = useState<boolean>(false)
    const inputRef = useRef<HTMLInputElement>(null);
    const TIME_OPTIONS = Array.from({ length: 48 }, (_, index) => {
        const hours = Math.floor(index / 2);
        const minutes = index % 2 === 0 ? 0 : 30;
        const label = new Intl.DateTimeFormat("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        }).format(new Date(2000, 0, 1, hours, minutes));

        return label;
    });

    const handleTimeChange = (inputValue: string) => {
        if (!inputValue) return;
        let timeString = inputValue.toLowerCase().trim();
        if (!timeString.includes("am") && !timeString.includes("pm")) {
            timeString += " am";
        }

        const formats = ["h:mm a", "h:m a", "h a", "HH:mm"];

        let parsedTime: Date | null = null;

        for (const fmt of formats) {
            const attempt = parse(timeString, fmt, new Date());
            if (isValid(attempt)) {
                parsedTime = attempt;
                break;
            }
        }
        if (parsedTime && isValid(parsedTime)) {
            setValueDate((currentDate) => {
                const baseDate = currentDate || new Date();


                return set(baseDate, {
                    hours: parsedTime!.getHours(),
                    minutes: parsedTime!.getMinutes(),
                    seconds: 0,
                    milliseconds: 0,
                });
            });
        }
    };

    const handleSelectTime = (time: string) => {
        if (inputRef.current) {
            inputRef.current.value = time;
        }
        handleTimeChange(time);
        setOpen(false);
    };


    return (

        <div className="relative w-full">
            <Clock3 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-20" />

            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger></PopoverTrigger>
                <Input
                    ref={inputRef}
                    type="text"
                    placeholder="HH:mm"
                    className="pl-10"
                    defaultValue={formatTimeToInput(valueDate)}
                    onChange={(e) => {
                        handleTimeChange(e.currentTarget.value);
                    }}
                    onClick={() => setOpen(true)}
                />

                <PopoverContent
                    align="start"
                    className="p-0 w-[120px] mt-2.5"
                    onOpenAutoFocus={(e) => e.preventDefault()}
                    onInteractOutside={(e) => {
                        if (e.target === inputRef.current) {
                            e.preventDefault();
                        }
                    }}
                >
                    <div className="flex flex-col max-h-[250px] overflow-y-auto p-1 custom-scrollbar">
                        {TIME_OPTIONS.map((time) => (
                            <button
                                key={time}
                                type="button"
                                className="flex w-full items-center rounded-sm px-3 py-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground transition-colors text-left"
                                onClick={() => handleSelectTime(time)}
                            >
                                {time}
                            </button>
                        ))}
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    )
}

export default TimeSelect