# Vue 3 高级学习项目

一个基于 Vue 3 + TypeScript + Vite 的高级学习项目，包含 13 个精心设计的 Demo 案例，涵盖 Vue 3 的核心概念、高级特性和最佳实践。

## 📋 项目概述

本项目是一个 Vue 3 高级学习资源库，通过实际的代码示例帮助开发者深入理解 Vue 3 的各种特性和使用技巧。每个 Demo 都专注于特定的知识点，从基础的组件封装到高级的响应式 API，为 Vue 3 开发者提供全面的学习参考。

## 🚀 技术栈

- **Vue 3.5.22** - 渐进式 JavaScript 框架
- **TypeScript 5.9.3** - JavaScript 的超集，提供静态类型检查
- **Vite 7.1.7** - 下一代前端构建工具
- **Vue Router 4.6.3** - Vue.js 官方路由管理器
- **Element Plus 2.11.5** - 基于 Vue 3 的组件库
- **Sass 1.93.2** - CSS 预处理器
- **SortableJS 1.15.6** - 拖拽排序库
- **Lodash 4.17.21** - JavaScript 实用工具库

## 📚 学习内容

### Demo 1: 优雅的封装 Loading
- 学习如何封装带 loading 状态的按钮组件
- 掌握组件属性透传和事件处理
- 理解异步操作的最佳实践

### Demo 2: 深层二次封装组件
- 学习如何深度封装第三方组件
- 掌握插槽（slot）的使用和透传
- 理解组件 ref 的获取和操作

### Demo 3: useTemplateRef 获取 ref 实例
- 学习 Vue 3.5 新增的 useTemplateRef API
- 理解 useTemplateRef 的实现原理
- 掌握模板引用的最佳实践

### Demo 4: 延迟渲染组件优化
- 学习使用 useDefer 优化大量组件渲染
- 掌握性能优化的实用技巧
- 理解渐进式渲染的概念

### Demo 5: 函数式编程实践
- 学习函数式编程在 Vue 中的应用
- 掌握高阶函数和纯函数的使用
- 理解函数组合的概念

### Demo 6: Vue 响应式数据的新 API
- 深入学习 Vue 3 响应式系统
- 掌握 readonly、markRaw、isRef、isProxy 等 API
- 理解 shallow 系列 API 的使用场景
- 学习 toRaw、toRef、toRefs 的应用

### Demo 7: 全局状态管理
- 学习不使用 Vuex/Pinia 的状态管理方案
- 掌握 provide/inject 的高级用法
- 理解响应式数据的全局共享

### Demo 8: 组件通信模式
- 学习父子组件通信的多种方式
- 掌握事件传递和数据绑定
- 理解组件间解耦的最佳实践

### Demo 9: 自定义 Hook 实现拖拽
- 学习如何封装可复用的 Hook
- 掌握 SortableJS 的 Vue 3 集成
- 理解组合式 API 的设计模式

### Demo 10: 无渲染组件实现
- 学习无渲染组件（Renderless Component）的概念
- 掌握逻辑与视图分离的设计模式
- 理解高度可复用组件的设计思路

### Demo 11: 组件属性透传
- 学习 Vue 3 的 attrs 透传机制
- 掌握 inheritAttrs 的使用
- 理解组件属性的继承规则

### Demo 12: 父子组件数据同步
- 学习双向数据绑定的实现
- 掌握 v-model 的自定义实现
- 理解数据流的设计原则

### Demo 13: useVModel 实现原理
- 深入理解 useVModel 的实现机制
- 学习自定义 v-model 的最佳实践
- 掌握响应式数据的双向绑定

## 🛠️ 开发环境

### 环境要求
- Node.js >= 16.0.0
- npm >= 7.0.0 或 yarn >= 1.22.0

### 安装依赖
```bash
# 使用 npm
npm install

# 或使用 yarn
yarn install
```

### 启动开发服务器
```bash
# 使用 npm
npm run dev

# 或使用 yarn
yarn dev
```

访问 http://localhost:4567 查看项目

### 构建生产版本
```bash
# 使用 npm
npm run build

# 或使用 yarn
yarn build
```

### 预览生产构建
```bash
# 使用 npm
npm run preview

# 或使用 yarn
yarn preview
```

## 📁 项目结构

```
vue3-high-learning/
├── public/                 # 静态资源目录
├── src/
│   ├── assets/            # 资源文件
│   │   └── style/         # 样式文件
│   │       ├── global.scss
│   │       ├── index.scss
│   │       ├── pages/     # 页面样式
│   │       └── utils/     # 工具样式
│   ├── components/        # 全局组件
│   ├── router/           # 路由配置
│   │   └── index.ts
│   ├── types/            # 类型定义
│   ├── utils/            # 工具函数
│   ├── views/            # 页面组件
│   │   ├── home/         # 首页
│   │   ├── layout/       # 布局组件
│   │   ├── demo1/        # Demo 1: 优雅的封装Loading
│   │   ├── demo2/        # Demo 2: 深层二次封装组件
│   │   ├── demo3/        # Demo 3: useTemplateRef
│   │   ├── demo4/        # Demo 4: 延迟渲染组件优化
│   │   ├── demo5/        # Demo 5: 函数式编程实践
│   │   ├── demo6/        # Demo 6: Vue响应式数据的新API
│   │   ├── demo7/        # Demo 7: 全局状态管理
│   │   ├── demo8/        # Demo 8: 组件通信模式
│   │   ├── demo9/        # Demo 9: 自定义Hook实现拖拽
│   │   ├── demo10/       # Demo 10: 无渲染组件实现
│   │   ├── demo11/       # Demo 11: 组件属性透传
│   │   ├── demo12/       # Demo 12: 父子组件数据同步
│   │   └── demo13/       # Demo 13: useVModel实现原理
│   ├── App.vue           # 根组件
│   └── main.ts           # 入口文件
├── .env.development      # 开发环境配置
├── .env.production       # 生产环境配置
├── index.html            # HTML 模板
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript 配置
├── vite.config.ts        # Vite 配置
└── README.md             # 项目说明
```

## 🎯 学习路径建议

### 初学者路径
1. **Demo 1-3**: 从基础的组件封装开始，理解 Vue 3 的基本概念
2. **Demo 6**: 深入学习 Vue 3 的响应式系统
3. **Demo 8**: 掌握组件通信的基本模式

### 进阶路径
1. **Demo 4-5**: 学习性能优化和函数式编程
2. **Demo 7**: 理解状态管理的设计模式
3. **Demo 9-10**: 掌握高级组件设计模式

### 高级路径
1. **Demo 11-13**: 深入理解 Vue 3 的高级特性
2. 结合源码分析，理解实现原理
3. 在实际项目中应用所学知识

## 🔧 配置说明

### Vite 配置特性
- **自动导入**: 配置了 Vue 和 Vue Router 的自动导入
- **路径别名**: 支持 `@` 和 `~` 路径别名
- **代理配置**: 支持开发环境 API 代理
- **构建优化**: 配置了生产环境的构建优化

### 环境变量
- `VITE_APP_BASE_API`: API 基础路径
- `VITE_APP_API_ADDRESS`: API 服务地址

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request 来改进这个项目！

### 贡献步骤
1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的修改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 👨‍💻 作者

**WangZhiYu** - [w19165802736@163.com](mailto:w19165802736@163.com)

## 🙏 致谢

- Vue.js 团队提供的优秀框架
- Element Plus 团队提供的组件库
- 所有为开源社区做出贡献的开发者们

---

⭐ 如果这个项目对你有帮助，请给它一个 Star！
