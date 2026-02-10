import { Action, Actions } from "@/components/ui/shadcn-io/ai/actions"
import { useState } from "react";
import { Check, Copy } from "lucide-react";


const ActionChatQuestion = ({ item }: { item: string }) => {

    const [copiedIndex, setCopiedIndex] = useState<boolean>(false);
    const handleCopy = async () => {
        await navigator.clipboard.writeText(item);
        setCopiedIndex(true);
        setTimeout(() => setCopiedIndex(false), 1500);
    };

    return (
        <Actions className="justify-end">
            {/* <Action
                tooltip="Edit"
            >
                <Pencil className="size-4" />
            </Action> */}
            <Action label="Copy" tooltip="Copy" onClick={() => handleCopy()}>
                {copiedIndex ? (
                    <Check className="size-4 text-green-500" />
                ) : (
                    <Copy className="size-4" />
                )}
            </Action>
        </Actions>
    )
}

export default ActionChatQuestion