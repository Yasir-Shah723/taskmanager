import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineTrendingUp,
  HiOutlineFire,
} from 'react-icons/hi'
import { staggerContainer } from '../animations/variants'
import StatCard from '../components/dashboard/StatCard'
import CalendarWidget from '../components/dashboard/CalendarWidget'
import ActivityTimeline from '../components/dashboard/ActivityTimeline'
import TaskList from '../components/tasks/TaskList'
import ProgressRing from '../components/ui/ProgressRing'
import Card, { CardHeader, CardBody } from '../components/ui/Card'
import Button from '../components/ui/Button'
import { useTasks } from '../hooks/useTasks'
import useStore from '../store/useStore'
import { getGreeting } from '../utils/helpers'

export const DashboardPage = () => {
  const { tasks, stats } = useTasks()
  const openTaskModal = useStore((s) => s.openTaskModal)
  const streak = useStore((s) => s.getStreak())
  const profile = useStore((s) => s.settings.profile)
  const dailyGoal = useStore((s) => s.settings.productivity.dailyGoal)

  const todayTasks = tasks.filter((t) => {
    if (!t.dueDate) return false
    return new Date(t.dueDate).toDateString() === new Date().toDateString()
  })
  const todayPending = todayTasks.filter((t) => !t.completed).slice(0, 5)
  const goalProgress = Math.min(100, Math.round((stats.todayCompleted / dailyGoal) * 100))

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
      {/* Hero greeting */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-zinc-200/80 bg-gradient-to-br from-white via-brand-50/30 to-teal-50/20 p-6 card-shadow dark:border-zinc-800 dark:from-zinc-900 dark:via-brand-950/20 dark:to-zinc-900 lg:p-8"
      >
        <div className="relative z-10 max-w-xl">
          <p className="text-sm font-medium text-brand-600 dark:text-brand-400">{getGreeting()}</p>
          <h2 className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-100 lg:text-3xl">
            {profile.name.split(' ')[0]}, you have{' '}
            <span className="text-brand-600">{stats.pending} tasks</span> to focus on
          </h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            {stats.todayCompleted} of {dailyGoal} daily goals completed. Keep the momentum going.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button onClick={() => openTaskModal()}>Add Task</Button>
            <Link to="/productivity">
              <Button variant="outline">Start Focus</Button>
            </Link>
          </div>
        </div>
        <div className="absolute -right-4 -top-4 h-40 w-40 rounded-full bg-brand-500/10 blur-3xl" />
        <motion.div className="absolute -bottom-8 right-8 hidden lg:block">
          <ProgressRing progress={stats.progress} size={100} strokeWidth={6}>
            <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{stats.progress}%</span>
          </ProgressRing>
        </motion.div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Tasks"
          value={stats.total}
          subtitle="All time"
          icon={HiOutlineTrendingUp}
          color="brand"
        />
        <StatCard
          title="Completed"
          value={stats.completed}
          subtitle={`${stats.progress}% completion rate`}
          icon={HiOutlineCheckCircle}
          color="teal"
          trend={12}
        />
        <StatCard
          title="Pending"
          value={stats.pending}
          subtitle={`${stats.overdue} overdue`}
          icon={HiOutlineClock}
          color="amber"
        />
        <StatCard
          title="Day Streak"
          value={streak}
          subtitle="Keep it going!"
          icon={HiOutlineFire}
          color="rose"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Today's tasks */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader
              title="Today's Focus"
              subtitle={`${todayPending.length} tasks due today`}
              action={
                <Link to="/tasks" className="text-xs font-medium text-brand-600 hover:text-brand-700">
                  View all
                </Link>
              }
            />
            <CardBody className="pt-2">
              {todayPending.length > 0 ? (
                <TaskList tasks={todayPending} />
              ) : (
                <p className="py-8 text-center text-sm text-zinc-400">
                  No tasks due today. Enjoy your clear schedule!
                </p>
              )}
            </CardBody>
          </Card>

          {/* Daily goal */}
          <Card>
            <CardBody>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Daily Goal</p>
                  <p className="text-xs text-zinc-500">
                    {stats.todayCompleted} / {dailyGoal} tasks completed today
                  </p>
                </div>
                <ProgressRing progress={goalProgress} size={72} strokeWidth={6} color="#14b8a6">
                  <span className="text-sm font-bold">{goalProgress}%</span>
                </ProgressRing>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-teal-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${goalProgress}%` }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="space-y-6">
          <CalendarWidget />
          <ActivityTimeline />
        </div>
      </div>
    </motion.div>
  )
}

export default DashboardPage
