import { generateId } from '../utils/helpers'

const today = new Date()
const tomorrow = new Date(today)
tomorrow.setDate(tomorrow.getDate() + 1)
const nextWeek = new Date(today)
nextWeek.setDate(nextWeek.getDate() + 5)
const yesterday = new Date(today)
yesterday.setDate(yesterday.getDate() - 1)

const fmt = (d) => d.toISOString().split('T')[0]

export const createSampleTasks = () => [
  {
    id: generateId(),
    title: 'Review quarterly product roadmap',
    description: 'Align priorities with design and engineering teams for Q3 deliverables.',
    priority: 'high',
    dueDate: fmt(today),
    category: 'work',
    tags: ['planning', 'strategy'],
    completed: false,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    completedAt: null,
    order: 0,
  },
  {
    id: generateId(),
    title: 'Design new onboarding flow mockups',
    description: 'Create high-fidelity screens for the welcome experience in Figma.',
    priority: 'medium',
    dueDate: fmt(tomorrow),
    category: 'design',
    tags: ['ui', 'figma'],
    completed: false,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    completedAt: null,
    order: 1,
  },
  {
    id: generateId(),
    title: 'Implement task drag-and-drop',
    description: 'Add @dnd-kit sortable list for the tasks board view.',
    priority: 'high',
    dueDate: fmt(today),
    category: 'development',
    tags: ['react', 'feature'],
    completed: true,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    completedAt: new Date().toISOString(),
    order: 2,
  },
  {
    id: generateId(),
    title: 'Read "Atomic Habits" chapter 5',
    description: 'Take notes on habit stacking techniques.',
    priority: 'low',
    dueDate: fmt(nextWeek),
    category: 'learning',
    tags: ['books'],
    completed: false,
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    completedAt: null,
    order: 3,
  },
  {
    id: generateId(),
    title: 'Morning workout — 30 min cardio',
    description: 'Treadmill or outdoor run depending on weather.',
    priority: 'medium',
    dueDate: fmt(today),
    category: 'health',
    tags: ['fitness'],
    completed: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    completedAt: new Date(Date.now() - 3600000).toISOString(),
    order: 4,
  },
  {
    id: generateId(),
    title: 'Prepare investor update deck',
    description: 'Include metrics, milestones, and next quarter goals.',
    priority: 'high',
    dueDate: fmt(yesterday),
    category: 'work',
    tags: ['presentation'],
    completed: false,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    completedAt: null,
    order: 5,
  },
  {
    id: generateId(),
    title: 'Schedule dentist appointment',
    description: 'Call clinic for annual checkup.',
    priority: 'low',
    dueDate: fmt(nextWeek),
    category: 'personal',
    tags: ['errands'],
    completed: false,
    createdAt: new Date(Date.now() - 86400000 * 6).toISOString(),
    completedAt: null,
    order: 6,
  },
  {
    id: generateId(),
    title: 'Refactor analytics dashboard charts',
    description: 'Migrate to Recharts with responsive containers.',
    priority: 'medium',
    dueDate: fmt(tomorrow),
    category: 'development',
    tags: ['charts', 'refactor'],
    completed: false,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    completedAt: null,
    order: 7,
  },
]

export const createSampleActivity = () => {
  const log = []
  for (let i = 0; i < 12; i++) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    if (Math.random() > 0.3) log.push(d.toISOString().split('T')[0])
  }
  return log
}

export const createSampleNotifications = () => [
  {
    id: generateId(),
    title: 'Task due today',
    message: 'Review quarterly product roadmap is due today.',
    read: false,
    time: new Date(Date.now() - 3600000).toISOString(),
    type: 'reminder',
  },
  {
    id: generateId(),
    title: 'Streak milestone',
    message: 'You completed tasks 5 days in a row. Keep it up!',
    read: false,
    time: new Date(Date.now() - 86400000).toISOString(),
    type: 'achievement',
  },
  {
    id: generateId(),
    title: 'Focus session complete',
    message: 'Great work! You finished a 25-minute Pomodoro.',
    read: true,
    time: new Date(Date.now() - 86400000 * 2).toISOString(),
    type: 'productivity',
  },
]
