import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
    startOfMonth,
    endOfMonth,
    subMonths,
    differenceInDays,
    subDays,
    subYears
} from 'date-fns';
import type { TActivePreset, TCompareOption, TCurrentView, TLastType } from '../components/date-ranges/types';
import { buildPresetsToDate, buildPresetsTodayAndYesterday, calculateLastRange, getBlackFriday } from '../components/date-ranges/helper';


interface DateState {
    finalStartDate: Date;
    finalEndDate: Date;
    finalStartDateCompare: Date;
    finalEndDateCompare: Date;
    compareOption: TCompareOption;
    finalActivePerset: TActivePreset;
    finalCurrentView: TCurrentView;
    finalTypeLast: TLastType;
    finalLastValue: string;
    finalInclude: boolean | null
    setDates: (
        start: Date,
        end: Date,
        activePerset: TCompareOption,
        currentView: TCurrentView,
        typeLast: TLastType,
        lastValue: string,
        include: boolean
    ) => void;
    setCompareOption: (option: TCompareOption) => void;
    setCompareDates: (start: Date, end: Date) => void;
}

export const useDateStore = create<DateState>()(
    persist(
        (set, get) => ({
            finalStartDate: startOfMonth(new Date()),
            finalEndDate: new Date(),
            finalStartDateCompare: startOfMonth(subMonths(new Date(), 1)),
            finalEndDateCompare: endOfMonth(subMonths(new Date(), 1)),
            compareOption: "Previous period",
            finalActivePerset: "Custom Range",
            finalCurrentView: "current",
            finalTypeLast: null,
            finalLastValue: "1",
            finalInclude: null,
            setDates: (start, end, activePerset, currentView, typeLast, lastValue, include) => {
                set({
                    finalStartDate: start,
                    finalEndDate: end,
                    finalActivePerset: activePerset,
                    finalCurrentView: currentView,
                    finalTypeLast: typeLast,
                    finalLastValue: lastValue,
                    finalInclude: include
                });
                const { compareOption } = get();
                const updatedCompare = calculateComparison(
                    start,
                    end,
                    compareOption
                );
                if (updatedCompare) {
                    set(updatedCompare);
                }
            },

            setCompareOption: (option) => {
                const { finalStartDate, finalEndDate } = get();
                set({ compareOption: option });
                const updatedCompare = calculateComparison(
                    finalStartDate,
                    finalEndDate,
                    option
                );
                if (updatedCompare) {
                    set(updatedCompare);
                }
            },

            setCompareDates: (start, end) => {
                set({
                    finalStartDateCompare: start,
                    finalEndDateCompare: end
                });
            },
        }),
        {
            name: 'date-storage',
            onRehydrateStorage: () => {
                return (rehydratedState) => {
                    if (!rehydratedState) return;
                    if (rehydratedState.finalActivePerset === "Custom Range") return
                    if (rehydratedState.finalActivePerset === "Today" || rehydratedState.finalActivePerset === "Yesterday") {
                        const presetsTodayAndYesterday = buildPresetsTodayAndYesterday();
                        const currentPreset = presetsTodayAndYesterday.find(p => p.label === rehydratedState.finalActivePerset);
                        if (currentPreset && currentPreset.getRange) {
                            const { start, end } = currentPreset.getRange();
                            rehydratedState.finalStartDate = start;
                            rehydratedState.finalEndDate = end;
                        }
                    }

                    if (rehydratedState.finalCurrentView === "PeriodToDate" && rehydratedState.finalActivePerset) {
                        const presetsToDate = buildPresetsToDate()
                        const currentPreset = presetsToDate.find(p => p.label === rehydratedState.finalActivePerset);
                        if (currentPreset && currentPreset.getRange) {
                            const { start, end } = currentPreset.getRange();
                            rehydratedState.finalStartDate = start;
                            rehydratedState.finalEndDate = end;
                        }
                    }

                    if (rehydratedState.finalCurrentView === "BFCM" && rehydratedState.finalActivePerset) {
                        const label = rehydratedState.finalActivePerset;
                        const yearMatch = label.match(/\d{4}/);
                        if (yearMatch) {
                            const year = parseInt(yearMatch[0]);
                            const bf = getBlackFriday(year);
                            const cm = new Date(bf);
                            cm.setDate(bf.getDate() + 3);
                            cm.setHours(23, 59, 59, 999);
                            rehydratedState.finalStartDate = bf;
                            rehydratedState.finalEndDate = cm;
                        }
                    }

                    if (rehydratedState.finalCurrentView === "Quarters" && rehydratedState.finalActivePerset) {
                        const label = rehydratedState.finalActivePerset;
                        const match = label.match(/Q([1-4])\s+(\d{4})/);

                        if (match) {
                            const quarterNumber = parseInt(match[1]);
                            const year = parseInt(match[2]);
                            const startMonth = (quarterNumber - 1) * 3;
                            const start = new Date(year, startMonth, 1);
                            const end = new Date(year, startMonth + 3, 0);
                            rehydratedState.finalStartDate = start;
                            rehydratedState.finalEndDate = end;
                        }
                    }

                    if (rehydratedState.finalCurrentView === "last" && rehydratedState.finalTypeLast && rehydratedState.finalLastValue) {
                        const returnCalculateRange = calculateLastRange(rehydratedState.finalLastValue, rehydratedState.finalTypeLast, rehydratedState.finalInclude!);
                        if (!returnCalculateRange) return;
                        const { start, end } = returnCalculateRange;
                        rehydratedState.finalStartDate = start;
                        rehydratedState.finalEndDate = end;
                    }
                    
                    const isPreciseTime = rehydratedState.finalCurrentView === "last" && (rehydratedState.finalTypeLast === "Minutes" || rehydratedState.finalTypeLast === "Hours");
                    if (rehydratedState.finalStartDate && rehydratedState.finalEndDate && !isPreciseTime) {
                        rehydratedState.finalStartDate.setHours(0, 0, 0, 0);
                        rehydratedState.finalEndDate.setHours(23, 59, 59, 999);
                    }
                    const compare = calculateComparison(
                        rehydratedState.finalStartDate,
                        rehydratedState.finalEndDate,
                        rehydratedState.compareOption
                    );
                    if (compare) {
                        rehydratedState.finalStartDateCompare = compare.finalStartDateCompare;
                        rehydratedState.finalEndDateCompare = compare.finalEndDateCompare;
                    }
                }
            },
            storage: {
                getItem: (name) => {
                    const str = localStorage.getItem(name);
                    if (!str) return null;

                    try {
                        const data = JSON.parse(str);
                        if (data.state) {
                            data.state.finalStartDate = data.state.finalStartDate ? new Date(data.state.finalStartDate) : null;
                            data.state.finalEndDate = data.state.finalEndDate ? new Date(data.state.finalEndDate) : null;
                            data.state.finalStartDateCompare = data.state.finalStartDateCompare ? new Date(data.state.finalStartDateCompare) : null;
                            data.state.finalEndDateCompare = data.state.finalEndDateCompare ? new Date(data.state.finalEndDateCompare) : null;
                        }
                        return data;
                    } catch (e) {
                        return null;
                    }
                },
                setItem: (name, value) => localStorage.setItem(name, JSON.stringify(value)),
                removeItem: (name) => localStorage.removeItem(name),
            },
        }
    )
);

