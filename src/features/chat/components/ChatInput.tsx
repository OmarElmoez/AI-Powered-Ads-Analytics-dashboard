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
} from '@/components/ui/shadcn-io/ai/prompt-input';
import { useEffect, useState, type Dispatch, type FormEventHandler, type RefObject, type SetStateAction } from 'react';
import type { TAiModels } from '../types';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

type ChatInputProps = {
  question: string;
  setQuestion: Dispatch<SetStateAction<string>>;
  sendMessage: (question: string) => Promise<void>;
  status: "submitted" | "streaming" | "ready" | "error",
  models: TAiModels[] | undefined,
  model: string,
  setModel: Dispatch<SetStateAction<string>>,
  controllerRef: RefObject<AbortController | null>
}

const ChatInput = ({
  question,
  setQuestion,
  sendMessage,
  status,
  models,
  model,
  setModel,
  controllerRef
}: ChatInputProps) => {

  const [showButton, setShowButton] = useState(false);
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");
  const handleSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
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
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className='pt-4 w-full pb-5 bg-background  fixed left-1/2 -translate-x-1/2  bottom-0 max-w-3xl lg:max-w-5xl mx-auto'>
      {showButton && chatId &&
        <Button
          variant={"ghost"} className="absolute left-1/2 -translate-1/2 -top-3 rounded-full bg-white border border-gray-300 px-2! hover:bg-transparent"
          size={"sm"}
          onClick={handleScrollBottom}>
          <ArrowDown />
        </Button>
      }
      <PromptInput onSubmit={handleSubmit} className="flex items-center px-2 rounded-3xl ">
        <PromptInputModelSelect onValueChange={setModel} value={model}>
          <PromptInputModelSelectTrigger>
            <PromptInputModelSelectValue />
          </PromptInputModelSelectTrigger>
          <PromptInputModelSelectContent>
            {models?.map((model) => (
              <PromptInputModelSelectItem key={model?.provider} value={model?.models[0]}
                onClick={() => setModel(model?.models[0])}
              >
                {model?.models[0]}
              </PromptInputModelSelectItem>
            ))}
          </PromptInputModelSelectContent>
        </PromptInputModelSelect>
        <PromptInputTextarea
          onChange={(e: { target: { value: SetStateAction<string>; }; }) => setQuestion(e.target.value)}
          value={question}
          placeholder="Write your question..."
          className="min-h-0 py-4"
        />
        <PromptInputToolbar className="  p-0" onClick={handleStopStream}>
          <PromptInputSubmit disabled={!model || (!question && status != "streaming")} status={status} className="rounded-full" />
        </PromptInputToolbar>
      </PromptInput>
    </div>
  );
};

export default ChatInput;
