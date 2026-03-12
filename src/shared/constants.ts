export const WINDOW_CONFIG = {
  FLOAT_BALL: {
    width: 60,
    height: 60,
  },
  MAIN_WINDOW: {
    width: 400,
    height: 600,
  },
};

export const DEFAULT_CONFIG = {
  openAIKey: '',
  theme: 'dark' as const,
  autoStart: false,
  avatarStyle: 'default',
};

export const EMOTIONS = ['idle', 'happy', 'thinking', 'surprised', 'sad'] as const;
