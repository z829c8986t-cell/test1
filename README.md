# 🌟 今日运势抽签工具

一款轻松治愈的每日运势工具，专为职场人设计。

## ✨ 功能特色

- 🎴 **10张精美卡牌** - 每张都有独特的签文和运势解读（MVP版本）
- 🎯 **7种运势类型** - 综合运势 + 6大专项运势（事业/财运/感情/健康/学业/人际）
- ⏳ **仪式感体验** - 3秒祈祷动画 + 精美翻牌效果
- 🤖 **AI个性化建议** - 智能生成今日行动指南
- 🎨 **现代设计风格** - 渐变色卡片 + 流畅动画
- 📱 **响应式布局** - 完美适配移动端和桌面端

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 🛠️ 技术栈

- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS
- **动画**: Framer Motion
- **状态管理**: Zustand
- **路由**: React Router v6
- **AI服务**: OpenAI API (可选)

## 📦 项目结构

```
fortune-draw/
├── src/
│   ├── components/        # React组件
│   │   ├── HomePage.tsx      # 首页（运势类型选择）
│   │   ├── DrawPage.tsx      # 抽签页（卡牌网格）
│   │   ├── PrayerAnimation.tsx # 祈祷动画
│   │   └── ResultPage.tsx    # 结果页（运势详情）
│   ├── data/              # 数据文件
│   │   └── cards.json        # 卡牌数据
│   ├── services/          # 业务逻辑
│   │   ├── storage.ts        # localStorage管理
│   │   ├── cardPicker.ts     # 抽签算法
│   │   └── aiService.ts      # AI服务
│   ├── hooks/             # React Hooks
│   │   └── useFortuneStore.ts # Zustand状态管理
│   ├── types/             # TypeScript类型
│   │   └── index.ts
│   ├── utils/             # 工具函数
│   │   └── helpers.ts
│   ├── App.tsx            # 根组件
│   ├── main.tsx           # 入口文件
│   └── index.css          # 全局样式
├── public/                # 静态资源
├── .env.example           # 环境变量示例
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## ⚙️ 配置

### AI功能（可选）

如果你想启用AI生成个性化建议功能，请：

1. 复制 `.env.example` 为 `.env`
2. 填入你的OpenAI API Key：

```bash
VITE_OPENAI_API_KEY=your_api_key_here
```

如果不配置API Key，应用将使用预设建议，功能完全正常。

## 📝 使用说明

1. **选择运势类型** - 首页选择你想要抽取的运势类型
2. **选择卡牌** - 从10张卡牌中选择一张（MVP版本）
3. **诚心祈祷** - 等待3秒祈祷动画
4. **查看结果** - 查看完整的运势详情和建议
5. **每日限制** - 每个运势类型每天只能抽取1次

## 🎯 核心设计理念

- **轻松治愈** - 不恐吓、不迷信，只提供正能量
- **仪式感** - 3秒祈祷让用户更投入
- **实用性** - AI建议具有实际指导意义
- **美观简洁** - 现代审美，符合职场人群

## 🔮 未来规划

- [ ] 扩展到完整的50张卡牌
- [ ] 运势日历（查看历史）
- [ ] 心愿卡片功能
- [ ] 分享截图到社交媒体
- [ ] 多主题皮肤
- [ ] 用户登录系统
- [ ] 社交功能

## 📄 License

MIT License

## 👤 作者

首席产品设计师 × Claude Code

---

**祝你每天都有好运气！🍀**
