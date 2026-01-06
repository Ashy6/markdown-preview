# Markdown 文档阅读器

一个基于 React + TypeScript + TailwindCSS 的现代化 Markdown 文档阅读器。

## 🌟 功能特性

- 📁 **文件上传**: 支持选择本地 Markdown 文件
- 🎯 **拖拽上传**: 支持拖拽文件到指定区域
- 🎨 **代码高亮**: 支持代码块的语法高亮显示
- 📱 **响应式设计**: 适配各种屏幕尺寸
- ⚡ **实时预览**: 左右分屏显示，实时查看渲染效果
- 📝 **编辑功能**: 支持直接编辑 Markdown 内容

## 🚀 快速开始

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm run dev
```

### 构建生产版本

```bash
pnpm run build
```

## 📋 技术栈

- **React 18** - 前端框架
- **TypeScript** - 类型安全
- **TailwindCSS** - 样式框架
- **React Markdown** - Markdown 解析
- **Remark GFM** - GitHub Flavored Markdown 支持
- **Rehype Highlight** - 代码高亮
- **React Syntax Highlighter** - 语法高亮组件
- **Lucide React** - 图标库

## 💡 使用方法

1. **文件上传**: 点击"选择文件"按钮，选择本地的 `.md` 文件
2. **拖拽上传**: 直接将 Markdown 文件拖拽到虚线区域
3. **实时编辑**: 在左侧编辑框中直接修改 Markdown 内容
4. **查看效果**: 右侧实时显示渲染后的效果

## 🎨 界面预览

应用采用现代化的设计风格：
- 清晰的标题和说明
- 直观的文件上传区域
- 左右分屏的布局设计
- 优雅的代码高亮显示
- 响应式的表格和引用样式

## 🔧 自定义配置

### 代码高亮主题

可以在 `src/components/MarkdownReader.tsx` 中修改代码高亮的主题：

```typescript
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
// 改为其他主题，如：vs-dark, atom-dark, etc.
```

### 样式定制

TailwindCSS 的配置可以在 `tailwind.config.js` 中调整。

## 📄 支持的 Markdown 语法

- 标题 (H1-H6)
- 段落和换行
- 粗体和斜体
- 列表 (有序和无序)
- 链接和图片
- 代码块和内联代码
- 表格
- 引用
- 分割线
- GitHub Flavored Markdown (GFM)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 📄 许可证

MIT License
