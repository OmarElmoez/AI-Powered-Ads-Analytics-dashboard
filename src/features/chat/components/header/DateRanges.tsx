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
import { useState } from "react";
import { useTheme } from "@/providers/Theme";
import { useGetBrands } from "@/features/brands/hooks";
import { useAuthStore } from "@/features/auth/store";

const DateRanges = () => {
    const [searchParams] = useSearchParams();
    const [currentPeriodFrom, setCurrentPeriodFrom] = useState("");
    const [currentPeriodTo, setCurrentPeriodTo] = useState("Previous period");
    const [currentDisplayMobile, setCurrentDisplayMobile] = useState<"current" | "compare">("current");
    const [open, setOpen] = useState(false);
    const { brands } = useGetBrands();
    const user = useAuthStore((state) => state?.user);
    const { theme } = useTheme();
    const DATE_PREDIFINED_FROM = [
        "Today",
        "Yesterday",
        "Today and yesterday",
        "Last 7 days",
        "Last 14 days",
        "Last 28 days",
        "Last 30 days",
        "Last 365 days"
    ];
    const DATA_PREDIFINED_TO = ["Previous period", "Previous month", "Previous year"];
    const chatId = searchParams.get("chatId")
    const rangeFrom = useChatStore((s) => s.rangeFrom);
    const setRangeFrom = useChatStore((s) => s.setRangeFrom);

    const rangeTo = useChatStore((s) => s.rangeTo);
    const setRangeTo = useChatStore((s) => s.setRangeTo);


    const handlePredefinedRangeFrom = (label: string) => {
        const today = new Date();
        let start = new Date(today);
        let end = new Date(today);
        switch (label) {
            case "Today":
                break;

            case "Yesterday":
                end.setDate(today.getDate() - 1);
                start.setDate(today.getDate() - 1);
                break;

            case "Today and yesterday":
                end.setDate(today.getDate());
                start.setDate(today.getDate() - 1);
                break;

            case "Last 7 days":
                start.setDate(today.getDate() - 6);
                break;

            case "Last 14 days":
                start.setDate(today.getDate() - 13);
                break;

            case "Last 28 days":
                start.setDate(today.getDate() - 27);
                break;

            case "Last 30 days":
                start.setDate(today.getDate() - 29);
                break;

            case "Last 365 days": {
                start.setDate(end.getDate() - 364);
                break;
            }

        }

        const newRangeFrom = [
            {
                startDate: start,
                endDate: end,
                key: "selection",
            },
        ];

        setRangeFrom(newRangeFrom);

        handlePredefinedRangeTo(currentPeriodTo, newRangeFrom);


    };

    const handlePredefinedRangeTo = (
        label: string,
        newRangeFrom = rangeFrom
    ) => {
        switch (label) {
            case "Previous period": {

                const from = newRangeFrom[0];

                if (!from?.startDate || !from?.endDate) return;

                const startFrom = new Date(from.startDate);
                const endFrom = new Date(from.endDate);

                const duration =
                    endFrom.getTime() - startFrom.getTime();

                const end = new Date(startFrom);
                end.setDate(end.getDate() - 1);
                const start = new Date(end.getTime() - (duration));

                setRangeTo([
                    {
                        startDate: start,
                        endDate: end,
                        key: "selection",
                    },
                ]);
                break;
            }

            case "Previous month": {
                const from = newRangeFrom[0];
                if (!from?.startDate || !from?.endDate) return;

                const start = new Date(from.startDate);
                const end = new Date(from.endDate);

                start.setMonth(start.getMonth() - 1);
                end.setMonth(end.getMonth() - 1);

                setRangeTo([
                    {
                        startDate: start,
                        endDate: end,
                        key: "selection",
                    },
                ]);
                break;
            }

            case "Previous year": {
                const from = newRangeFrom[0];
                if (!from?.startDate || !from?.endDate) return;

                const start = new Date(from.startDate);
                const end = new Date(from.endDate);

                start.setFullYear(start.getFullYear() - 1);
                end.setFullYear(end.getFullYear() - 1);

                setRangeTo([
                    {
                        startDate: start,
                        endDate: end,
                        key: "selection",
                    },
                ]);
            }
        }
    }

    const handleChangeView = () => {
        if (currentDisplayMobile === "current") {
            setCurrentDisplayMobile("compare");
        } else {
            setCurrentDisplayMobile("current");
        }
    }

    const colorRange = theme === "light" ? ["#f4f4f5"] : ["#262626"];

    if (user?.organization_type === "Agency" && (!brands || brands?.filter((item) => item?.status === "Active").length === 0)) return

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    data-empty={true}
                    className="w-fit justify-start text-left font-normal "
                >
                    <CalendarIcon />
                    <div
                        className={cn("mt-2 text-sm hidden  lg:flex flex-wrap max-w-fit gap-2 -translate-y-1.5 text-muted-foreground ", chatId && "hidden!")}
                    >
                        <div>
                            {rangeFrom[0]?.startDate ? format(rangeFrom[0].startDate, "PP") : "__"} → {rangeFrom[0]?.endDate ? format(rangeFrom[0]?.endDate, "PP") : "__"}
                        </div>
                        <span className="text-black dark:text-white font-semibold">
                            vs
                        </span>

                        <div>
                            {rangeTo[0]?.startDate ? format(rangeTo[0].startDate, "PP") : "__"} → {rangeTo[0]?.endDate ? format(rangeTo[0]?.endDate, "PP") : "__"}
                        </div>
                    </div>



                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0 flex flex-col ">


                <section className="px-2 pt-2 flex justify-center" >
                    <Button
                        variant={"secondary"}
                        className="w-full"
                        onClick={handleChangeView}
                    >
                        {currentDisplayMobile === "current" ? "Go To Compare Period " : "Go To Current Period"}
                    </Button>
                </section>

                <section className="p-2 border-b flex  items-center justify-between gap-2 ">

                    <div className={cn(
                        currentDisplayMobile === "current" ? "flex" : "hidden",
                        "md:flex flex-col",
                        "p-3 bg-popover border border-accent-foreground text-sm rounded-md",
                        "w-full md:w-[51%]")}
                    >
                        <p>
                            Current Period
                        </p>
                        <p className="font-semibold text-[12px]">
                            {rangeFrom[0].startDate && rangeFrom[0].endDate && <>
                                {format(rangeFrom[0].startDate, "yyyy-MM-dd") + " - " + format(rangeFrom[0].endDate, "yyyy-MM-dd")}
                            </>}
                        </p>

                    </div>

                    <div className={cn("hidden md:flex justify-center")}>
                        <p className="border rounded-sm p-2 text-[10px] font-semibold">VS</p>
                    </div>

                    <div className={cn(
                        currentDisplayMobile === "compare" ? "flex" : "hidden",
                        "md:flex flex-col",
                        "p-3  bg-popover border border-accent-foreground text-sm rounded-md col-span-4",
                        "w-full md:w-[49%]")}
                    >
                        <p>
                            Compared Period
                        </p>
                        <p className="font-semibold text-[12px]">
                            {rangeTo[0].startDate && rangeTo[0].endDate && <>
                                {format(rangeTo[0].startDate, "yyyy-MM-dd") + " - " + format(rangeTo[0].endDate, "yyyy-MM-dd")}
                            </>}
                        </p>

                    </div>
                </section>

                <section className="flex gap-2 border-b">


                    <div className={cn(currentDisplayMobile === "current" ? "flex" : "hidden", "md:flex flex-col lg:flex-row")}>

                        <section className="flex max-w-[325px] flex-row lg:flex-col  max-h-[370px] overflow-y-auto scrollbar_small">

                            {DATE_PREDIFINED_FROM.map((label) => (
                                <Button
                                    variant={"ghost"}
                                    key={label}
                                    onClick={() => {
                                        handlePredefinedRangeFrom(label)
                                        setCurrentPeriodFrom(label);
                                    }}
                                    className={cn("rounded-none justify-start py-5", currentPeriodFrom === label && "bg-accent", label !== DATE_PREDIFINED_FROM[DATE_PREDIFINED_FROM.length - 1] && "border-b")}
                                >

                                    {label}
                                </Button>
                            ))}

                        </section>

                        <DateRange
                            ranges={rangeFrom}
                            onChange={(item) => {
                                const newRangeFrom = [item.selection];
                                setRangeFrom([item.selection])
                                setCurrentPeriodFrom("")
                                handlePredefinedRangeTo(currentPeriodTo, newRangeFrom)
                            }}
                            maxDate={new Date()}
                            showDateDisplay={false}
                            rangeColors={colorRange}
                        />

                    </div>

                    <div className={cn(currentDisplayMobile === "compare" ? "flex" : "hidden", "md:flex flex-col lg:flex-row")}>

                        <section className="flex max-w-[320px] flex-row translate-x-3 lg:translate-x-0  lg:flex-col max-h-[350px] overflow-y-auto scrollbar_small">

                            {DATA_PREDIFINED_TO.map((label) => (
                                <Button
                                    key={label}
                                    variant={"ghost"}
                                    onClick={() => {
                                        handlePredefinedRangeTo(label)
                                        setCurrentPeriodTo(label);
                                    }}
                                    className={cn("rounded-none justify-start py-5", currentPeriodTo === label && "bg-accent", label !== DATA_PREDIFINED_TO[DATA_PREDIFINED_TO.length - 1] && "border-b")}
                                >

                                    {label}
                                </Button>
                            ))}


                        </section>

                        <DateRange
                            ranges={rangeTo}
                            onChange={(item) => setRangeTo([item.selection])}
                            maxDate={new Date()}
                            showDateDisplay={false}
                            rangeColors={colorRange}
                        />

                    </div>

                </section>

                <div className="flex gap-2 justify-end p-3 ">
                    <Button variant={"outline"} onClick={() => setOpen(false)}>
                        Cancel
                    </Button>
                    <Button onClick={() => setOpen(false)}>
                        Apply
                    </Button>

                </div>
            </PopoverContent>
        </Popover >
    )
}

export default DateRanges