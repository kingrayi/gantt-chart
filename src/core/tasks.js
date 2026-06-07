import { addDays, toDate } from '../utils/date.js'

export function normalizeTask(task, index) {
  const start = toDate(task.start)
  const end = toDate(task.end ?? task.start)

  if (end < start) {
    throw new RangeError(`Task "${task.name ?? task.id ?? index}" ends before it starts.`)
  }

  return {
    ...task,
    id: task.id ?? `task-${index + 1}`,
    name: task.name ?? `Task ${index + 1}`,
    start,
    end,
    progress: Math.min(100, Math.max(0, Number(task.progress) || 0))
  }
}

export function normalizeTasks(tasks = []) {
  return tasks.map(normalizeTask)
}

export function resolveRange(tasks, requestedStart, requestedEnd) {
  const today = new Date()
  const starts = tasks.map((task) => task.start.getTime())
  const ends = tasks.map((task) => task.end.getTime())
  const start = requestedStart
    ? toDate(requestedStart)
    : starts.length
      ? new Date(Math.min(...starts))
      : toDate(today)
  const end = requestedEnd
    ? toDate(requestedEnd)
    : ends.length
      ? new Date(Math.max(...ends))
      : addDays(start, 14)

  if (end < start) {
    throw new RangeError('The Gantt end date must not be earlier than its start date.')
  }

  return { start, end }
}
