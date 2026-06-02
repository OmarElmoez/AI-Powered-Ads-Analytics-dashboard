import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import {
  PromptInput,
  PromptInputModelSelect,
  PromptInputModelSelectContent,
  PromptInputModelSelectItem,
  PromptInputModelSelectTrigger,
  PromptInputModelSelectValue,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
} from "@/components/ui/shadcn-io/ai/prompt-input";
import { useSidebar } from "@/components/ui/sidebar";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { useFlags } from "launchdarkly-react-client-sdk";
import { ArrowDown, Cpu, Plus, X } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type FormEventHandler,
  type MouseEvent as ReactMouseEvent,
  type RefObject,
  type SetStateAction,
} from "react";
import { useSearchParams } from "react-router-dom";
import { stopStream } from "../services/chat";
import { useChatStore } from "../store/chat";
import SuggestionsPopver from "./suggestions/SuggestionsPopver";

type ChatInputProps = {
  question: string;
  setQuestion: Dispatch<SetStateAction<string>>;
  sendMessage: (question: string) => Promise<void>;
  status: "submitted" | "streaming" | "ready" | "error";
  controllerRef: RefObject<AbortController | null>;
  openMoreSuggestions: boolean;
  setOpenMoreSuggestions: Dispatch<SetStateAction<boolean>>;
};

