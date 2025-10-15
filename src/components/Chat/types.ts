export type ChatRole = 'user' | 'assistant';

export type ChatMessage = {
  id: string | number;
  role: ChatRole;
  content: string;
  timestamp?: string;
};

export type ChatProps = {
  isLoading?: boolean;
  messages: ChatMessage[];
  onCopy?: (message: ChatMessage) => void;
  copyButtonLabel?: string;
  copySuccessTitle?: string;
  copySuccessMessage?: string;
  assistantInitials?: string;
  emptyState?: React.ReactNode;
  inputValue?: string;
  onInputChange?: (text: string) => void;
  onSend?: (text: string) => void;
};
