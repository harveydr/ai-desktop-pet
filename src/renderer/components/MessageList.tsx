import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useChatStore } from '../stores/chat-store';

export const MessageList = () => {
  const messages = useChatStore((state) => state.messages);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto p-4 space-y-4"
    >
      {messages.length === 0 && (
        <div className="flex flex-col items-center justify-center h-full text-gray-400">
          <span className="text-4xl mb-2">👋</span>
          <p>你好！有什么我可以帮助你的吗？</p>
        </div>
      )}
      
      {messages.map((message, index) => (
        <motion.div
          key={message.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          <div
            className={`max-w-[80%] rounded-2xl px-4 py-3 ${
              message.role === 'user'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-tr-sm'
                : 'bg-gray-700 text-white rounded-tl-sm'
            }`}
          >
            <p className="whitespace-pre-wrap break-words">{message.content}</p>
            <p className="text-xs opacity-60 mt-1 text-right">
              {new Date(message.timestamp).toLocaleTimeString('zh-CN', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
