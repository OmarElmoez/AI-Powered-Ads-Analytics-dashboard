import { useState } from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { IProptsSidebarDareRanges } from "./types";
import { buildBFCM, buildDynamicQuarters, buildPresetsLastDays, buildPresetsLastTime, buildPresetsLastWeekMonthYear, buildPresetsToDate, buildPresetsTodayAndYesterday } from "./helper";
import { Button } from "@/components/ui/button";


const CustomButton = ({ p, onClick, activePreset, icon = false }: any) => {
    const [hoverActive, setHoverActive] = useState(false)
    return <button
        key={p.label}
        onClick={() => onClick()}
        className={cn(
            "text-left px-2 py-1.5 text-[12px] text-zinc-600 dark:text-gray-300 hover:bg-zinc-100 dark:hover:bg-[#161616]",
            "font-semibold transition-colors outline-none! rounded-md cursor-pointer",
            activePreset && "bg-zinc-200 dark:bg-[#161616] text-gray-600",
            "flex items-center justify-between"
        )}
        onMouseEnter={() => setHoverActive(true)}
        onMouseLeave={() => setHoverActive(false)}
    >
        {p.label}
        {icon && hoverActive &&
            <ChevronRight size={15} />
        }
    </button>
}
const SidebarDateRanges = ({
    activePreset,
    applyPreset,
    setActivePreset,
    setStartDate,
    setEndDate,
    currentView,
    setCurrentView,
    typeLast,
    setTypeLast,
    lastValue,
    setLastValue
}: IProptsSidebarDareRanges) => {

    const presetsTodayAndYesterday = buildPresetsTodayAndYesterday();
    const presetsLastDays = buildPresetsLastDays();
    const presetsLastTime = buildPresetsLastTime();
    const presetsLastWeekMonthYear = buildPresetsLastWeekMonthYear();
    const presetsDynamicQuarters = buildDynamicQuarters();
    const presetsToDate = buildPresetsToDate()
    const presetsBFCM = buildBFCM();


    switch (currentView) {
        case "current":
            return (<div className="w-30 md:w-44 py-3 flex flex-col gap-1 shrink-0 ">
                <div className="flex flex-col gap-1 px-2 border-b pb-2">
                    {presetsTodayAndYesterday?.map((p) => (
                        <CustomButton
                            key={p.label}
                            p={p}
                            onClick={() => {
                                applyPreset(p)
                                setTypeLast(null)
                            }}
                            activePreset={activePreset === p.label}
                        />
                    ))}
                </div>

                <div className="flex flex-col gap-1 px-2 border-b py-2">
                    <CustomButton
                        p={{ label: "Last" }}
                        onClick={() => {
                            setCurrentView("last")
                        }}
                        activePreset={false}
                        icon={true}
                    />
                    <CustomButton
                        p={{ label: "Period to date" }}
                        onClick={() => {
                            setCurrentView("PeriodToDate")
                        }}
                        activePreset={false}
                        icon={true}
                    />
                </div>


                <div className="flex flex-col gap-1 px-2 border-b py-2">
                    <CustomButton
                        p={{ label: "Black Friday Cyber Monday" }}
                        onClick={() => {
                            setCurrentView("BFCM")
                        }}
                        activePreset={false}
                        icon={true}
                    />
                    <CustomButton
                        p={{ label: "Quarters" }}
                        onClick={() => {
                            setCurrentView("Quarters")
                        }}
                        activePreset={false}
                        icon={true}
                    />
                </div>

                <div className="flex flex-col gap-1 px-2 py-2">
                    <CustomButton
                        p={{ label: "Custom Range" }}
                        onClick={() => {
                            if (activePreset !== "Custom Range") {
                                setTypeLast(null)
                                setActivePreset("Custom Range")
                                setStartDate(null)
                                setEndDate(null)
                            }

                        }}
                        activePreset={activePreset === "Custom Range"}
                    />
                </div>
            </div>)

        case "last":
            return (
                <div className="w-44 py-3 flex flex-col shrink-0 ">
                    <div className="px-2 border-b py-1 text-left">
                        <Button
                            variant={"ghost"}
                            className="text-gray-900 w-fit outline-none! pb-1 dark:text-gray-300"
                            size={"sm"}
                            onClick={() => setCurrentView("current")}
                        >
                            <ArrowLeft className=" text-gray-600 dark:text-gray-300" />Last
                        </Button>
                    </div>

                    <div className="flex flex-col gap-0.5 px-2 border-b py-2">
                        {presetsLastTime?.map((p) => (
                            <CustomButton
                                key={p.label}
                                p={p}
                                onClick={() => {
                                    setTypeLast(p.typeLast || null)
                                    setLastValue(p.lastValue)
                                    applyPreset(p)
                                }}
                                activePreset={lastValue === p.lastValue && p.label.toLowerCase().includes(typeLast?.toLowerCase() as string)}
                            />
                        ))}
                    </div>

                    <div className="flex flex-col gap-0.5 px-2 border-b py-2">
                        {presetsLastDays?.map((p) => (
                            <CustomButton
                                key={p.label}
                                p={p}
                                onClick={() => {
                                    setTypeLast(p.typeLast || null)
                                    setLastValue(p.lastValue)
                                    applyPreset(p)
                                }}
                                activePreset={lastValue === p.lastValue && typeLast === "Days"}
                            />
                        ))}
                    </div>

                    <div className="flex flex-col gap-0.5 px-2 py-2">
                        {presetsLastWeekMonthYear?.map((p) => (
                            <CustomButton
                                key={p.label}
                                p={p}
                                onClick={() => {
                                    applyPreset(p)
                                    setTypeLast(p.typeLast || null)
                                    setLastValue(p.lastValue)
                                }}
                                activePreset={lastValue === p.lastValue && p.label.toLowerCase().includes(typeLast?.toLowerCase()?.slice(0, 3) as string)}
                            />
                        ))}
                    </div>
                </div>
            )
        case "PeriodToDate":
            return (
                <div className="w-44 py-3 flex flex-col shrink-0 ">

                    <div className="px-2 border-b py-1 text-left">
                        <Button
                            variant={"ghost"}
                            className="text-gray-900 w-fit outline-none! pb-1 dark:text-gray-300"
                            size={"sm"}
                            onClick={() => setCurrentView("current")}
                        >
                            <ArrowLeft className=" text-gray-600 dark:text-gray-300" />Period to date
                        </Button>
                    </div>

                    <div className="flex flex-col gap-1 px-2 py-2">
                        {presetsToDate?.map((p) => (
                            <CustomButton
                                key={p.label}
                                p={p}
                                onClick={() => {
                                    applyPreset(p)
                                    setTypeLast(null)
                                }}
                                activePreset={activePreset === p.label}
                            />

                        ))}
                    </div>
                </div>
            )

        case "Quarters":
            return (
                <div className="w-44 py-3 flex flex-col shrink-0 ">
                    <div className="px-2 border-b py-1 text-left">
                        <Button
                            variant={"ghost"}
                            className="text-gray-900 w-fit outline-none! pb-1 dark:text-gray-300"
                            size={"sm"}
                            onClick={() => setCurrentView("current")}
                        >
                            <ArrowLeft className=" text-gray-600 dark:text-gray-300" />Quarters
                        </Button>
                    </div>

                    <div className="flex flex-col gap-1 px-2 py-2">
                        {presetsDynamicQuarters?.map((p) => (
                            <CustomButton
                                key={p.label}
                                p={p}
                                onClick={() => {
                                    applyPreset(p)
                                    setTypeLast(null)
                                }}
                                activePreset={activePreset === p.label}
                            />

                        ))}
                    </div>
                </div>
            )

        case "BFCM":
            return (
                <div className="w-44 py-3 flex flex-col shrink-0 ">
                    <div className="px-2 border-b py-1 text-left">
                        <Button
                            variant={"ghost"}
                            className="text-gray-900 w-fit outline-none! pb-1 dark:text-gray-300"
                            size={"sm"}
                            onClick={() => setCurrentView("current")}
                        >
                            <ArrowLeft className=" text-gray-600 dark:text-gray-300" />BFCM
                        </Button>
                    </div>

                    <div className="flex flex-col gap-1 px-2 py-2">
                        {presetsBFCM?.map((p) => (
                            <CustomButton
                                key={p.label}
                                p={p}
                                onClick={() => {
                                    applyPreset(p)
                                    setTypeLast(null)
                                }}
                                activePreset={activePreset === p.label}
                            />

                        ))}
                    </div>
                </div>
            )
    }

}

export default SidebarDateRanges