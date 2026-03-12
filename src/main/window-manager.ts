import { BrowserWindow, app, screen } from 'electron';
import path from 'path';
import { WINDOW_CONFIG } from '../shared/constants';

export class WindowManager {
  private floatWindow: BrowserWindow | null = null;
  private mainWindow: BrowserWindow | null = null;

  createFloatWindow() {
    const { width: screenWidth, height: screenHeight } = screen.getPrimaryDisplay().workAreaSize;
    
    this.floatWindow = new BrowserWindow({
      width: WINDOW_CONFIG.FLOAT_BALL.width,
      height: WINDOW_CONFIG.FLOAT_BALL.height,
      x: screenWidth - WINDOW_CONFIG.FLOAT_BALL.width - 20,
      y: screenHeight - WINDOW_CONFIG.FLOAT_BALL.height - 20,
      frame: false,
      transparent: true,
      alwaysOnTop: true,
      skipTaskbar: true,
      resizable: false,
      webPreferences: {
        preload: path.join(__dirname, 'preload.js'),
        nodeIntegration: false,
        contextIsolation: true,
      },
    });

    if (process.env.VITE_DEV_SERVER_URL) {
      this.floatWindow.loadURL(`${process.env.VITE_DEV_SERVER_URL}?float=true`);
    } else {
      this.floatWindow.loadFile(path.join(__dirname, '../dist/index.html'), {
        search: '?float=true',
      });
    }

    this.floatWindow.setIgnoreMouseEvents(false);
  }

  createMainWindow() {
    this.mainWindow = new BrowserWindow({
      width: WINDOW_CONFIG.MAIN_WINDOW.width,
      height: WINDOW_CONFIG.MAIN_WINDOW.height,
      frame: false,
      transparent: true,
      alwaysOnTop: true,
      show: false,
      webPreferences: {
        preload: path.join(__dirname, 'preload.js'),
        nodeIntegration: false,
        contextIsolation: true,
      },
    });

    if (process.env.VITE_DEV_SERVER_URL) {
      this.mainWindow.loadURL(`${process.env.VITE_DEV_SERVER_URL}?main=true`);
    } else {
      this.mainWindow.loadFile(path.join(__dirname, '../dist/index.html'), {
        search: '?main=true',
      });
    }
  }

  showMainWindow() {
    if (this.mainWindow) {
      this.mainWindow.show();
      this.mainWindow.focus();
    }
  }

  hideMainWindow() {
    if (this.mainWindow) {
      this.mainWindow.hide();
    }
  }

  setWindowPosition(x: number, y: number) {
    if (this.floatWindow) {
      this.floatWindow.setPosition(x, y);
    }
  }

  getFloatWindow() {
    return this.floatWindow;
  }

  getMainWindow() {
    return this.mainWindow;
  }

  closeAll() {
    if (this.floatWindow) {
      this.floatWindow.close();
      this.floatWindow = null;
    }
    if (this.mainWindow) {
      this.mainWindow.close();
      this.mainWindow = null;
    }
  }
}
