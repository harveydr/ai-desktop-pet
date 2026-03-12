import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Avatar } from './Avatar';
import { MessageList } from './MessageList';
import { ChatBox } from './ChatBox';
import { Settings } from './Settings';
import { useConfigStore } from '../stores/config-store';
import { useChatStore } from '../stores/chat-store';

export const MainWindow = () => {
  const { isSettingsOpen, toggleSettings, loadConfig } = useConfigStore();
  const { setMessages } = useChatStore();

  useEffect(() => {
    loadConfig();
    loadChatHistory();
  }, [loadConfig]);

  const loadChatHistory = async () => {
    try {
      const history = await window.electronAPI.loadChatHistory();
      setMessages(history);
    } catch (error) {
      console.error('加载聊天历史失败:', error);
    }
  };

  const handleClose = () => {
    window.electronAPI.hideMainWindow();
  };

  const handleSettings = () => {
    toggleSettings();
  };

  const handleQuit = () => {
    if (confirm('确定要退出应用吗？')) {
      window.electronAPI.quitApp();
    }
  };

  return (
    <div className="w-full h-full bg-gray-900/95 backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-700/50 shadow-2xl flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700/50">
        <div className="flex items-center gap-2">
          <span className="text-xl">🐱</span>
          <span className="text-white font-semibold">AI桌面宠物</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSettings}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            title="设置"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          <button
            onClick={handleQuit}
            className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-700 rounded-lg transition-colors"
            title="退出"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
          <button
            onClick={handleClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            title="隐藏"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex justify-center pt-4">
          <Avatar />
        </div>
        <MessageList />
        <ChatBox />
      </div>

      <Settings isOpen={isSettingsOpen} onClose={toggleSettings} />
    </div>
  );
};
