# Claude Code 源码深度解析 - 网页版

基于赛博朋克科技感深色主题设计的 Claude Code 源码分析网站。

## 🎨 设计特点

- **深色主题**: 深蓝到黑色渐变背景 (#0a0a0f → #1a1a2e)
- **霓虹高亮**: 青色/紫色渐变强调色 (#00d4ff, #8b5cf6, #ec4899)
- **发光效果**: 文字发光、边框发光、悬浮动画
- **响应式布局**: 左侧固定导航 + 右侧滚动内容
- **代码高亮**: Prism 语法高亮，支持 TypeScript

## 📁 项目结构

```
claude-code-analysis-web/
├── src/
│   ├── components/     # React 组件
│   │   ├── CodeBlock.tsx
│   │   ├── Hero.tsx
│   │   ├── Navigation.tsx
│   │   ├── Stats.tsx
│   │   └── Table.tsx
│   ├── data/
│   │   └── content.ts  # 14个章节内容
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── dist/               # 构建输出
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🚀 本地运行

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 📦 部署

构建后的 `dist/` 目录可以部署到任何静态托管服务：
- GitHub Pages
- Vercel
- Netlify
- Cloudflare Pages

## 📝 内容概览

14个深度解析章节：
1. 整体架构和技术栈
2. 启动流程和性能优化
3. 工具系统（40+工具详解）
4. QueryEngine 查询引擎
5. 命令系统（50+命令）
6. UI组件系统（Ink+React）
7. 权限控制系统
8. MCP协议集成
9. 多Agent系统
10. 记忆和Skill系统
11. IDE Bridge桥接
12. 成本追踪
13. 技术栈总结
14. 启示与借鉴

---

基于 Claude Code 泄露源码分析 | 仅供学习研究
