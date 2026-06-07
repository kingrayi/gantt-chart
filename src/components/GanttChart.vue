<script setup>
import { computed } from 'vue'
import { DEFAULT_OPTIONS } from '../config/defaults.js'
import { useGantt } from '../composables/useGantt.js'
import { differenceInDays } from '../utils/date.js'
import GanttHeader from './GanttHeader.vue'
import GanttTaskBar from './GanttTaskBar.vue'

const props = defineProps({
  tasks: {
    type: Array,
    default: () => []
  },
  startDate: {
    type: [String, Date],
    default: undefined
  },
  endDate: {
    type: [String, Date],
    default: undefined
  },
  rowHeight: {
    type: Number,
    default: DEFAULT_OPTIONS.rowHeight
  },
  dayWidth: {
    type: Number,
    default: DEFAULT_OPTIONS.dayWidth
  },
  sidebarWidth: {
    type: Number,
    default: DEFAULT_OPTIONS.sidebarWidth
  },
  barHeight: {
    type: Number,
    default: DEFAULT_OPTIONS.barHeight
  },
  locale: {
    type: String,
    default: DEFAULT_OPTIONS.locale
  }
})

const emit = defineEmits(['task-click'])
const { days, timelineWidth, rows, range } = useGantt(props)
const todayOffset = computed(() => differenceInDays(new Date(), range.value.start))
const showToday = computed(() => todayOffset.value >= 0 && todayOffset.value < days.value.length)
</script>

<template>
  <div class="vg-gantt">
    <div class="vg-gantt__sidebar" :style="{ width: `${sidebarWidth}px` }">
      <div class="vg-gantt__sidebar-header">任务</div>
      <div
        v-for="{ task } in rows"
        :key="task.id"
        class="vg-gantt__task-name"
        :style="{ height: `${rowHeight}px` }"
        :title="task.name"
      >
        <slot name="task" :task="task">
          <span>{{ task.name }}</span>
          <small>{{ task.progress }}%</small>
        </slot>
      </div>
    </div>

    <div class="vg-gantt__viewport">
      <div class="vg-gantt__canvas" :style="{ width: `${timelineWidth}px` }">
        <GanttHeader :days="days" :day-width="dayWidth" :locale="locale" />

        <div class="vg-gantt__grid">
          <div
            v-for="day in days"
            :key="day.toISOString()"
            class="vg-gantt__grid-column"
            :style="{ width: `${dayWidth}px` }"
          />
        </div>

        <div
          v-if="showToday"
          class="vg-gantt__today"
          :style="{ left: `${todayOffset * dayWidth + dayWidth / 2}px` }"
        />

        <div
          v-for="{ task, bar } in rows"
          :key="task.id"
          class="vg-gantt__row"
          :style="{ height: `${rowHeight}px` }"
        >
          <GanttTaskBar
            :task="task"
            :bar="bar"
            :bar-height="barHeight"
            @select="emit('task-click', $event)"
          />
        </div>
      </div>
    </div>
  </div>
</template>
