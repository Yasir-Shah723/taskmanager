import { motion } from 'framer-motion'
import { HiOutlineCheckCircle, HiOutlineClock } from 'react-icons/hi'
import { staggerContainer } from '../animations/variants'
import StatCard from '../components/dashboard/StatCard'
import {
  WeeklyChart,
  PriorityChart,
  CategoryChart,
  CompletionOverview,
} from '../components/analytics/Charts'
import { useTasks } from '../hooks/useTasks'
import useStore from '../store/useStore'
import {
  getWeeklyCompletionData,
  getPriorityBreakdown,
  getCategoryDistribution,
} from '../utils/helpers'

export const AnalyticsPage = () => {
  const { tasks, stats } = useTasks()
  const categories = useStore((s) => s.categories)
  const weeklyData = getWeeklyCompletionData(tasks)
  const priorityData = getPriorityBreakdown(tasks)
  const categoryData = getCategoryDistribution(tasks, categories)

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
      <motion.div>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Analytics</h2>
        <p className="text-sm text-zinc-500">Insights into your productivity patterns</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Completed" value={stats.completed} icon={HiOutlineCheckCircle} color="brand" />
        <StatCard title="Pending" value={stats.pending} icon={HiOutlineClock} color="amber" />
        <StatCard
          title="Completion Rate"
          value={stats.progress}
          subtitle="Overall progress"
          color="teal"
        />
        <StatCard title="Overdue" value={stats.overdue} subtitle="Needs attention" color="rose" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <WeeklyChart data={weeklyData} />
        <CompletionOverview completed={stats.completed} pending={stats.pending} />
        <PriorityChart data={priorityData.filter((d) => d.value > 0)} />
        <CategoryChart data={categoryData} />
      </div>
    </motion.div>
  )
}

export default AnalyticsPage