const ChatInput = ({
  question,
  setQuestion,
  sendMessage,
  status,
  controllerRef,
  openMoreSuggestions,
  setOpenMoreSuggestions,
}: ChatInputProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [showButton, setShowButton] = useState(false);
  const [searchParams] = useSearchParams();
  const model = useChatStore(s => s.model);
  const setModel = useChatStore(s => s.setModel);
  const setCurrentConversation = useChatStore((s) => s.setCurrentConversation);
  const enableSystemPrompt = useChatStore((s) => s.enableSystemPrompt);
  const setEnableSystemPrompt = useChatStore((s) => s.setEnableSystemPrompt);
  const enableMasterPrompt = useChatStore((s) => s.enableMasterPrompt);
  const setEnableMasterPrompt = useChatStore((s) => s.setEnableMasterPrompt);
  const isSummarizationcurrentConversation = useChatStore(
    (s) => s.currentConversation.isSummarization,
  );
  const chatId = searchParams.get("chatId");
  const { toggleEnableSystemMasterPrompt , enableModelSelection } = useFlags();
  const { state, isMobile } = useSidebar();
  const handleSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    if (status === "streaming") {
      event.preventDefault();
      return;
    }
    event.preventDefault();
    sendMessage(question);
    setQuestion("");
  };

  const handleStopStream = (event?: ReactMouseEvent) => {
    if (status !== "streaming" || !controllerRef) return;
    event?.preventDefault();
    if (chatId) {
      // Tell the backend this close is an intentional user stop so its
      // Stream close log can record closeReason=user_stop instead of
      // closeReason=client_closed (network/tab/refresh).
      stopStream(chatId);
    }
    controllerRef.current?.abort();
  };

  const handleScrollBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.body.scrollHeight;

      setShowButton(scrollTop + windowHeight < docHeight - 5);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenMoreSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const handleHiddenWarningSummarization = () => {
    setCurrentConversation({
      isSummarization: false,
    });
  };

  const handleEnableSystemPrompt = () => {
    setEnableSystemPrompt(!enableSystemPrompt);
  };

  const handleEnableMasterPrompt = () => {
    setEnableMasterPrompt(!enableMasterPrompt);
  };
  return (
    <div
      className={cn(
        "bottom-0 right-0 flex justify-center px-2 pb-2 bg-background",
        chatId ? "fixed" : "relative w-full",
        chatId && !isMobile
          ? state === "collapsed"
            ? " w-[calc(100%-var(--sidebar-width-icon))]"
            : " w-[calc(100%-var(--sidebar-width))]"
          : chatId
            ? "w-full"
            : "",
      )}
    >
      <div
        ref={containerRef}
        className={cn("pt-2 w-full text-center max-w-4xl lg:max-w-5xl")}
      >
        {showButton && chatId && (
          <Button
            variant={"ghost"}
            className="absolute left-1/2 -translate-1/2 -top-3 rounded-full bg-white dark:bg-black border border-gray-300 px-2!"
            size={"sm"}
            onClick={handleScrollBottom}
          >
            <ArrowDown />
          </Button>
        )}

        {chatId && isSummarizationcurrentConversation && (
          <Alert className="mb-2 mx-auto w-fit">
            <Cpu />
            <AlertTitle className="w-fit">Memory full</AlertTitle>

            <AlertDescription className="text-start pr-2">
              Responses may feel less personalized in this conversation. For
              better results, we recommend starting a new chat.
            </AlertDescription>
            <Button
              variant={"ghost"}
              className="absolute right-0 top-px rounded-full"
              onClick={handleHiddenWarningSummarization}
            >
              <X />
            </Button>
          </Alert>
        )}

        <div className="relative">
          {!chatId && (
            <SuggestionsPopver
              sendMessage={sendMessage}
              openMoreSuggestions={openMoreSuggestions}
              setOpenMoreSuggestions={setOpenMoreSuggestions}
            />

          )}
        </div>

        <PromptInput
          onSubmit={handleSubmit}
          className={cn(
            "flex items-center px-2 rounded-3xl transition-all duration-300 ",
            openMoreSuggestions && "rounded-t-none",
          )}
        >
        {enableModelSelection &&
            <PromptInputModelSelect value={model} onValueChange={setModel}>
              <PromptInputModelSelectTrigger className='truncate  md:overflow-visible'>
                <PromptInputModelSelectValue />
              </PromptInputModelSelectTrigger>
              <PromptInputModelSelectContent>
                {["claude-sonnet-4-6", "claude-opus-4-7"]?.map((model) => (
                  <PromptInputModelSelectItem key={model} value={model}>
                    {model}
                  </PromptInputModelSelectItem>
                ))}
              </PromptInputModelSelectContent>
            </PromptInputModelSelect>
        }
          {!chatId && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="rounded-full shrink-0"
                    onClick={() => setOpenMoreSuggestions(true)}
                  >
                    <Plus />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Prompt Library</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
          <PromptInputTextarea
            onChange={(e: { target: { value: SetStateAction<string> } }) =>
              setQuestion(e.target.value)
            }
            value={question}
            placeholder={chatId ? 'Reply...' : "Ready when you are..."}
            className="min-h-0 py-4 placeholder:text-sm! translate-y-0.5 md:translate-y-0 md:placeholder:text-base"
          />
          <PromptInputToolbar>
            <div />
            <PromptInputSubmit
              onClick={handleStopStream}
              disabled={!question && status != "streaming"}
              status={status}
              className="rounded-full"
            />
          </PromptInputToolbar>
        </PromptInput>
        {toggleEnableSystemMasterPrompt && (
          <div className="flex gap-1 md:gap-3 mt-2 justify-center">
            <div className="flex items-center space-x-2">
              <Switch
                checked={enableSystemPrompt}
                id="toggle-system-prompt"
                onClick={handleEnableSystemPrompt}
              />
              <Label
                className="text-xs md:text-sm"
                htmlFor="toggle-system-prompt"
              >
                Toggle System Prompt
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                checked={enableMasterPrompt}
                id="toggle-master-prompt"
                onClick={handleEnableMasterPrompt}
              />
              <Label
                className="text-xs md:text-sm"
                htmlFor="toggle-master-prompt"
              >
                Toggle Master Prompt
              </Label>
            </div>
          </div>
        )}
        <small className="text-muted-foreground font-medium">
          AI can make mistakes, so double-check responses.
        </small>
      </div>
    </div>
  );
};

export default ChatInput;
