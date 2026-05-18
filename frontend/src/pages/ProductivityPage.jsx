import { motion } from 'framer-motion'
import { HiOutlineLightningBolt, HiOutlineBookOpen } from 'react-icons/hi'
import { staggerContainer, staggerItem } from '../animations/variants'
import PomodoroTimer from '../components/productivity/PomodoroTimer'
import Card, { CardHeader, CardBody } from '../components/ui/Card'
import StatCard from '../components/dashboard/StatCard'
import { useTasks } from '../hooks/useTasks'
import useStore from '../store/useStore'

const FOCUS_TIPS = [
  'Break large tasks into 25-minute focused sprints.',
  'Turn off notifications during Pomodoro sessions.',
  'Review completed tasks at the end of each day.',
  'Prioritize high-impact work in your peak hours.',
]

export const ProductivityPage = () => {
  const { stats } = useTasks()
  const streak = useStore((s) => s.getStreak())
  const pomodoro = useStore((s) => s.pomodoro)
  const dailyGoal = useStore((s) => s.settings.productivity.dailyGoal)

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
      <motion.div>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Productivity</h2>
        <p className="text-sm text-zinc-500">Focus tools and daily productivity insights</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Focus Sessions"
          value={pomodoro.sessionsCompleted}
          subtitle="Pomodoro completed"
          icon={HiOutlineLightningBolt}
          color="brand"
        />
        <StatCard title="Day Streak" value={streak} subtitle="Consecutive days" color="rose" />
        <StatCard
          title="Daily Progress"
          value={`${stats.todayCompleted}/${dailyGoal}`}
          subtitle="Tasks completed today"
          color="teal"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PomodoroTimer />

        <div className="space-y-6">
          <Card>
            <CardHeader title="Daily Focus" subtitle="Your priority for today" />
            <CardBody>
              <div className="rounded-2xl bg-gradient-to-br from-brand-500/10 to-teal-500/10 p-5 dark:from-brand-500/20">
                <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Complete {dailyGoal - stats.todayCompleted > 0 ? dailyGoal - stats.todayCompleted : 0} more{' '}
                  {dailyGoal - stats.todayCompleted === 1 ? 'task' : 'tasks'} today
                </p>
                <p className="mt-2 text-sm text-zinc-500">
                  You&apos;re {stats.progress}% through your overall task list. Small wins compound.
                </p>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Focus Tips" subtitle="Proven techniques" />
            <CardBody className="pt-2">
              <ul className="space-y-3">
                {FOCUS_TIPS.map((tip, i) => (
                  <motion.li
                    key={i}
                    variants={staggerItem}
                    className="flex gap-3 text-sm text-zinc-600 dark:text-zinc-400"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-xs font-bold text-brand-600 dark:bg-brand-950/50">
                      {i + 1}
                    </span>
                    {tip}
                  </motion.li>
                ))}
              </ul>
            </CardBody>
          </Card>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductivityPage
