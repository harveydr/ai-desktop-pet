# AI桌面宠物 v1.0.0

一款跨平台的AI桌面宠物软件，支持Windows和macOS。

## 功能特性

- 🐱 **悬浮球模式**：小巧的悬浮球随时待命
- 🎭 **虚拟形象**：带表情的AI助手
- 💬 **智能对话**：集成OpenAI GPT，支持流式输出
- 🔧 **任务执行**：打开应用、查询时间等
- 💾 **本地存储**：SQLite数据库存储对话历史
- 🎨 **精美的UI**：深色主题，流畅动画

## 技术栈

- **跨平台框架**：Electron
- **UI框架**：React 18 + TypeScript
- **状态管理**：Zustand
- **构建工具**：Vite
- **样式**：Tailwind CSS
- **动画**：Framer Motion
- **数据库**：SQLite (better-sqlite3)
- **AI**：OpenAI API

## 安装与运行

### 前置要求

- Node.js 18+
- npm 或 yarn

### 安装依赖

```bash
cd ai-desktop-pet-v1.0.0
npm install
```

### 开发模式

```bash
npm run electron:dev
```

### 构建生产版本

```bash
npm run electron:build
```

## 使用说明

1. **启动应用**：运行 `npm run electron:dev`
2. **配置API Key**：点击设置按钮，输入你的OpenAI API Key
3. **开始对话**：点击悬浮球打开主界面，开始与AI对话
4. **执行任务**：尝试说"打开记事本"或"现在几点了"

## 项目结构

```
ai-desktop-pet-v1.0.0/
├── src/
│   ├── main/              # 主进程代码
│   │   ├── services/      # 主进程服务
│   │   ├── main.ts        # 主进程入口
│   │   ├── preload.ts     # Preload脚本
│   │   └── window-manager.ts
│   ├── renderer/          # 渲染进程代码
│   │   ├── components/    # React组件
│   │   ├── stores/        # Zustand状态管理
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── shared/            # 共享代码
├── public/
├── package.json
├── vite.config.ts
└── README.md
```

## 许可证

MIT
