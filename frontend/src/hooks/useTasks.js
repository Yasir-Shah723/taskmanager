import { useMemo } from 'react'
import useStore from '../store/useStore'
import { filterTasks, sortTasks, isOverdue } from '../utils/helpers'

export const useTasks = () => {
  const tasks = useStore((s) => s.tasks)
  const filters = useStore((s) => s.filters)

  const filtered = useMemo(
    () => sortTasks(filterTasks(tasks, filters), filters.sortBy),
    [tasks, filters],
  )

  const stats = useMemo(() => {
    const total = tasks.length
    const completed = tasks.filter((t) => t.completed).length
    const pending = total - completed
    const overdue = tasks.filter((t) => isOverdue(t.dueDate, t.completed)).length
    const todayTasks = tasks.filter((t) => {
      if (!t.dueDate) return false
      const d = new Date(t.dueDate)
      const now = new Date()
      return d.toDateString() === now.toDateString()
    })
    const todayCompleted = todayTasks.filter((t) => t.completed).length
    const progress = total ? Math.round((completed / total) * 100) : 0

    return { total, completed, pending, overdue, todayTasks, todayCompleted, progress }
  }, [tasks])

  return { tasks, filtered, filters, stats }
}

export default useTasks
