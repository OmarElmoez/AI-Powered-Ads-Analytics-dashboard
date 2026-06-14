import { MONTHS } from "../constant";
import type { Preset, TActivePreset, TCurrentView, TLastType } from "../types";

export function getToday(): Date {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
}

export function getCurrentTime(): Date {
    return new Date();
}

export function isFutureDate(date: Date, today: Date): boolean {
    return date > today;
}

export function formatDate(d: Date | null): string {
    if (!d) return "";
    return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

export function normalizeRange(nextStart: Date | null, nextEnd: Date | null) {
    if (nextStart && nextEnd && nextEnd < nextStart) {
        return { start: nextStart, end: nextStart };
    }

    return { start: nextStart, end: nextEnd };
}


export function normalizeRangeInput(nextStart: Date | null, nextEnd: Date | null, field: "start" | "end") {

    if (field === "start") {
        if (!nextEnd) {
            return { start: nextStart, end: nextStart };
        }
        if (nextStart && nextEnd && nextStart > nextEnd) {
            return { start: nextStart, end: nextStart };
        }
    } else {
        if (!nextStart) {
            return { start: nextEnd, end: nextEnd };
        }
        if (nextStart && nextEnd && nextStart > nextEnd) {
            return { start: nextEnd, end: nextEnd };
        }
    }
    return { start: nextStart, end: nextEnd }
}

export function formatDateInputValue(d: Date | null): string {
    if (!d) return "";

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export function parseDateInputValue(value: string): Date | null {
    if (!value) return null;

    const [year, month, day] = value.split("-").map(Number);
    if (!year || !month || !day) return null;

    const parsed = new Date(year, month - 1, day);
    parsed.setHours(0, 0, 0, 0);

    if (
        parsed.getFullYear() !== year ||
        parsed.getMonth() !== month - 1 ||
        parsed.getDate() !== day
    ) {
        return null;
    }

    return parsed;
}

export function withDatePart(base: Date | null, datePart: Date, fallbackHours: number, fallbackMinutes: number): Date {
    const next = new Date(datePart);

    if (base) {
        next.setHours(base.getHours(), base.getMinutes(), 0, 0);
    } else {
        next.setHours(fallbackHours, fallbackMinutes, 0, 0);
    }

    return next;
}

export function withTimePart(base: Date | null, timeValue: string, fallbackDate: Date): Date {
    const [hours, minutes] = timeValue.split(":").map(Number);
    if (Number.isNaN(hours) || Number.isNaN(minutes)) {
        return base ?? fallbackDate;
    }

    const next = new Date(base ?? fallbackDate);
    next.setHours(hours, minutes, 0, 0);
    return next;
}

export const formatTimeToInput = (date: Date | null) => {
    if (!date) return "";

    return new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    }).format(date);
};

export function buildPresetsTodayAndYesterday(): Preset[] {
    const t = getToday();
    return [
        {
            label: "Today",
            getRange: () => ({ start: new Date(t), end: new Date(t) }),
        },
        {
            label: "Yesterday",
            getRange: () => {
                const d = new Date(t);
                d.setDate(d.getDate() - 1);
                return { start: d, end: new Date(d) };
            },
        },
    ];
}

export function buildPresetsLastDays(): Preset[] {
    return [

        {
            label: "Last 7 days",
            typeLast: "Days",
            lastValue: "7"
        },
        {
            label: "Last 30 days",
            typeLast: "Days",
            lastValue: "30"
        },
        {
            label: "Last 90 days",
            typeLast: "Days",
            lastValue: "90"
        },
        {
            label: "Last 365 days",
            typeLast: "Days",
            lastValue: "365"
        },

    ];
}

export function buildPresetsLastTime(): Preset[] {
    return [
        {
            label: "Last 30 minutes",
            typeLast: "Minutes",
            lastValue: "30"
        },
        {
            label: "Last 12 hours",
            typeLast: "Hours",
            lastValue: "12"
        },
    ];
}


export function buildPresetsLastWeekMonthYear(): Preset[] {
    return [

        {
            label: "Last week",
            typeLast: "Weeks",
            lastValue: "1"
        },
        {
            label: "Last month",
            typeLast: "Months",
            lastValue: "1"
        },
        {
            label: "Last Quarter",
            typeLast: "Quarters",
            lastValue: "1"
        },
        {
            label: "Last 12 months",
            typeLast: "Months",
            lastValue: "12"
        },
        {
            label: "Last year",
            typeLast: "Years",
            lastValue: "1"
        },

    ];
}

export function buildDynamicQuarters(): Preset[] {
    const presets: Preset[] = [];
    const now = getToday();

    let currentQuarterMonth = Math.floor(now.getMonth() / 3) * 3;
    let currentYear = now.getFullYear();

    for (let i = 0; i < 4; i++) {
        currentQuarterMonth -= 3;

        const startOfQuarter = new Date(currentYear, currentQuarterMonth, 1);
        const endOfQuarter = new Date(currentYear, currentQuarterMonth + 3, 0);

        const quarterNumber = (startOfQuarter.getMonth() / 3) + 1;
        const yearLabel = startOfQuarter.getFullYear();

        presets.push({
            label: `Q${quarterNumber} ${yearLabel}`,
            getRange: () => ({
                start: startOfQuarter,
                end: endOfQuarter
            }),
            typeLast: null
        });
    }

    return presets;
}


export const getBlackFriday = (year: number) => {
    let d = new Date(year, 10, 1);
    let thursdayCount = 0;
    while (thursdayCount < 4) {
        if (d.getDay() === 4) thursdayCount++;
        if (thursdayCount < 4) d.setDate(d.getDate() + 1);
    }
    const bf = new Date(d);
    bf.setDate(d.getDate() + 1);
    bf.setHours(0, 0, 0, 0);
    return bf;
};

