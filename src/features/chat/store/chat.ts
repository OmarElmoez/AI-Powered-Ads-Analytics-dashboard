import { create } from "zustand";
import type { Range } from 'react-date-range';
import { endOfMonth, startOfMonth, subMonths } from "date-fns";
import type { TMessages } from "../hooks/useChat";

type ChatStore = {
    metricDataOpen: string | null;
    platform: string | null;
    rangeFrom: Range[];
    rangeTo: Range[];
    currentConversation: {
        label: string;
        isSummarization: boolean;
        messages: TMessages[];
    };
    isNewConversition: boolean,
    informAI: boolean,
    enableSystemPrompt: boolean,
    enableMasterPrompt: boolean,

    setMetricDataOpen: (metric: string | null) => void;
    setPlatform: (platform: string) => void;
    setRangeFrom: (range: Range[]) => void;
    setRangeTo: (range: Range[]) => void;
    setCurrentConversation: (conversation: Partial<{ label: string; messages: TMessages[]; isSummarization: boolean; }>) => void;
    setMessages: (messages: TMessages[]) => void;
    updateLastMessage: (updater: (last: TMessages) => TMessages) => void;
    setisNewConversition: (val: boolean) => void;
    setInformAI: (val: boolean) => void;
    setEnableSystemPrompt: (val: boolean) => void;
    setEnableMasterPrompt: (val: boolean) => void;
};

const now = new Date();
const prevMonth = subMonths(now, 1);

export const useChatStore = create<ChatStore>((set) => ({
    metricDataOpen: null,
    platform: null,
    currentConversation: {
        isSummarization: false,
        label: "",
        messages: [],
    },
    isNewConversition: false,
    informAI: true,
    enableSystemPrompt: false,
    enableMasterPrompt: false,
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

    setMetricDataOpen: (val) => set({ metricDataOpen: val }),
    setPlatform: (platform) => set({ platform }),

    setCurrentConversation: (conversation) =>
        set((state) => ({
            currentConversation: {
                ...state.currentConversation,
                ...conversation,
            }
        })),
    setMessages: (messages) =>
        set((state) => ({
            currentConversation: {
                ...state.currentConversation,
                messages,
            },
        })),


    updateLastMessage: (updater) =>
        set((state) => {
            const last = state.currentConversation.messages[state.currentConversation.messages.length - 1];
            if (!last) return state;
            const updated = updater(last);
            return {
                currentConversation: {
                    ...state.currentConversation,
                    messages: [
                        ...state.currentConversation.messages.slice(0, -1),
                        updated,
                    ],
                },
            };
        }),

    setRangeFrom: (rangeFrom) => set({ rangeFrom }),

    setRangeTo: (rangeTo) => set({ rangeTo }),

    setisNewConversition: (val) => set({ isNewConversition: val }),

    setInformAI: (val) => set({ informAI: val }),

    setEnableSystemPrompt: (val) => set({ enableSystemPrompt: val }),
    setEnableMasterPrompt: (val) => set({ enableMasterPrompt: val })
}));



