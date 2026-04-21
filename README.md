# Form Design - Vue 动态表单设计器

![form-design](/images/Snipaste_2026-04-21_21-08-34.png)
![form-design](/images/Snipaste_2026-04-21_21-08-38.png)
![form-design](/images/Snipaste_2026-04-21_21-09-32.png)

## 📋 项目简介

Form Design 是一个基于 Vue 3 + Element Plus 的可视化动态表单设计器，支持通过拖拽方式快速构建复杂的表单界面。系统提供了丰富的表单组件、布局组件和高级功能，让开发者能够轻松创建专业级的表单应用。

## ✨ 核心特性

### 🎯 可视化设计
- **拖拽式构建**: 通过直观的拖拽操作快速搭建表单
- **实时预览**: 设计过程中实时查看表单效果
- **组件面板**: 丰富的组件库，支持分类浏览

### 📦 丰富的组件库

#### 基础表单组件
- **输入框 (Input)**: 文本输入、数字输入
- **选择器 (Select)**: 下拉选择、多选、远程数据源
- **日期时间 (Date/Time)**: 日期选择、时间选择、日期范围
- **开关 (Switch)**: 开关控件
- **滑块 (Slider)**: 数值滑块
- **评分 (Rate)**: 星级评分
- **上传 (Upload)**: 文件上传、图片上传

#### 布局组件
- **栅格布局 (Grid)**: 响应式栅格系统
- **表格布局 (Table)**: 表格形式布局
- **标签页 (Tabs)**: 标签页容器
- **控制器 (Controller)**: 布局控制组件

#### 装饰组件
- **文本 (Text)**: 静态文本显示
- **分割线 (Divider)**: 内容分割线
- **HTML**: 自定义HTML内容
- **警告框 (Alert)**: 提示信息展示

#### 高级组件
- **级联选择 (Cascader)**: 多级联动选择
- **批量操作 (Batch)**: 批量处理功能
- **状态管理 (State)**: 表单状态控制

### 🔧 高级功能
- **组件联动**: 组件间数据联动和事件响应
- **表单验证**: 内置验证规则，支持自定义验证
- **数据源配置**: 支持远程数据源和静态数据
- **属性配置**: 可视化组件属性配置面板
- **代码生成**: 自动生成表单配置JSON
- **国际化**: 支持中英文界面

## 🚀 快速开始

### 环境要求
- Node.js >= 20.19.0 或 >= 22.12.0
- npm 或 yarn

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 代码检查
```bash
npm run lint
```

### 代码格式化
```bash
npm run format
```

## 📖 使用指南

### 基本使用

1. **启动项目**: 运行 `npm run dev` 启动开发服务器
2. **设计表单**: 在可视化设计器中拖拽组件构建表单
3. **配置属性**: 在右侧属性面板配置组件属性
4. **预览效果**: 实时预览表单效果
5. **导出配置**: 生成表单JSON配置

### 组件使用示例

```javascript
// 在Vue组件中使用表单设计器
import FormDesign from '@/packages/form-design'

export default {
  components: {
    FormDesign
  },
  data() {
    return {
      formConfig: {}
    }
  }
}
```

## 🏗️ 项目结构

```
form-design/
├── packages/                 # 核心包
│   ├── form-design/         # 表单设计器核心
│   │   ├── items/           # 组件库
│   │   │   ├── base/        # 基础组件
│   │   │   ├── layout/      # 布局组件
│   │   │   ├── decorate/    # 装饰组件
│   │   │   └── application/ # 应用组件
│   │   ├── panel-container/ # 容器面板
│   │   ├── panel-drag/      # 拖拽面板
│   │   ├── panel-header/    # 头部面板
│   │   └── panel-properties/# 属性面板
│   ├── ng-form/             # 表单渲染器
│   ├── locale/              # 国际化
│   └── utils/               # 工具函数
├── src/                     # 源码目录
│   ├── components/          # 公共组件
│   ├── custom-form/         # 自定义表单
│   ├── data/                # 示例数据
│   ├── router/              # 路由配置
│   ├── stores/              # 状态管理
│   └── views/               # 页面视图
└── public/                  # 静态资源
```

### NgForm 组件

用于根据JSON配置渲染表单：

```vue
<template>
  <ng-form :config="formConfig" v-model="formData" />
</template>

<script>
import NgForm from '@/packages/ng-form'

export default {
  components: { NgForm },
  data() {
    return {
      formConfig: {},
      formData: {}
    }
  }
}
</script>
```

## 🛠️ 开发指南

### 添加自定义组件

1. 在 `packages/form-design/items/` 下创建组件目录
2. 创建组件文件：
   - `index.vue`: 组件视图
   - `properties.vue`: 属性配置面板
   - `index.js`: 组件注册配置

3. 组件配置示例：

```javascript
// index.js
export default {
  name: 'custom-component',
  title: '自定义组件',
  icon: 'el-icon-custom',
  category: 'base',
  component: () => import('./index.vue'),
  properties: () => import('./properties.vue'),
  defaultConfig: {
    label: '自定义组件',
    field: 'customField'
  }
}
```

### 国际化支持

项目支持中英文国际化，语言文件位于 `packages/locale/lang/`：

```javascript
// zh_CN.js
export default {
  formDesign: {
    title: '表单设计器',
    components: '组件库',
    properties: '属性配置'
  }
}
```

## 🤝 贡献指南

我们欢迎任何形式的贡献！请遵循以下步骤：

1. Fork 本项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

### 开发规范
- 使用 ESLint + Prettier 进行代码格式化
- 遵循 Vue 3 组合式 API 最佳实践
- 添加必要的注释和文档
- 确保代码通过所有测试

## 📄 许可证

本项目基于 MIT 许可证开源 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

感谢以下开源项目的支持：
- [Vue 3](https://vuejs.org/) - 渐进式JavaScript框架
- [Element Plus](https://element-plus.org/) - Vue 3 UI组件库
- [Vue Draggable](https://github.com/SortableJS/Vue.Draggable) - 拖拽功能

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 提交 [Issue](https://github.com/your-repo/form-design/issues)
- 发送邮件至: your-email@example.com

---

⭐ 如果这个项目对你有帮助，请给我们一个 Star！