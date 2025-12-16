import { create } from "zustand";
import type { Range } from 'react-date-range';
import { endOfMonth, startOfMonth, subMonths } from "date-fns";

type ChatStore = {
    platform: string;
    rangeFrom: Range[];
    rangeTo: Range[];

    setPlatform: (platform: string) => void;
    setRangeFrom: (range: Range[]) => void;
    setRangeTo: (range: Range[]) => void;
};

const now = new Date();
const prevMonth = subMonths(now, 1);

export const useChatStore = create<ChatStore>((set) => ({
    platform: "ecomm_health",

    rangeFrom: [
        {
            startDate: startOfMonth(now),
            endDate: endOfMonth(now),
            key: "selection",
        },
    ],

    rangeTo: [
        {
            startDate: startOfMonth(prevMonth),
            endDate: endOfMonth(prevMonth),
            key: "selection",
        },
    ],

    setPlatform: (platform) => set({ platform }),
    setRangeFrom: (rangeFrom) => set({ rangeFrom }),
    setRangeTo: (rangeTo) => set({ rangeTo }),
}));
