import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export class TaskExecutor {
  async executeCommand(command: string, platform: string): Promise<string> {
    const lowerCommand = command.toLowerCase();

    if (lowerCommand.includes('打开') || lowerCommand.includes('open')) {
      return this.openApp(command, platform);
    }

    if (lowerCommand.includes('天气')) {
      return this.getWeather();
    }

    if (lowerCommand.includes('时间') || lowerCommand.includes('几点')) {
      return this.getTime();
    }

    return '我可以帮您打开应用、查询天气和时间，请告诉我您需要什么帮助？';
  }

  private async openApp(command: string, platform: string): Promise<string> {
    let appName = command
      .replace(/打开|open/i, '')
      .trim();

    if (!appName) {
      return '请告诉我您想打开哪个应用？';
    }

    try {
      if (platform === 'darwin') {
        await execAsync(`open -a "${appName}"`);
      } else if (platform === 'win32') {
        await execAsync(`start "" "${appName}"`);
      } else {
        return '抱歉，暂不支持此平台';
      }
      return `已尝试打开 ${appName}`;
    } catch (error) {
      console.error('打开应用失败:', error);
      return `无法找到或打开应用 "${appName}"`;
    }
  }

  private getWeather(): string {
    return '天气功能需要配置天气API，请在设置中配置相关信息';
  }

  private getTime(): string {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const dateStr = now.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    });
    return `现在是 ${dateStr} ${timeStr}`;
  }
}