export function buildBFCM(): Preset[] {
    const presets: Preset[] = [];
    const now = new Date();
    const currentYear = now.getFullYear();
    const bfThisYear = getBlackFriday(currentYear);
    const cyberMondayThisYear = new Date(bfThisYear);
    cyberMondayThisYear.setDate(bfThisYear.getDate() + 3);
    cyberMondayThisYear.setHours(23, 59, 59, 999);

    let startYear = currentYear;
    if (now < cyberMondayThisYear) {
        startYear = currentYear - 1;
    }

    for (let i = 0; i < 4; i++) {
        const y = startYear - i;
        const bf = getBlackFriday(y);
        const cm = new Date(bf);
        cm.setDate(bf.getDate() + 3);
        cm.setHours(23, 59, 59, 999);

        presets.push({
            label: `BFCM ${y}`,
            getRange: () => ({
                start: bf,
                end: cm
            }),
            typeLast: null
        });
    }
    return presets;
}



export function buildPresetsToDate(): Preset[] {
    const t = getToday();
    const now = new Date();

    return [
        {
            label: "Week to date",
            getRange: () => {
                const start = new Date(t);
                const day = t.getDay();
                const dayAdjusted = day === 0 ? 7 : day;
                start.setDate(t.getDate() - (dayAdjusted - 1));
                return { start, end: now };
            },
            typeLast: null
        },
        {
            label: "Month to date",
            getRange: () => {
                const start = new Date(t.getFullYear(), t.getMonth(), 1);
                return { start, end: now };
            },
            typeLast: null
        },
        {
            label: "Quarter to date",
            getRange: () => {
                const startMonth = Math.floor(t.getMonth() / 3) * 3;
                const start = new Date(t.getFullYear(), startMonth, 1);
                return { start, end: now };
            },
            typeLast: null
        },
        {
            label: "Year to date",
            getRange: () => {
                const start = new Date(t.getFullYear(), 0, 1);
                return { start, end: now };
            },
            typeLast: null
        },
    ];
}


export function formatSmartDate(start: Date | null, end: Date | null): string {
    if (!start || !end) return "";

    const isPrecise =
        start.getHours() !== 0 ||
        start.getMinutes() !== 0 ||
        end.getHours() !== 23 ||
        end.getMinutes() !== 59;

    const isSameDay =
        start.getFullYear() === end.getFullYear() &&
        start.getMonth() === end.getMonth() &&
        start.getDate() === end.getDate();

    const isSameYear = start.getFullYear() === end.getFullYear();

    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    };

    const dayS = start.getDate();
    const monthS = monthNames[start.getMonth()];
    const yearS = start.getFullYear();

    const dayE = end.getDate();
    const monthE = monthNames[end.getMonth()];
    const yearE = end.getFullYear();

    if (isSameDay && isPrecise) {
        return `${monthS} ${dayS}, ${yearS} at ${formatTime(start)}–${formatTime(end)}`;
    }

    if (isPrecise) {
        const yearPart = isSameYear ? `, ${yearS}` : "";
        const startPart = `${monthS} ${dayS}${!isSameYear ? `, ${yearS}` : ""} at ${formatTime(start)}`;
        const endPart = `${monthE} ${dayE}${!isSameYear ? `, ${yearE}` : ""} at ${formatTime(end)}`;

        return `${startPart}–${endPart}${isSameYear ? yearPart : ""}`;
    }

    if (isSameYear) {
        if (isSameDay) return `${monthS} ${dayS}, ${yearS}`;

        return `${monthS} ${dayS}–${monthE} ${dayE}, ${yearS}`;
    }

    return `${monthS} ${dayS}, ${yearS}–${monthE} ${dayE}, ${yearE}`;
}


export function finalFormat(
    finalStartDate: Date,
    finalEndDate: Date,
    finalCurrentView: TCurrentView,
    finalTypeLast: TLastType,
    finalLastValue: string,
    finalActivePerset: TActivePreset,
    include: boolean
) {
    const isPrecise =
        finalStartDate.getHours() !== 0 ||
        finalStartDate.getMinutes() !== 0 ||
        finalEndDate.getHours() !== 23 ||
        finalEndDate.getMinutes() !== 59;

    if (finalCurrentView === "last") {
        if (finalTypeLast === "Minutes" && finalLastValue === "30" && include) {
            return "Last 30 minutes"
        }

        if (finalTypeLast === "Hours" && finalLastValue === "12" && include) {
            return "Last 12 hours"
        }

        if (finalTypeLast === "Days" && !include && (finalLastValue === "7" || finalLastValue === "30" || finalLastValue === "90" || finalLastValue === "365")) {
            return `Last ${finalLastValue} days`
        }

        if ((finalTypeLast === "Weeks") && !include && (finalLastValue === "1")) {
            return `Last week`
        }
        if ((finalTypeLast === "Years") && !include && (finalLastValue === "1")) {
            return `Last year`
        }
        if ((finalTypeLast === "Quarters") && !include && (finalLastValue === "1")) {
            return `Last quarter`
        }

        if ((finalTypeLast === "Months") && !include && (finalLastValue === "1")) {
            return `Last month`
        }

        if ((finalTypeLast === "Months") && !include && (finalLastValue === "12")) {
            return `Last 12 month`
        }
    }

    if (finalActivePerset && finalActivePerset !== "Custom Range" && !isPrecise) {
        return finalActivePerset
    }

    return formatSmartDate(finalStartDate, finalEndDate)
}



export function calculateLastRange(value: string, unit: TLastType, shouldInclude: boolean): { start: Date, end: Date } | undefined {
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

    return { start, end };
}