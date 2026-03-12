import { create } from 'zustand';
import type { Config } from '../../shared/types';
import { DEFAULT_CONFIG } from '../../shared/constants';

interface ConfigStore {
  config: Config;
  isSettingsOpen: boolean;
  setConfig: (config: Config) => void;
  updateConfig: (updates: Partial<Config>) => void;
  loadConfig: () => Promise<void>;
  saveConfig: () => void;
  toggleSettings: () => void;
}

export const useConfigStore = create<ConfigStore>((set, get) => ({
  config: DEFAULT_CONFIG,
  isSettingsOpen: false,

  setConfig: (config) => set({ config }),

  updateConfig: (updates) => set((state) => ({
    config: { ...state.config, ...updates },
  })),

  loadConfig: async () => {
    try {
      const config = await window.electronAPI.loadConfig();
      set({ config });
    } catch (error) {
      console.error('加载配置失败:', error);
    }
  },

  saveConfig: () => {
    window.electronAPI.saveConfig(get().config);
  },

  toggleSettings: () => set((state) => ({
    isSettingsOpen: !state.isSettingsOpen,
  })),
}));
