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
            finalEndDate: endOfMonth(new Date()),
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

    const diffInDays = differenceInDays(endDate, startDate) + 1;
    switch (option) {

        case "Previous period":
            finalStartDateCompare = subDays(startDate, diffInDays);
            finalEndDateCompare = subDays(endDate, diffInDays);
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