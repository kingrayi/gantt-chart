<script setup>
const tasks = [
  {
    id: 1,
    name: '需求分析',
    start: '2026-06-01',
    end: '2026-06-04',
    progress: 100,
    color: '#0f766e'
  },
  {
    id: 2,
    name: '插件架构',
    start: '2026-06-03',
    end: '2026-06-08',
    progress: 75
  },
  {
    id: 3,
    name: '甘特图交互',
    start: '2026-06-07',
    end: '2026-06-14',
    progress: 30,
    color: '#7c3aed'
  },
  {
    id: 4,
    name: '测试与发布',
    start: '2026-06-13',
    end: '2026-06-18',
    progress: 10,
    color: '#d97706'
  }
]

function handleTaskClick(task) {
  console.info('Selected task:', task)
}
</script>

<template>
  <main>
    <div class="demo-heading">
      <span>Vue 3 Plugin</span>
      <h1>模块化甘特图</h1>
      <p>一个轻量、可扩展的 Vue 3 插件，提供清晰的组件 API、日期计算和单文件打包。</p>
    </div>

    <GanttChart
      :tasks="tasks"
      start-date="2026-06-01"
      end-date="2026-06-21"
      :day-width="48"
      @task-click="handleTaskClick"
    />
  </main>
</template>
