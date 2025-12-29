import { create } from "zustand";
import type { Range } from 'react-date-range';
import { endOfMonth, startOfMonth, subMonths } from "date-fns";
import type { TMessages } from "../hooks/useChat";

type ChatStore = {
    platform: string | null;
    rangeFrom: Range[];
    rangeTo: Range[];
    messages: TMessages[];
    isNewConversition: boolean
    model: string

    setPlatform: (platform: string) => void;
    setRangeFrom: (range: Range[]) => void;
    setRangeTo: (range: Range[]) => void;
    setMessages: (messages: TMessages[]) => void;
    updateLastMessage: (updater: (last: TMessages) => TMessages) => void;
    setisNewConversition: (val: boolean) => void
    setModel: (val: string) => void
};

const now = new Date();
const prevMonth = subMonths(now, 1);

export const useChatStore = create<ChatStore>((set) => ({
    platform: null,
    messages: [],
    isNewConversition: false,
    model: "",
    rangeFrom: [
        {
            startDate: startOfMonth(now),
            endDate: now,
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
    setMessages: (messages) => set({ messages }),
    setModel: (model) => set({ model }),
    updateLastMessage: (updater) =>
        set((state) => {
            const last = state.messages[state.messages.length - 1];
            if (!last) return state;
            const updated = updater(last);
            return { messages: [...state.messages.slice(0, -1), updated] };
        }),
    setRangeFrom: (rangeFrom) => set({ rangeFrom }),
    setRangeTo: (rangeTo) => set({ rangeTo }),
    setisNewConversition: (val) => set({ isNewConversition: val })
}));
