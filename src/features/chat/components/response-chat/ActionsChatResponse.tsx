import { Action, Actions } from "@/components/ui/shadcn-io/ai/actions"
import { Check, Copy, Download } from "lucide-react"
import type { TMessages } from "../../hooks/useChat";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import { useChatStore } from "../../store/chat";


const ActionsChatResponse = ({ item, index }: { item: TMessages, index: number }) => {

    const [copiedIndex, setCopiedIndex] = useState<boolean>(false);
    const [loadingPdf, setLoadingPdf] = useState<boolean>(false);
    const labelCurrentChat = useChatStore((s) => s.currentConversation.label)
    const handleCopy = async () => {
        if (!item.ai) return
        let result = "";
        item.ai.map((item) => item?.text ? result += item?.text : "")
        await navigator.clipboard.writeText(result);
        setCopiedIndex(true);
        setTimeout(() => setCopiedIndex(false), 1500);
    };


    const handleDownloadPdf = async (item: any, index: number) => {
        setLoadingPdf(true);
        const aiItems = item.ai;
        for (let i = 0; i < aiItems.length; i++) {
            if (aiItems[i].chart) {
                const chartNode = document.getElementById(`index-chart-${index}-${i}`);
                if (chartNode) {
                    const { toPng } = await import('html-to-image');
                    const dataUrl = await toPng(chartNode, {
                        pixelRatio: 2,
                        backgroundColor: '#fff',
                    });
                    aiItems[i].chartImage = dataUrl;
                }
            }
        }

        const [{ pdf }, { default: ChatPdf }] = await Promise.all([
            import('@react-pdf/renderer'),
            import('./ChatPdf')
        ]);

        const blob = await pdf(<ChatPdf item={item} />).toBlob();

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `ATMK AI Agent Answer - ${labelCurrentChat}.pdf`;
        a.click();
        URL.revokeObjectURL(url);
        setLoadingPdf(false)
    };

    return (
        <Actions className="mt-2">
            {
                !loadingPdf ?
                    <Action
                        tooltip="Export Pdf"
                        onClick={() => handleDownloadPdf(item, index)}
                    >
                        <Download className="size-4" />
                    </Action>
                    :
                    <Action disabled>
                        <Spinner />
                    </Action>
            }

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

export default ActionsChatResponse