function calculateComparison(
    startDate: Date,
    endDate: Date,
    option: TCompareOption
) {
    let finalStartDateCompare: Date;
    let finalEndDateCompare: Date;
    const { finalTypeLast } = useDateStore.getState();
    const isPreciseTime = finalTypeLast === "Minutes" || finalTypeLast === "Hours";
    const diffInDays = differenceInDays(endDate, startDate) + 1;

    switch (option) {
        case "Previous period":
            if (isPreciseTime) {
                const diffInMs = endDate.getTime() - startDate.getTime() + 1000;
                finalStartDateCompare = new Date(startDate.getTime() - diffInMs);
                finalEndDateCompare = new Date(endDate.getTime() - diffInMs);
            } else {
                finalStartDateCompare = subDays(startDate, diffInDays);
                finalEndDateCompare = subDays(endDate, diffInDays);
            }
            break;

        case "Previous year":
            finalStartDateCompare = subYears(startDate, 1);
            finalEndDateCompare = subYears(endDate, 1);
            break;

        case "Previous year (match day of week)":
            finalStartDateCompare = subDays(startDate, 364);
            finalEndDateCompare = subDays(endDate, 364);
            break;
        case "Custom":
        case "No comparison":
            return null;
        default:
            finalStartDateCompare = subDays(startDate, diffInDays);
            finalEndDateCompare = subDays(endDate, diffInDays);
    }

    return { finalStartDateCompare, finalEndDateCompare };
}