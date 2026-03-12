export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface Config {
  openAIKey: string;
  theme: 'light' | 'dark';
  autoStart: boolean;
  avatarStyle: string;
}

export interface Reminder {
  id: number;
  title: string;
  description?: string;
  remindTime: number;
  isCompleted: boolean;
  createdAt: number;
}
