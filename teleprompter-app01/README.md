# Pure Prompter (teleprompter-app01)

一个基于浏览器的纯前端提词器应用，采用极简黑蓝设计，支持镜像模式、可调速度与字体大小，完美适配手机、平板和电脑。

## ✨ 功能列表

- **文本输入与编辑：** 粘贴或输入演讲稿。
- **自动滚动：** 可调节滚动速度 (1-10 级)。
- **字体大小调节：** 20px - 150px 范围。
- **镜像模式：** 水平翻转文字，适配专业提词器玻璃。
- **全屏模式：** 沉浸式提词体验。
- **本地存储：** 自动保存脚本到浏览器。
- **响应式设计 (RWD)：** 适配多种设备。

## 🛠️ 技术栈

- React 18 + Vite
- Material UI (MUI)
- Lucide React (图标)

## 📋 环境需求

- Node.js >= 20.x (见 `.nvmrc`)
- npm >= 9.x

## 🚀 安装与启动

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

## 📦 生产构建

```bash
npm run build
```

构建产物将输出到 `dist/` 目录。

## 🌐 部署

本项目配置了 **GitHub Actions** 自动化部署：

1. 推送代码到 `master` 分支。
2. GitHub Actions 将自动构建并发布到 `gh-pages` 分支。
3. 在仓库设置中启用 **GitHub Pages**，选择 `gh-pages` 分支作为源。

## 📄 授权协议

MIT License
