import { differenceInDays } from '../utils/date.js'

export function createTaskBar(task, rangeStart, dayWidth) {
  const offsetDays = differenceInDays(task.start, rangeStart)
  const durationDays = differenceInDays(task.end, task.start) + 1

  return {
    left: offsetDays * dayWidth,
    width: Math.max(dayWidth, durationDays * dayWidth)
  }
}
