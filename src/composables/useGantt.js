import { computed } from 'vue'
import { createTaskBar } from '../core/layout.js'
import { normalizeTasks, resolveRange } from '../core/tasks.js'
import { eachDay } from '../utils/date.js'

export function useGantt(props) {
  const tasks = computed(() => normalizeTasks(props.tasks))
  const range = computed(() => resolveRange(tasks.value, props.startDate, props.endDate))
  const days = computed(() => eachDay(range.value.start, range.value.end))
  const timelineWidth = computed(() => days.value.length * props.dayWidth)
  const rows = computed(() =>
    tasks.value.map((task) => ({
      task,
      bar: createTaskBar(task, range.value.start, props.dayWidth)
    }))
  )

  return {
    tasks,
    range,
    days,
    timelineWidth,
    rows
  }
}
