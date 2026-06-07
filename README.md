# Vue Gantt

一个轻量的 Vue 3 甘特图插件。项目采用模块化源码结构，并由 Vite 打包为单个 `dist/gantt-plugin.js`，样式会自动注入页面。

## 开发

```bash
npm install
npm run dev
npm test
npm run build
```

## 使用

全局安装：

```js
import { createApp } from 'vue'
import GanttPlugin from '@your-scope/vue-gantt'

createApp(App).use(GanttPlugin).mount('#app')
```

```vue
<GanttChart
  :tasks="tasks"
  start-date="2026-06-01"
  end-date="2026-06-30"
  @task-click="handleTaskClick"
/>
```

按需使用：

```js
import { GanttChart } from '@your-scope/vue-gantt'
```

## Task 数据

```js
{
  id: 1,
  name: '插件架构',
  start: '2026-06-01',
  end: '2026-06-05',
  progress: 60,
  color: '#4f46e5'
}
```

日期建议使用 `YYYY-MM-DD`，`progress` 会被限制在 `0` 到 `100`。

## 模块结构

```text
src/
  components/       Vue 展示组件
  composables/      Vue 组合式逻辑
  config/           默认配置
  core/             任务标准化和布局计算
  styles/           插件样式
  utils/            无框架依赖的日期工具
  index.js          插件公共入口
```

核心层不依赖 DOM，方便单元测试。组件层负责渲染和事件，可独立引入或通过插件注册。

## 公共 API

### Props

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `tasks` | `Array` | `[]` | 任务数据 |
| `startDate` | `String \| Date` | 自动计算 | 时间轴开始日期 |
| `endDate` | `String \| Date` | 自动计算 | 时间轴结束日期 |
| `rowHeight` | `Number` | `44` | 行高 |
| `dayWidth` | `Number` | `40` | 每天的像素宽度 |
| `sidebarWidth` | `Number` | `240` | 左侧任务栏宽度 |
| `barHeight` | `Number` | `24` | 任务条高度 |
| `locale` | `String` | `zh-CN` | 日期显示区域 |

### Events

| 名称 | 参数 | 说明 |
| --- | --- | --- |
| `task-click` | `task` | 点击任务条 |

### Slots

| 名称 | 参数 | 说明 |
| --- | --- | --- |
| `task` | `{ task }` | 自定义左侧任务名称 |

## 发布前

1. 将 `package.json` 中的 `name` 改为实际 npm 包名。
2. 首次运行 `npm install` 并提交生成的 `package-lock.json`。
3. 执行 `npm test && npm run build`。
4. 确认 `dist` 中只有 `gantt-plugin.js` 和许可证文件等预期产物。
