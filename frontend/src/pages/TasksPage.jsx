import { motion } from 'framer-motion'
import { HiOutlinePlus } from 'react-icons/hi'
import { staggerContainer } from '../animations/variants'
import TaskFilters from '../components/tasks/TaskFilters'
import TaskList from '../components/tasks/TaskList'
import Button from '../components/ui/Button'
import { useTasks } from '../hooks/useTasks'
import useStore from '../store/useStore'

export const TasksPage = () => {
  const { filtered, stats } = useTasks()
  const openTaskModal = useStore((s) => s.openTaskModal)
  const isLoading = useStore((s) => s.isLoading)

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">My Tasks</h2>
          <p className="text-sm text-zinc-500">
            {filtered.length} tasks · {stats.completed} completed · {stats.pending} pending
          </p>
        </div>
        <Button icon={HiOutlinePlus} onClick={() => openTaskModal()}>
          New Task
        </Button>
      </div>

      <TaskFilters />
      <TaskList tasks={filtered} loading={isLoading} />
    </motion.div>
  )
}

export default TasksPage
