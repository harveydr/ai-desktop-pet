import { motion } from 'framer-motion';
import { useChatStore } from '../stores/chat-store';

interface AvatarProps {
  className?: string;
}

const emotions = {
  idle: '😊',
  happy: '😄',
  thinking: '🤔',
  surprised: '😮',
  sad: '😢',
};

export const Avatar = ({ className = '' }: AvatarProps) => {
  const currentEmotion = useChatStore((state) => state.currentEmotion);
  const isLoading = useChatStore((state) => state.isLoading);

  return (
    <div className={`relative ${className}`}>
      <motion.div
        className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center shadow-2xl"
        animate={{
          scale: isLoading ? [1, 1.05, 1] : 1,
        }}
        transition={{
          scale: {
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
      >
        <motion.span
          key={currentEmotion}
          className="text-6xl"
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          {emotions[currentEmotion as keyof typeof emotions] || emotions.idle}
        </motion.span>
      </motion.div>
      
      {isLoading && (
        <motion.div
          className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-purple-500 rounded-full"
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
};
