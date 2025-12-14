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
import { type Dispatch, type FormEventHandler, type SetStateAction, useState } from 'react';

const models = [
  {id: 'gpt-4o', name: 'GPT-4o'},
  {id: 'claude-3-5-sonnet-20241022', name: 'Claude 3.5 Sonnet'},
  {id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro'},
];

type ChatInputProps = {
  question: string;
  setQuestion: Dispatch<SetStateAction<string>>
}

const ChatInput = ({question, setQuestion}: ChatInputProps) => {
  const [text, setText] = useState<string>('');
  const [model, setModel] = useState<string>(models[0].id);
  const [status, setStatus] = useState<
    'submitted' | 'streaming' | 'ready' | 'error'
  >('ready');
  console.log(text,setText,setStatus)
  const handleSubmit: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    if (!question) {
      return;
    }
    console.log('from chat input: ', question);
    setQuestion("");
  };
  return (
    <div className='py-8 w-full'>
      <PromptInput onSubmit={handleSubmit} className="flex items-center px-2">
        <PromptInputModelSelect onValueChange={setModel} value={model}>
          <PromptInputModelSelectTrigger>
            <PromptInputModelSelectValue />
          </PromptInputModelSelectTrigger>
          <PromptInputModelSelectContent>
            {models.map((model) => (
              <PromptInputModelSelectItem key={model.id} value={model.id}>
                {model.name}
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
            {/*<PromptInputButton>*/}
            {/*  <PaperclipIcon size={16} />*/}
            {/*</PromptInputButton>*/}
            {/*<PromptInputButton>*/}
            {/*  <MicIcon size={16} />*/}
            {/*  <span>Voice</span>*/}
            {/*</PromptInputButton>*/}
          </PromptInputTools>
          <PromptInputSubmit disabled={!question} status={status} className="rounded-full" />
        </PromptInputToolbar>
      </PromptInput>
    </div>
  );
};

export default ChatInput;
