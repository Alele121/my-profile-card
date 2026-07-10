## 1. 架构设计

```mermaid
graph TD
    A[浏览器] --> B[Vite 开发服务器]
    B --> C[React 前端应用]
    C --> D[组件层]
    C --> E[动画效果层]
    D --> F[Hero 组件]
    D --> G[About 组件]
    D --> H[Skills 组件]
    D --> I[Experience 组件]
    D --> J[Contact 组件]
    E --> K[Framer Motion 动画]
    E --> L[Intersection Observer 滚动触发]
```

## 2. 技术描述

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 5
- **样式方案**：Tailwind CSS 3
- **动画库**：Framer Motion
- **图标库**：Lucide React
- **字体加载**：Google Fonts（Playfair Display + Source Sans 3）
- **初始化工具**：vite-init（react-ts 模板）

## 3. 路由定义

本项目为单页应用，无需路由配置。

## 4. 组件结构

| 组件名称 | 职责 |
|---------|------|
| App | 根组件，组织页面各区块 |
| HeroSection | 首屏展示，包含姓名、职位、滚动提示 |
| AboutSection | 个人简介，头像和描述文字 |
| SkillsSection | 技能标签网格展示 |
| ExperienceSection | 工作经历时间轴 |
| ContactSection | 联系方式和社交链接 |
| FadeInOnScroll | 通用滚动触发动画包装组件 |
| AnimatedText | 文字逐字/逐行动画组件 |

## 5. 项目文件结构

```
src/
├── components/
│   ├── FadeInOnScroll.tsx
│   └── AnimatedText.tsx
├── sections/
│   ├── HeroSection.tsx
│   ├── AboutSection.tsx
│   ├── SkillsSection.tsx
│   ├── ExperienceSection.tsx
│   └── ContactSection.tsx
├── App.tsx
├── main.tsx
└── index.css
```
