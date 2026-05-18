import { format, isToday, isTomorrow, isPast, isThisWeek, parseISO, startOfDay, differenceInDays } from 'date-fns'
import { PRIORITY_CONFIG } from './constants'

export const generateId = () => crypto.randomUUID()

export const formatDueDate = (dateStr) => {
  if (!dateStr) return null
  const date = parseISO(dateStr)
  if (isToday(date)) return 'Today'
  if (isTomorrow(date)) return 'Tomorrow'
  return format(date, 'MMM d, yyyy')
}

export const isOverdue = (dateStr, completed) => {
  if (!dateStr || completed) return false
  return isPast(startOfDay(parseISO(dateStr))) && !isToday(parseISO(dateStr))
}

export const getGreeting = () => {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export const getPriorityWeight = (priority) => {
  const weights = { high: 3, medium: 2, low: 1 }
  return weights[priority] || 0
}

export const sortTasks = (tasks, sortBy) => {
  const sorted = [...tasks]
  switch (sortBy) {
    case 'dueDate':
      return sorted.sort((a, b) => {
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return new Date(a.dueDate) - new Date(b.dueDate)
      })
    case 'priority':
      return sorted.sort((a, b) => getPriorityWeight(b.priority) - getPriorityWeight(a.priority))
    case 'createdAt':
      return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    case 'title':
      return sorted.sort((a, b) => a.title.localeCompare(b.title))
    case 'order':
    default:
      return sorted.sort((a, b) => a.order - b.order)
  }
}

export const filterTasks = (tasks, { search, priority, category, status }) => {
  return tasks.filter((task) => {
    if (search) {
      const q = search.toLowerCase()
      const match =
        task.title.toLowerCase().includes(q) ||
        task.description?.toLowerCase().includes(q) ||
        task.tags?.some((t) => t.toLowerCase().includes(q))
      if (!match) return false
    }
    if (priority && priority !== 'all' && task.priority !== priority) return false
    if (category && category !== 'all' && task.category !== category) return false
    if (status === 'completed' && !task.completed) return false
    if (status === 'active' && task.completed) return false
    if (status === 'overdue' && (!isOverdue(task.dueDate, task.completed))) return false
    return true
  })
}

export const getCategoryById = (id, categories) =>
  categories.find((c) => c.id === id) || { label: id, color: '#8b5cf6' }

export const getWeeklyCompletionData = (tasks) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const counts = days.map((day) => ({ day, completed: 0, created: 0 }))

  tasks.forEach((task) => {
    if (task.completedAt) {
      const d = new Date(task.completedAt)
      if (isThisWeek(d, { weekStartsOn: 0 })) {
        counts[d.getDay()].completed++
      }
    }
    const created = new Date(task.createdAt)
    if (isThisWeek(created, { weekStartsOn: 0 })) {
      counts[created.getDay()].created++
    }
  })

  return counts
}

export const getPriorityBreakdown = (tasks) =>
  Object.keys(PRIORITY_CONFIG).map((key) => ({
    name: PRIORITY_CONFIG[key].label,
    value: tasks.filter((t) => t.priority === key && !t.completed).length,
    fill: key === 'high' ? '#f43f5e' : key === 'medium' ? '#f59e0b' : '#0ea5e9',
  }))

export const getCategoryDistribution = (tasks, categories) =>
  categories
    .map((cat) => ({
      name: cat.label,
      value: tasks.filter((t) => t.category === cat.id).length,
      fill: cat.color,
    }))
    .filter((d) => d.value > 0)

export const calculateStreak = (activityLog) => {
  if (!activityLog?.length) return 0
  const sorted = [...new Set(activityLog)].sort().reverse()
  let streak = 0
  let checkDate = startOfDay(new Date())

  for (let i = 0; i < sorted.length; i++) {
    const logDate = startOfDay(parseISO(sorted[i]))
    const diff = differenceInDays(checkDate, logDate)
    if (diff === 0 || (streak === 0 && diff === 1)) {
      if (diff === 1) checkDate = logDate
      streak++
      checkDate = new Date(checkDate)
      checkDate.setDate(checkDate.getDate() - 1)
    } else if (streak > 0) break
    else if (diff > 1) break
  }
  return streak
}

export const cn = (...classes) => classes.filter(Boolean).join(' ')
