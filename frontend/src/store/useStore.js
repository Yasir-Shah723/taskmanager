import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import toast from 'react-hot-toast'
import { createSampleTasks, createSampleActivity, createSampleNotifications } from '../data/sampleTasks'
import { generateId, calculateStreak } from '../utils/helpers'
import { STORAGE_KEY, POMODORO_DEFAULTS, CATEGORIES, DEFAULT_PROFILE } from '../utils/constants'

const LEGACY_PROFILE_NAMES = ['Alex Morgan', 'Alex']
const LEGACY_PROFILE_EMAILS = ['alex@flowtask.app', 'syed@flowtask.app']

const logActivity = (activityLog, date = new Date().toISOString().split('T')[0]) => {
  if (!activityLog.includes(date)) return [...activityLog, date]
  return activityLog
}

const useStore = create(
  persist(
    (set, get) => ({
      // App state
      isLoading: true,
      initialized: false,

      // Tasks
      tasks: [],

      // UI
      sidebarCollapsed: false,
      mobileSidebarOpen: false,
      theme: 'light',
      commandPaletteOpen: false,
      shortcutsModalOpen: false,
      taskModalOpen: false,
      editingTask: null,
      notificationPanelOpen: false,

      // Filters
      filters: {
        search: '',
        priority: 'all',
        category: 'all',
        status: 'all',
        sortBy: 'order',
      },

      // Settings
      settings: {
        profile: { ...DEFAULT_PROFILE },
        layout: {
          compactMode: false,
          showCompleted: true,
          defaultView: 'list',
        },
        productivity: {
          pomodoroWork: POMODORO_DEFAULTS.work,
          pomodoroShortBreak: POMODORO_DEFAULTS.shortBreak,
          pomodoroLongBreak: POMODORO_DEFAULTS.longBreak,
          dailyGoal: 5,
        },
        notifications: {
          dueReminders: true,
          streakAlerts: true,
          soundEnabled: false,
        },
      },

      categories: CATEGORIES,

      // Pomodoro
      pomodoro: {
        mode: 'work',
        timeLeft: POMODORO_DEFAULTS.work * 60,
        isRunning: false,
        sessionsCompleted: 0,
      },

      // Activity & notifications
      activityLog: [],
      notifications: [],

      // Initialize
      initialize: () => {
        const state = get()
        const updates = {}

        if (!state.initialized) {
          Object.assign(updates, {
            tasks: createSampleTasks(),
            activityLog: createSampleActivity(),
            notifications: createSampleNotifications(),
            initialized: true,
          })
        }

        const { name, email } = state.settings.profile
        const isLegacyProfile =
          LEGACY_PROFILE_NAMES.includes(name) || LEGACY_PROFILE_EMAILS.includes(email)

        if (isLegacyProfile) {
          Object.assign(updates, {
            settings: {
              ...state.settings,
              profile: { ...state.settings.profile, ...DEFAULT_PROFILE },
            },
          })
        }

        if (Object.keys(updates).length > 0) {
          set(updates)
        }

        setTimeout(() => set({ isLoading: false }), 800)
      },

      // Theme
      setTheme: (theme) => {
        document.documentElement.classList.toggle('dark', theme === 'dark')
        set({ theme })
      },
      toggleTheme: () => {
        const next = get().theme === 'light' ? 'dark' : 'light'
        get().setTheme(next)
        toast.success(`${next === 'dark' ? 'Dark' : 'Light'} mode enabled`)
      },

      // Sidebar
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setMobileSidebarOpen: (open) => set({ mobileSidebarOpen: open }),

      // Modals
      openTaskModal: (task = null) => set({ taskModalOpen: true, editingTask: task }),
      closeTaskModal: () => set({ taskModalOpen: false, editingTask: null }),
      setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
      setShortcutsModalOpen: (open) => set({ shortcutsModalOpen: open }),
      setNotificationPanelOpen: (open) => set({ notificationPanelOpen: open }),

      // Filters
      setFilters: (filters) => set((s) => ({ filters: { ...s.filters, ...filters } })),
      resetFilters: () =>
        set({
          filters: { search: '', priority: 'all', category: 'all', status: 'all', sortBy: 'order' },
        }),

      // Tasks CRUD
      addTask: (taskData) => {
        const tasks = get().tasks
        const newTask = {
          id: generateId(),
          title: taskData.title,
          description: taskData.description || '',
          priority: taskData.priority || 'medium',
          dueDate: taskData.dueDate || null,
          category: taskData.category || 'work',
          tags: taskData.tags || [],
          completed: false,
          createdAt: new Date().toISOString(),
          completedAt: null,
          order: tasks.length,
        }
        set({
          tasks: [...tasks, newTask],
          activityLog: logActivity(get().activityLog),
        })
        toast.success('Task created')
        return newTask
      },

      updateTask: (id, updates) => {
        set({
          tasks: get().tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        })
        toast.success('Task updated')
      },

      deleteTask: (id) => {
        set({ tasks: get().tasks.filter((t) => t.id !== id) })
        toast.success('Task deleted')
      },

      toggleTaskComplete: (id) => {
        const tasks = get().tasks.map((t) => {
          if (t.id !== id) return t
          const completed = !t.completed
          return {
            ...t,
            completed,
            completedAt: completed ? new Date().toISOString() : null,
          }
        })
        const task = tasks.find((t) => t.id === id)
        const activityLog = task?.completed
          ? logActivity(get().activityLog)
          : get().activityLog
        set({ tasks, activityLog })
        toast.success(task?.completed ? 'Task completed!' : 'Task reopened')
      },

      reorderTasks: (orderedIds) => {
        const taskMap = Object.fromEntries(get().tasks.map((t) => [t.id, t]))
        const reordered = orderedIds.map((id, index) => ({
          ...taskMap[id],
          order: index,
        }))
        const remaining = get().tasks.filter((t) => !orderedIds.includes(t.id))
        set({ tasks: [...reordered, ...remaining] })
      },

      // Settings
      updateSettings: (section, data) =>
        set((s) => ({
          settings: { ...s.settings, [section]: { ...s.settings[section], ...data } },
        })),

      resetAllData: () => {
        const { settings } = get()
        set({
          tasks: createSampleTasks(),
          activityLog: createSampleActivity(),
          notifications: createSampleNotifications(),
          filters: { search: '', priority: 'all', category: 'all', status: 'all', sortBy: 'order' },
          settings: { ...settings, profile: { ...DEFAULT_PROFILE } },
          pomodoro: {
            mode: 'work',
            timeLeft: get().settings.productivity.pomodoroWork * 60,
            isRunning: false,
            sessionsCompleted: 0,
          },
        })
        toast.success('Data reset to defaults')
      },

      // Notifications
      markNotificationRead: (id) =>
        set({
          notifications: get().notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n,
          ),
        }),
      markAllNotificationsRead: () =>
        set({
          notifications: get().notifications.map((n) => ({ ...n, read: true })),
        }),

      addNotification: (notification) =>
        set({
          notifications: [
            { id: generateId(), read: false, time: new Date().toISOString(), ...notification },
            ...get().notifications,
          ],
        }),

      // Pomodoro
      setPomodoro: (updates) => set((s) => ({ pomodoro: { ...s.pomodoro, ...updates } })),
      resetPomodoro: () => {
        const work = get().settings.productivity.pomodoroWork
        set({
          pomodoro: {
            mode: 'work',
            timeLeft: work * 60,
            isRunning: false,
            sessionsCompleted: get().pomodoro.sessionsCompleted,
          },
        })
      },
      completePomodoroSession: () => {
        const { pomodoro, settings } = get()
        const sessions = pomodoro.sessionsCompleted + 1
        const isLongBreak = sessions % 4 === 0
        const mode = isLongBreak ? 'longBreak' : 'shortBreak'
        const mins =
          mode === 'longBreak'
            ? settings.productivity.pomodoroLongBreak
            : settings.productivity.pomodoroShortBreak
        set({
          pomodoro: {
            mode,
            timeLeft: mins * 60,
            isRunning: false,
            sessionsCompleted: sessions,
          },
        })
        get().addNotification({
          title: 'Focus session complete',
          message: `Session ${sessions} done. Time for a ${isLongBreak ? 'long' : 'short'} break.`,
          type: 'productivity',
        })
        toast.success('Pomodoro session complete!')
      },

      // Computed helpers
      getStreak: () => calculateStreak(get().activityLog),
      getUnreadCount: () => get().notifications.filter((n) => !n.read).length,
    }),
    {
      name: STORAGE_KEY,
      version: 2,
      migrate: (persistedState, version) => {
        if (version < 2 && persistedState?.settings) {
          return {
            ...persistedState,
            settings: {
              ...persistedState.settings,
              profile: {
                ...persistedState.settings.profile,
                ...DEFAULT_PROFILE,
              },
            },
          }
        }
        return persistedState
      },
      partialize: (state) => ({
        tasks: state.tasks,
        theme: state.theme,
        sidebarCollapsed: state.sidebarCollapsed,
        filters: state.filters,
        settings: state.settings,
        activityLog: state.activityLog,
        notifications: state.notifications,
        pomodoro: state.pomodoro,
        initialized: state.initialized,
        categories: state.categories,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.theme === 'dark') {
          document.documentElement.classList.add('dark')
        }
      },
    },
  ),
)

export default useStore
