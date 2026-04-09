import type { Dispatch, SetStateAction } from "react";

export interface DateRange {
    startDate: Date | null;
    endDate: Date | null;
}

export interface DateRangePickerProps {
    finalStartDate: Date;
    finalEndDate: Date;
    setFinalStartDate: Dispatch<SetStateAction<Date>>,
    setFinalEndDate: Dispatch<SetStateAction<Date>>,
    finalStartDateCompare: any,
    setFinalStartDateCompare: any,
    finalEndDateCompare: any,
    setFinalEndDateCompare: any
}


export interface Preset {
    label: string;
    getRange?: () => { start: Date; end: Date };
    typeLast?: TLastType;
    lastValue?: string
}

export type TCurrentView = "current" | "last" | "PeriodToDate" | "Quarters" | "BFCM"

export type TLastType = "Days" | "Minutes" | "Hours" | "Weeks" | "Months" | "Years" | "Quarters" | null

export type TActivePreset = "Custom Range" | "Today" | "Yesterday" | "Week to date"
    | "Month to date" | "Quarter to date" | "Year to date" | any | null

export type TCompareOption = "Previous period" | "Previous year" | "Previous year (match day of week)" | "Custom" | "No comparison";

export interface InputHeaderProps {
    startDate: Date | null,
    setStartDate: Dispatch<SetStateAction<Date | null>>,
    endDate: Date | null,
    setEndDate: Dispatch<SetStateAction<Date | null>>,
    setSelecting: Dispatch<SetStateAction<boolean>>,
    setActivePreset: Dispatch<SetStateAction<string | null>>,
    setRightView: any,
    typeLast: TLastType,
    setTypeLast: Dispatch<SetStateAction<TLastType>>,
    lastValue: string,
    setLastValue: Dispatch<SetStateAction<string>>,
    include: boolean | null,
    setInclude: Dispatch<SetStateAction<boolean | null>>
}


export interface InputHeaderCustomProps {
    startDateCompare: Date | null,
    setStartDateCompare: Dispatch<SetStateAction<Date | null>>,
    endDateCompare: Date | null,
    setEndDateCompare: Dispatch<SetStateAction<Date | null>>,
    normalizeRange: any,
    setSelecting: Dispatch<SetStateAction<boolean>>,
    setRightView: any,
}

export interface CalendarProps {
    year: number;
    month: number;
    startDate: Date | null;
    endDate: Date | null;
    hoverDate: Date | null;
    selecting: boolean;
    maxDate?: Date | null;
    onPickDay: (d: Date) => void;
    onHoverDay: (d: Date) => void;
    onNavPrev: () => void;
    onNavNext: () => void;
    showPrev?: boolean;
    showNext?: boolean;
    width?: string
}


export interface IProptsSidebarDareRanges {
    activePreset: any,
    applyPreset: any,
    setActivePreset: any,
    setStartDate: any,
    setEndDate: any,
    currentView: any,
    setCurrentView: any,
    typeLast: TLastType,
    setTypeLast: any,
    lastValue: any,
    setLastValue: any
}