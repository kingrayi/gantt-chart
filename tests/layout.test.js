import { describe, expect, it } from 'vitest'
import { createTaskBar } from '../src/core/layout.js'
import { normalizeTask, resolveRange } from '../src/core/tasks.js'

describe('Gantt layout', () => {
  it('normalizes progress and produces an inclusive task bar', () => {
    const task = normalizeTask({
      id: 1,
      name: 'Build',
      start: '2026-06-02',
      end: '2026-06-04',
      progress: 120
    }, 0)

    expect(task.progress).toBe(100)
    expect(createTaskBar(task, new Date(2026, 5, 1), 40)).toEqual({
      left: 40,
      width: 120
    })
  })

  it('derives the visible range from tasks', () => {
    const task = normalizeTask({
      start: '2026-06-02',
      end: '2026-06-08'
    }, 0)
    const range = resolveRange([task])

    expect(range.start).toEqual(new Date(2026, 5, 2))
    expect(range.end).toEqual(new Date(2026, 5, 8))
  })
})
