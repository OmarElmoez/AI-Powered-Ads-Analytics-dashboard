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
  PromptInputTools,
} from '@/components/ui/shadcn-io/ai/prompt-input';
import { type Dispatch, type FormEventHandler, type SetStateAction } from 'react';
import type { TAiModels } from '../types';

type ChatInputProps = {
  question: string;
  setQuestion: Dispatch<SetStateAction<string>>;
  sendMessage: (question: string) => Promise<void>;
  status: "submitted" | "streaming" | "ready" | "error",
  models: TAiModels[] | undefined,
  model:string,
  setModel:Dispatch<SetStateAction<string>>
}

const ChatInput = ({
  question,
  setQuestion,
  sendMessage,
  status,
  models,
  model,
  setModel
}: ChatInputProps) => {


  const handleSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    if (!question || !model) return;
    sendMessage(question);
    setQuestion("");

  };



  return (
    <div className='pt-8 w-full pb-3'>
      <PromptInput onSubmit={handleSubmit} className="flex items-center px-2">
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
          className="min-h-0"
        />
        <PromptInputToolbar className="p-2">
          <PromptInputTools>
          </PromptInputTools>
          <PromptInputSubmit disabled={!question || !model || status !== "ready"} status={status} className="rounded-full" />
        </PromptInputToolbar>
      </PromptInput>
    </div>
  );
};

export default ChatInput;
