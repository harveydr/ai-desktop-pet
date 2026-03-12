import { contextBridge, ipcRenderer } from 'electron';
import type { Message, Config } from '../shared/types';

contextBridge.exposeInMainWorld('electronAPI', {
  showMainWindow: () => ipcRenderer.send('show-main-window'),
  hideMainWindow: () => ipcRenderer.send('hide-main-window'),
  setWindowPosition: (x: number, y: number) => 
    ipcRenderer.send('set-window-position', x, y),
  quitApp: () => ipcRenderer.send('quit-app'),
  
  sendToAI: (messages: Message[]) => 
    ipcRenderer.invoke('send-to-ai', messages),
  sendToAIStream: (messages: Message[]) => 
    ipcRenderer.invoke('send-to-ai-stream', messages),
  
  startRecording: () => ipcRenderer.send('start-recording'),
  stopRecording: () => ipcRenderer.invoke('stop-recording'),
  playSpeech: (text: string) => ipcRenderer.send('play-speech', text),
  
  executeTask: (command: string) => 
    ipcRenderer.invoke('execute-task', command),
  
  saveConfig: (config: Config) => ipcRenderer.send('save-config', config),
  loadConfig: () => ipcRenderer.invoke('load-config'),
  saveChatHistory: (messages: Message[]) => 
    ipcRenderer.send('save-chat-history', messages),
  loadChatHistory: () => ipcRenderer.invoke('load-chat-history'),
  
  onAIStreamChunk: (callback: (chunk: string) => void) => {
    const handler = (_: any, chunk: string) => callback(chunk);
    ipcRenderer.on('ai-stream-chunk', handler);
    return () => ipcRenderer.off('ai-stream-chunk', handler);
  },
});

declare global {
  interface Window {
    electronAPI: {
      showMainWindow: () => void;
      hideMainWindow: () => void;
      setWindowPosition: (x: number, y: number) => void;
      quitApp: () => void;
      sendToAI: (messages: Message[]) => Promise<string>;
      sendToAIStream: (messages: Message[]) => Promise<string>;
      startRecording: () => void;
      stopRecording: () => Promise<string>;
      playSpeech: (text: string) => void;
      executeTask: (command: string) => Promise<string>;
      saveConfig: (config: Config) => void;
      loadConfig: () => Promise<Config>;
      saveChatHistory: (messages: Message[]) => void;
      loadChatHistory: () => Promise<Message[]>;
      onAIStreamChunk: (callback: (chunk: string) => void) => () => void;
    };
  }
}
