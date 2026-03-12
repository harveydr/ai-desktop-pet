import { app, ipcMain, BrowserWindow } from 'electron';
import { WindowManager } from './window-manager';
import { StorageService } from './services/storage-service';
import { AIService } from './services/ai-service';
import { TaskExecutor } from './services/task-executor';
import type { Message, Config } from '../shared/types';

let windowManager: WindowManager;
let storageService: StorageService;
let aiService: AIService;
let taskExecutor: TaskExecutor;

process.env.ELECTRON_DISABLE_SECURITY_WARNINGS = 'true';

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (windowManager) {
      windowManager.showMainWindow();
    }
  });

  app.whenReady().then(() => {
    storageService = new StorageService();
    aiService = new AIService();
    taskExecutor = new TaskExecutor();
    windowManager = new WindowManager();

    const config = storageService.loadConfig();
    aiService.setApiKey(config.openAIKey);

    windowManager.createFloatWindow();
    windowManager.createMainWindow();

    registerIPCHandlers();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        windowManager.createFloatWindow();
        windowManager.createMainWindow();
      }
    });
  });
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  if (windowManager) {
    windowManager.closeAll();
  }
});

function registerIPCHandlers() {
  ipcMain.on('show-main-window', () => {
    windowManager.showMainWindow();
  });

  ipcMain.on('hide-main-window', () => {
    windowManager.hideMainWindow();
  });

  ipcMain.on('set-window-position', (_, x: number, y: number) => {
    windowManager.setWindowPosition(x, y);
  });

  ipcMain.on('quit-app', () => {
    app.quit();
  });

  ipcMain.handle('send-to-ai', async (_, messages: Message[]) => {
    return await aiService.chat(messages);
  });

  ipcMain.handle('send-to-ai-stream', async (_, messages: Message[]) => {
    const mainWindow = windowManager.getMainWindow();
    for await (const chunk of aiService.chatStream(messages)) {
      mainWindow?.webContents.send('ai-stream-chunk', chunk);
    }
    return 'done';
  });

  ipcMain.on('start-recording', () => {
    console.log('开始录音');
  });

  ipcMain.handle('stop-recording', async () => {
    console.log('停止录音');
    return '';
  });

  ipcMain.on('play-speech', (_, text: string) => {
    console.log('播放语音:', text);
  });

  ipcMain.handle('execute-task', async (_, command: string) => {
    return await taskExecutor.executeCommand(command, process.platform);
  });

  ipcMain.handle('load-config', () => {
    return storageService.loadConfig();
  });

  ipcMain.on('save-config', (_, config: Config) => {
    storageService.saveConfig(config);
    aiService.setApiKey(config.openAIKey);
  });

  ipcMain.handle('load-chat-history', () => {
    return storageService.loadChatHistory();
  });

  ipcMain.on('save-chat-history', (_, messages: Message[]) => {
    storageService.saveChatHistory(messages);
  });
}
