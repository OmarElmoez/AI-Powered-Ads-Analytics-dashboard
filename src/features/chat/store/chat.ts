import { create } from "zustand";
import type { TMessages } from "../hooks/useChat";


export type TModelName = 'claude-sonnet-4-6' | 'claude-opus-4-7';

type ChatStore = {
    metricDataOpen: string | null;
    platform: string | null;
    currentConversation: {
        label: string;
        isSummarization: boolean;
        messages: TMessages[];
    };
    isNewConversition: boolean,
    informAI: boolean,
    enableSystemPrompt: boolean,
    enableMasterPrompt: boolean,
    model: TModelName;

    setModel: (val: TModelName) => void
    setMetricDataOpen: (metric: string | null) => void;
    setPlatform: (platform: string) => void;
    setCurrentConversation: (conversation: Partial<{ label: string; messages: TMessages[]; isSummarization: boolean; }>) => void;
    setMessages: (messages: TMessages[]) => void;
    updateMessageByTurnId: (turnId: string, updater: (message: TMessages) => TMessages) => void;
    setisNewConversition: (val: boolean) => void;
    setInformAI: (val: boolean) => void;
    setEnableSystemPrompt: (val: boolean) => void;
    setEnableMasterPrompt: (val: boolean) => void;
};


export const useChatStore = create<ChatStore>((set) => ({
    metricDataOpen: null,
    platform: null,
    currentConversation: {
        isSummarization: false,
        label: "",
        messages: [],
    },
    model: 'claude-sonnet-4-6',
    isNewConversition: false,
    informAI: true,
    enableSystemPrompt: false,
    enableMasterPrompt: false,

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


    updateMessageByTurnId: (turnId, updater) =>
        set((state) => {
            const messageIndex = state.currentConversation.messages.findIndex(
                (message) => message.turnId === turnId,
            );

            if (messageIndex < 0) {
                return state;
            }

            const updatedMessages = [...state.currentConversation.messages];
            updatedMessages[messageIndex] = updater(updatedMessages[messageIndex]);

            return {
                currentConversation: {
                    ...state.currentConversation,
                    messages: updatedMessages,
                },
            };
        }),

    setisNewConversition: (val) => set({ isNewConversition: val }),

    setInformAI: (val) => set({ informAI: val }),

    setEnableSystemPrompt: (val) => set({ enableSystemPrompt: val }),
    setEnableMasterPrompt: (val) => set({ enableMasterPrompt: val }),
    setModel: (model) => set({ model }),
}));



