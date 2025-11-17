# Java 注解学习网站

<div align="center">

一个优雅、现代的 Java 注解学习平台，帮助开发者快速查阅和学习各种 Java 框架注解的使用方法。

</div>

## 📖 项目简介

这是一个专为 Java 开发者打造的交互式注解学习网站，提供了全面的注解文档和实用示例。项目收录了 JDK 原生注解以及 Spring Framework、Spring Boot、MyBatis 等主流框架的注解，每个注解都配有详细的属性说明和可运行的代码示例。

### 核心价值

- 🎯 **一站式查询**：集中展示多个框架的注解信息，无需在多个文档间切换
- 📝 **详尽示例**：每个注解都配有完整的代码示例，开箱即用
- 🔍 **智能搜索**：支持按名称、包名、分类等多维度搜索和筛选
- 💡 **属性详解**：清晰展示注解的所有可配置属性及其作用
- 📋 **一键复制**：代码示例支持快速复制，提升学习效率

## 🛠️ 技术栈

- **前端框架**：React 18.3
- **构建工具**：Vite 2.9
- **开发语言**：TypeScript 4.9
- **路由管理**：React Router DOM 6.22
- **代码高亮**：Prism.js 1.29
- **样式方案**：原生 CSS（支持深色模式）

## ✨ 功能特性

### 🎨 界面与交互

- **响应式设计**：适配桌面端和移动端，提供一致的浏览体验
- **主题切换**：自动适配系统主题（明亮/深色模式）
- **侧边栏导航**：快速切换不同框架的注解分类
- **高亮状态**：菜单项自动高亮当前选中的分类

### 📚 注解管理

- **框架分类**：支持 JDK、Spring Framework、Spring Boot、MyBatis 等分类
- **多维筛选**：按 Retention、Target 等元注解属性筛选
- **实时搜索**：支持注解名称、包名、全限定名的模糊搜索
- **状态记忆**：浏览器前进/后退时保持筛选状态，详情页返回时恢复列表状态

### 🔧 详情展示

- **完整信息**：展示注解的包名、全限定名、类别、Retention、Targets 等元数据
- **属性列表**：卡片化展示每个属性的名称、类型、默认值和详细说明
- **代码示例**：提供语法高亮的代码示例，并支持一键复制
- **视觉反馈**：复制按钮点击后显示"已复制"状态

## 🚀 快速开始

### 环境要求

- Node.js >= 14.0.0
- npm >= 6.0.0 或 yarn >= 1.22.0

### 安装依赖

```bash
# 克隆项目
git clone https://github.com/your-username/annotation-learning.git
cd annotation-learning

# 安装依赖
npm install
# 或使用 yarn
yarn install
```

### 启动开发服务器

```bash
npm run dev
# 或使用 yarn
yarn dev
```

访问 http://localhost:5173 即可查看网站。

### 构建生产版本

```bash
npm run build
# 或使用 yarn
yarn build
```

构建产物将输出到 `dist` 目录。

### 预览生产版本

```bash
npm run preview
# 或使用 yarn
yarn preview
```

## 📁 项目结构

```
annotation-learning/
├── src/
│   ├── components/          # React 组件
│   │   └── CodeBlock.tsx    # 代码块组件（语法高亮 + 复制功能）
│   ├── pages/               # 页面组件
│   │   ├── Home.tsx         # 首页
│   │   ├── AnnotationList.tsx    # 注解列表页
│   │   └── AnnotationDetail.tsx  # 注解详情页
│   ├── data/                # 注解数据（JSON 格式）
│   │   ├── jdk.json         # JDK 原生注解
│   │   ├── spring-core.json # Spring Core 注解
│   │   ├── spring-web.json  # Spring Web 注解
│   │   ├── spring-boot.json # Spring Boot 注解
│   │   └── mybatis.json     # MyBatis 注解
│   ├── App.tsx              # 应用根组件
│   ├── main.tsx             # 应用入口
│   └── styles.css           # 全局样式
├── index.html               # HTML 模板
├── package.json             # 项目配置
├── tsconfig.json            # TypeScript 配置
├── vite.config.ts           # Vite 配置
└── README.md                # 项目文档
```

## 🤝 贡献指南

欢迎所有形式的贡献！以下是一些参与方式：

### 添加新的注解数据

1. 在 `src/data/` 目录下找到对应框架的 JSON 文件
2. 按照以下格式添加注解信息：

```json
{
  "id": "unique-id",
  "name": "@AnnotationName",
  "qualifiedName": "com.example.AnnotationName",
  "package": "com.example",
  "category": "Framework Name",
  "retention": "RUNTIME",
  "targets": ["TYPE", "METHOD"],
  "documented": true,
  "inherited": false,
  "description": "注解的简要描述",
  "properties": [
    {
      "name": "propertyName",
      "type": "String",
      "default": "defaultValue",
      "description": "属性的详细说明"
    }
  ],
  "examples": [
    {
      "language": "java",
      "code": "import com.example.AnnotationName;\n\n@AnnotationName(propertyName=\"value\")\npublic class Example {\n  // 示例代码\n}\n",
      "explanation": "示例说明"
    }
  ],
  "tags": ["tag1", "tag2"]
}
```

### 代码示例规范

- ✅ 必须包含完整的 import 语句
- ✅ 必须展示注解的实际使用场景
- ✅ 对于有属性的注解，示例中必须演示主要属性的使用
- ✅ 避免仅用注释或占位符代替实际代码
- ✅ 所有大括号内的内容必须换行展示
- ✅ 代码必须是可编译、可运行的

### 提交流程

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

### 问题反馈

如果发现 Bug 或有功能建议，欢迎提交 [Issue](https://github.com/your-username/annotation-learning/issues)。

## 🚢 部署说明

### 部署到 GitHub Pages

1. 修改 `vite.config.ts`，设置正确的 `base` 路径：

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/annotation-learning/' // 替换为你的仓库名
})
```

2. 构建项目：

```bash
npm run build
```

3. 部署到 gh-pages 分支（可使用 gh-pages 工具）：

```bash
npm install -g gh-pages
gh-pages -d dist
```

4. 在仓库设置中启用 GitHub Pages，选择 `gh-pages` 分支作为源。

### 部署到 Vercel

1. 导入 GitHub 仓库到 Vercel
2. 构建命令：`npm run build`
3. 输出目录：`dist`
4. 点击部署即可

### 部署到 Netlify

1. 连接 GitHub 仓库
2. 构建命令：`npm run build`
3. 发布目录：`dist`
4. 点击部署

## 📄 许可证

本项目采用 [MIT License](LICENSE) 开源协议。

## 🙏 致谢

感谢以下开源项目：

- [React](https://reactjs.org/) - 用户界面库
- [Vite](https://vitejs.dev/) - 下一代前端构建工具
- [Prism.js](https://prismjs.com/) - 代码语法高亮
- [React Router](https://reactrouter.com/) - React 路由解决方案

---

<div align="center">

如果这个项目对你有帮助，欢迎 ⭐ Star 支持一下！

</div>
