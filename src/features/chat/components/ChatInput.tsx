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
import { type Dispatch, type FormEventHandler, type RefObject, type SetStateAction } from 'react';
import type { TAiModels } from '../types';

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


  const handleSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    if (!question || !model) return;
    sendMessage(question);
    setQuestion("");
  };


  const handleStopStream = () => {
    if (status !== "streaming" || !controllerRef) return
    controllerRef.current?.abort()
  }


  return (
    <div className='pt-8 w-full pb-3'>
      <PromptInput onSubmit={handleSubmit} className="flex items-center px-2 rounded-3xl">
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
