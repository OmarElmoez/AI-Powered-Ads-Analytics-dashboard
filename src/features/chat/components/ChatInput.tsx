import {
  PromptInput, PromptInputModelSelect,
  PromptInputModelSelectContent, PromptInputModelSelectItem, PromptInputModelSelectTrigger, PromptInputModelSelectValue,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
} from '@/components/ui/shadcn-io/ai/prompt-input';
import { useEffect, useRef, useState, type Dispatch, type FormEventHandler, type RefObject, type SetStateAction } from 'react';
import type { TAiModels } from '../types';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useSidebar } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import SuggestionsPopver from './suggestions/SuggestionsPopver';
import { useChatStore } from '../store/chat';
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import { useFlags } from 'launchdarkly-react-client-sdk';

type ChatInputProps = {
  question: string;
  setQuestion: Dispatch<SetStateAction<string>>;
  sendMessage: (question: string) => Promise<void>;
  status: "submitted" | "streaming" | "ready" | "error",
  models: TAiModels[] | undefined,
  isModelsLoading: boolean,
  controllerRef: RefObject<AbortController | null>,
  openMoreSuggestions: boolean,
  setOpenMoreSuggestions: Dispatch<SetStateAction<boolean>>,
}

const ChatInput = ({
  question,
  setQuestion,
  sendMessage,
  status,
  models,
  isModelsLoading,
  controllerRef,
  openMoreSuggestions,
  setOpenMoreSuggestions
}: ChatInputProps) => {

  const containerRef = useRef<HTMLDivElement | null>(null);
  const { isMobile, state } = useSidebar();
  const [showButton, setShowButton] = useState(false);
  const [searchParams] = useSearchParams();
  const { model, setModel } = useChatStore();
  const chatId = searchParams.get("chatId");

  const { selectAiProviders } = useFlags();

  const handleSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    if(status === "streaming"){
          event.preventDefault();
          return;
    }
    event.preventDefault();
    sendMessage(question);
    setQuestion("");
  };


  const handleStopStream = () => {
    if (status !== "streaming" || !controllerRef) return
    controllerRef.current?.abort()
  }

  const handleScrollBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
  }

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

  return (
    <div className={cn('fixed bottom-0 right-0 w-full flex justify-center px-2 pb-5 bg-background',
      !isMobile ? state === "collapsed" ? " w-[calc(100%-var(--sidebar-width-icon))]" : " w-[calc(100%-var(--sidebar-width))]" : "w-full"
    )}>

      <div
        ref={containerRef}
        className={cn('pt-2 w-full text-center max-w-4xl lg:max-w-5xl')}
      >
        {showButton && chatId &&
          <Button
            variant={"ghost"} className="absolute left-1/2 -translate-1/2 -top-3 rounded-full bg-white dark:bg-black border border-gray-300 px-2!"
            size={"sm"}
            onClick={handleScrollBottom}>
            <ArrowDown />
          </Button>
        }


        <div className='relative'>
          {!chatId &&
            <SuggestionsPopver sendMessage={sendMessage} openMoreSuggestions={openMoreSuggestions} setOpenMoreSuggestions={setOpenMoreSuggestions} />
          }
        </div>

        <PromptInput onSubmit={handleSubmit} className={cn("flex items-center px-2 rounded-3xl transition-all duration-300 ", openMoreSuggestions && "rounded-t-none")}>
          {selectAiProviders ? (
            <PromptInputModelSelect value={model} onValueChange={setModel}>
              <PromptInputModelSelectTrigger className='truncate  md:overflow-visible'>
                <PromptInputModelSelectValue />
              </PromptInputModelSelectTrigger>
              <PromptInputModelSelectContent>
                {models?.map((model) => (
                  <PromptInputModelSelectItem key={model?.provider} value={model?.models[0]}
                                              onClick={() => setModel(model?.models[0])}
                                              className=''
                  >
                    {model?.models[0]}
                  </PromptInputModelSelectItem>
                ))}
              </PromptInputModelSelectContent>
            </PromptInputModelSelect>
          ) : (
            <div className="flex items-center px-3 py-2 text-sm border rounded-3xl bg-secondary/50">
              {isModelsLoading ? (<LoadingSpinner size={10} />) : (<span className="truncate md:overflow-visible">
                {models && models[0]?.models[0]}
              </span>)}
            </div>
          )}
          <PromptInputTextarea
            onChange={(e: { target: { value: SetStateAction<string>; }; }) => setQuestion(e.target.value)}
            value={question}
            placeholder="Write your question..."
            className="min-h-0 py-4 placeholder:text-sm translate-y-0.5 md:translate-y-0 md:placeholder:text-base"
          />
          <PromptInputToolbar className="p-0" onClick={handleStopStream}>
            <PromptInputSubmit disabled={!model || (!question && status != "streaming")} status={status} className="rounded-full" />
          </PromptInputToolbar>
        </PromptInput>
      </div>
    </div>
  );
};

export default ChatInput;
