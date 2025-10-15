import Chat from '.';
import { ChatMessage } from './types';

const messagesMock: ChatMessage[] = [
  {
    id: 'mock-1',
    role: 'user',
    content: 'Olá! Pode me explicar como criar um hook customizado em React?',
    timestamp: '09:58 AM',
  },
  {
    id: 'mock-2',
    role: 'assistant',
    content: 'Claro! Qual comportamento você precisa encapsular no hook?',
    timestamp: '09:59 AM',
  },
  {
    id: 'mock-3',
    role: 'user',
    content: 'Quero reutilizar uma lógica que busca dados e gerencia loading.',
    timestamp: '09:59 AM',
  },
  {
    id: 'mock-4',
    role: 'assistant',
    content:
      'Perfeito. Podemos criar um hook useFetchData que usa useEffect e useState. Deseja um exemplo?',
    timestamp: '10:00 AM',
  },
  {
    id: 'mock-5',
    role: 'user',
    content: 'Sim, gostaria de ver como ficaria o código base desse hook.',
    timestamp: '10:00 AM',
  },
  {
    id: 'mock-6',
    role: 'assistant',
    content:
      'Vou preparar um snippet para você que inclui tratamento de erros e cancelamento de requisições.',
    timestamp: '10:01 AM',
  },
];

const ChatUseExample = () => {
  return (
    <Chat
      messages={messagesMock}
      onCopy={message => {
        console.log('Copiado:', message.content);
      }}
    />
  );
};

export default ChatUseExample;
