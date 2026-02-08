import { LinkendInIcon, XIcon } from "@/assets";
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { useTheme } from "@/providers/Theme";
import { Paperclip, Share2 } from 'lucide-react';
import { useChatStore } from "../../store/chat";
import { Response } from "@/components/ui/shadcn-io/ai/response";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import { shareConversition } from "../../services/chat";
import { useSearchParams } from "react-router-dom";
import { Spinner } from "@/components/ui/spinner";
import { useState } from "react";

const ShareChat = () => {
    const { theme } = useTheme();
    const [open, setOpen] = useState(false);
    const [searchParams] = useSearchParams();
    const chatId = searchParams.get("chatId");
    const messages = useChatStore((s) => s.currentConversation.messages);
    const message = messages[0]
    const displayText = message?.ai?.find((item) => item?.text);
    const linkShare = `${window.location.origin}/share/${chatId}`;

    const handleCopy = async () => {
        await navigator.clipboard.writeText(linkShare);
        toast.success("link copied success");
    };

    const handleNavigateSocial = (platform: string) => {
        switch (platform) {
            case "x":
                window.open(
                    `https://twitter.com/intent/tweet?url=${encodeURIComponent(linkShare)}`,
                    "_blank"
                )
                break;

            case "linkendin":
                window.open(
                    `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(linkShare)}`,
                    "_blank"
                )
                break;
        }
    }


    const shareChatMutation = useMutation({
        mutationFn: () => shareConversition(chatId!),
        onSuccess: () => {
            setOpen(true);
        },
        meta: {
            disableSuccessToast: true
        }
    });

    const handleShareChat = () => {
        shareChatMutation.mutate();
    }


    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" onClick={handleShareChat}>
                    <Share2 />
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-md ">
                {
                    shareChatMutation?.isPending ?
                        <>
                            <DialogHeader className="sr-only">
                                <DialogTitle>Share your conversation</DialogTitle>
                            </DialogHeader>
                            <div className="flex justify-center items-center">
                                <Spinner />
                            </div>
                        </>
                        :
                        <>
                            <DialogHeader>
                                <DialogTitle>Share your conversation</DialogTitle>
                            </DialogHeader>
                            <div className="flex flex-col gap-5">

                                <div className="flex justify-end mt-4">
                                    <p className="border py-2 px-3 rounded-lg w-fit">
                                        {message?.user}
                                    </p>
                                </div>

                                <div className="w-fit break-all">
                                    {displayText?.text && displayText?.text?.length <= 100 && <Response>{displayText?.text}</Response>}
                                    {displayText?.text && displayText?.text?.length >= 100 && <Response>{displayText?.text?.slice(0, 90)}</Response>
                                    }
                                </div>

                                <Separator className="mt-1" />

                            </div>
                            <DialogFooter className=" flex justify-center! gap-8 mt-3 w-full">

                                <div className="flex flex-col gap-2 items-center ">
                                    <Button
                                        variant="outline"
                                        className="rounded-full cursor-pointer h-12 w-12"
                                        onClick={handleCopy}
                                    >
                                        <Paperclip className="w-4! h-4!" />
                                    </Button>
                                    <p className="text-sm">Copy link</p>
                                </div>

                                <div className="flex flex-col gap-2 items-center ">
                                    <Button variant="outline" className="rounded-full  cursor-pointer h-12 w-12" onClick={() => handleNavigateSocial("x")}>
                                        <XIcon className="w-4! h-4!" fill={theme === "dark" ? "white" : ""} />
                                    </Button>
                                    <p className="text-sm">X</p>
                                </div>

                                <div className="flex flex-col gap-2 items-center">
                                    <Button variant="outline" className="rounded-full  cursor-pointer h-12 w-12" onClick={() => handleNavigateSocial("linkendin")}>
                                        <LinkendInIcon className="w-4! h-4!" fill={theme === "dark" ? "white" : ""} />
                                    </Button>
                                    <p className="text-sm">LinkendIn</p>
                                </div>

                            </DialogFooter>
                        </>
                }
            </DialogContent>

        </Dialog>
    )
}
export default ShareChat
