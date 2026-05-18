export const DEFAULT_PROFILE = {
  name: 'Syed Yasir Shah',
  email: 'mrsyed640@gmail.com',
  role: 'Product Designer',
  avatar: null,
}

export const PRIORITIES = ['low', 'medium', 'high']

export const PRIORITY_CONFIG = {
  low: { label: 'Low', color: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-950/40', dot: 'bg-sky-500', border: 'border-sky-200 dark:border-sky-800' },
  medium: { label: 'Medium', color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-950/40', dot: 'bg-amber-500', border: 'border-amber-200 dark:border-amber-800' },
  high: { label: 'High', color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-950/40', dot: 'bg-rose-500', border: 'border-rose-200 dark:border-rose-800' },
}

export const CATEGORIES = [
  { id: 'work', label: 'Work', color: '#8b5cf6' },
  { id: 'personal', label: 'Personal', color: '#14b8a6' },
  { id: 'design', label: 'Design', color: '#f43f5e' },
  { id: 'development', label: 'Development', color: '#0ea5e9' },
  { id: 'learning', label: 'Learning', color: '#f59e0b' },
  { id: 'health', label: 'Health', color: '#22c55e' },
]

export const SORT_OPTIONS = [
  { value: 'order', label: 'Custom order' },
  { value: 'dueDate', label: 'Due date' },
  { value: 'priority', label: 'Priority' },
  { value: 'createdAt', label: 'Created' },
  { value: 'title', label: 'Title' },
]

export const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: 'HiOutlineHome' },
  { path: '/tasks', label: 'My Tasks', icon: 'HiOutlineClipboardList' },
  { path: '/analytics', label: 'Analytics', icon: 'HiOutlineChartBar' },
  { path: '/productivity', label: 'Productivity', icon: 'HiOutlineLightningBolt' },
  { path: '/settings', label: 'Settings', icon: 'HiOutlineCog' },
]

export const STORAGE_KEY = 'flowtask-storage'

export const POMODORO_DEFAULTS = {
  work: 25,
  shortBreak: 5,
  longBreak: 15,
}
