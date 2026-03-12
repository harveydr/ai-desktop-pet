import { create } from 'zustand';
import type { Message } from '../../shared/types';

interface ChatStore {
  messages: Message[];
  isLoading: boolean;
  currentEmotion: string;
  addMessage: (message: Message) => void;
  setMessages: (messages: Message[]) => void;
  setIsLoading: (loading: boolean) => void;
  setCurrentEmotion: (emotion: string) => void;
  sendMessage: (content: string) => Promise<void>;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  messages: [],
  isLoading: false,
  currentEmotion: 'idle',

  addMessage: (message) => set((state) => ({
    messages: [...state.messages, message],
  })),

  setMessages: (messages) => set({ messages }),

  setIsLoading: (loading) => set({ isLoading: loading }),

  setCurrentEmotion: (emotion) => set({ currentEmotion: emotion }),

  sendMessage: async (content) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    set((state) => ({
      messages: [...state.messages, userMessage],
      isLoading: true,
      currentEmotion: 'thinking',
    }));

    try {
      let assistantContent = '';
      const assistantMessageId = (Date.now() + 1).toString();

      const cleanup = window.electronAPI.onAIStreamChunk((chunk) => {
        assistantContent += chunk;
        set((state) => {
          const newMessages = [...state.messages];
          const lastMessage = newMessages[newMessages.length - 1];
          
          if (lastMessage && lastMessage.role === 'assistant' && lastMessage.id === assistantMessageId) {
            newMessages[newMessages.length - 1] = {
              ...lastMessage,
              content: assistantContent,
            };
          } else {
            newMessages.push({
              id: assistantMessageId,
              role: 'assistant',
              content: assistantContent,
              timestamp: Date.now(),
            });
          }
          
          return { messages: newMessages };
        });
      });

      await window.electronAPI.sendToAIStream(get().messages);
      cleanup();

      set({ currentEmotion: 'happy' });
    } catch (error) {
      console.error('发送消息失败:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '抱歉，发生了错误，请稍后再试',
        timestamp: Date.now(),
      };
      set((state) => ({
        messages: [...state.messages, errorMessage],
        currentEmotion: 'sad',
      }));
    } finally {
      set({ isLoading: false });
    }
  },
}));
