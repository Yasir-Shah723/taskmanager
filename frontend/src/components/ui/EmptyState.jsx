import { motion } from 'framer-motion'
import { HiOutlineClipboardList } from 'react-icons/hi'
import Button from './Button'

export const EmptyState = ({
  icon: Icon = HiOutlineClipboardList,
  title = 'No tasks yet',
  description = 'Create your first task to get started on your productivity journey.',
  actionLabel = 'Add Task',
  onAction,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center py-16 text-center"
  >
    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 dark:bg-brand-950/40">
      <Icon className="h-8 w-8 text-brand-500" />
    </div>
    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
    <p className="mt-2 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">{description}</p>
    {onAction && (
      <Button className="mt-6" onClick={onAction}>
        {actionLabel}
      </Button>
    )}
  </motion.div>
)

export default EmptyState
