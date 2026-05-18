import { motion } from 'framer-motion'
import { HiOutlineTrash } from 'react-icons/hi'
import { staggerContainer } from '../animations/variants'
import Card, { CardHeader, CardBody } from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import useStore from '../store/useStore'

export const SettingsPage = () => {
  const theme = useStore((s) => s.theme)
  const toggleTheme = useStore((s) => s.toggleTheme)
  const settings = useStore((s) => s.settings)
  const updateSettings = useStore((s) => s.updateSettings)
  const resetAllData = useStore((s) => s.resetAllData)
  const sidebarCollapsed = useStore((s) => s.sidebarCollapsed)
  const toggleSidebar = useStore((s) => s.toggleSidebar)

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
      <motion.div>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Settings</h2>
        <p className="text-sm text-zinc-500">Customize your workspace and preferences</p>
      </motion.div>

      {/* Profile */}
      <Card>
        <CardHeader title="Profile" subtitle="Your account information" />
        <CardBody>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-teal-500 text-2xl font-bold text-white">
              {settings.profile.name.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-zinc-900 dark:text-zinc-100">{settings.profile.name}</p>
              <p className="text-sm text-zinc-500">{settings.profile.role}</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Display Name"
              value={settings.profile.name}
              onChange={(e) => updateSettings('profile', { name: e.target.value })}
            />
            <Input
              label="Email"
              type="email"
              value={settings.profile.email}
              onChange={(e) => updateSettings('profile', { email: e.target.value })}
            />
            <Input
              label="Role"
              value={settings.profile.role}
              onChange={(e) => updateSettings('profile', { role: e.target.value })}
            />
          </div>
        </CardBody>
      </Card>

      {/* Appearance */}
      <Card>
        <CardHeader title="Appearance" subtitle="Theme and layout preferences" />
        <CardBody className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-zinc-100 p-4 dark:border-zinc-800">
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Theme</p>
              <p className="text-xs text-zinc-500">Currently {theme} mode</p>
            </div>
            <Button variant="secondary" onClick={toggleTheme}>
              Switch to {theme === 'light' ? 'Dark' : 'Light'}
            </Button>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-zinc-100 p-4 dark:border-zinc-800">
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Compact Sidebar</p>
              <p className="text-xs text-zinc-500">{sidebarCollapsed ? 'Collapsed' : 'Expanded'}</p>
            </div>
            <Button variant="outline" onClick={toggleSidebar}>
              {sidebarCollapsed ? 'Expand' : 'Collapse'}
            </Button>
          </div>
          <label className="flex items-center justify-between rounded-xl border border-zinc-100 p-4 dark:border-zinc-800">
            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Compact Mode</span>
            <input
              type="checkbox"
              checked={settings.layout.compactMode}
              onChange={(e) => updateSettings('layout', { compactMode: e.target.checked })}
              className="h-4 w-4 rounded border-zinc-300 text-brand-600 focus:ring-brand-500"
            />
          </label>
        </CardBody>
      </Card>

      {/* Productivity */}
      <Card>
        <CardHeader title="Productivity" subtitle="Pomodoro and daily goals" />
        <CardBody>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Input
              label="Work (min)"
              type="number"
              min={1}
              value={settings.productivity.pomodoroWork}
              onChange={(e) =>
                updateSettings('productivity', { pomodoroWork: Number(e.target.value) })
              }
            />
            <Input
              label="Short Break (min)"
              type="number"
              min={1}
              value={settings.productivity.pomodoroShortBreak}
              onChange={(e) =>
                updateSettings('productivity', { pomodoroShortBreak: Number(e.target.value) })
              }
            />
            <Input
              label="Long Break (min)"
              type="number"
              min={1}
              value={settings.productivity.pomodoroLongBreak}
              onChange={(e) =>
                updateSettings('productivity', { pomodoroLongBreak: Number(e.target.value) })
              }
            />
            <Input
              label="Daily Goal"
              type="number"
              min={1}
              value={settings.productivity.dailyGoal}
              onChange={(e) =>
                updateSettings('productivity', { dailyGoal: Number(e.target.value) })
              }
            />
          </div>
        </CardBody>
      </Card>

      {/* Notifications prefs */}
      <Card>
        <CardHeader title="Notifications" />
        <CardBody className="space-y-3">
          {[
            { key: 'dueReminders', label: 'Due date reminders' },
            { key: 'streakAlerts', label: 'Streak milestone alerts' },
            { key: 'soundEnabled', label: 'Sound effects' },
          ].map(({ key, label }) => (
            <label
              key={key}
              className="flex items-center justify-between rounded-xl border border-zinc-100 p-4 dark:border-zinc-800"
            >
              <span className="text-sm text-zinc-700 dark:text-zinc-300">{label}</span>
              <input
                type="checkbox"
                checked={settings.notifications[key]}
                onChange={(e) =>
                  updateSettings('notifications', { [key]: e.target.checked })
                }
                className="h-4 w-4 rounded text-brand-600 focus:ring-brand-500"
              />
            </label>
          ))}
        </CardBody>
      </Card>

      {/* Danger zone */}
      <Card className="border-rose-200 dark:border-rose-900/50">
        <CardHeader title="Danger Zone" subtitle="Irreversible actions" />
        <CardBody>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Reset all data</p>
              <p className="text-xs text-zinc-500">Restore sample tasks and default settings</p>
            </div>
            <Button
              variant="danger"
              icon={HiOutlineTrash}
              onClick={() => {
                if (window.confirm('Reset all data to defaults? This cannot be undone.')) {
                  resetAllData()
                }
              }}
            >
              Reset Data
            </Button>
          </div>
        </CardBody>
      </Card>
    </motion.div>
  )
}

export default SettingsPage
