import { format, parseISO } from 'date-fns'
import { motion } from 'framer-motion'
import { HiOutlineCheckCircle, HiOutlinePlus, HiOutlineFire } from 'react-icons/hi'
import Card, { CardHeader, CardBody } from '../ui/Card'
import useStore from '../../store/useStore'
import { staggerContainer, staggerItem } from '../../animations/variants'

export const ActivityTimeline = () => {
  const tasks = useStore((s) => s.tasks)
  const activityLog = useStore((s) => s.activityLog)

  const activities = [
    ...tasks
      .filter((t) => t.completedAt)
      .slice(0, 3)
      .map((t) => ({
        id: `complete-${t.id}`,
        type: 'complete',
        text: `Completed "${t.title}"`,
        time: t.completedAt,
      })),
    ...tasks
      .slice(0, 2)
      .map((t) => ({
        id: `create-${t.id}`,
        type: 'create',
        text: `Created "${t.title}"`,
        time: t.createdAt,
      })),
  ]
    .sort((a, b) => new Date(b.time) - new Date(a.time))
    .slice(0, 6)

  const streak = useStore((s) => s.getStreak())

  return (
    <Card>
      <CardHeader title="Activity" subtitle={`${streak} day streak 🔥`} />
      <CardBody className="pt-2">
        <motion.ul variants={staggerContainer} initial="initial" animate="animate" className="space-y-4">
          {activities.map((item) => (
            <motion.li key={item.id} variants={staggerItem} className="flex gap-3">
              <motion.div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  item.type === 'complete'
                    ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40'
                    : 'bg-brand-50 text-brand-600 dark:bg-brand-950/40'
                }`}
              >
                {item.type === 'complete' ? (
                  <HiOutlineCheckCircle className="h-4 w-4" />
                ) : (
                  <HiOutlinePlus className="h-4 w-4" />
                )}
              </motion.div>
              <div className="min-w-0 flex-1 border-l border-zinc-100 pl-0 dark:border-zinc-800">
                <p className="text-sm text-zinc-700 dark:text-zinc-300">{item.text}</p>
                <p className="text-[10px] text-zinc-400">
                  {format(parseISO(item.time), 'MMM d, h:mm a')}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
        {activityLog.length > 0 && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 dark:bg-amber-950/30">
            <HiOutlineFire className="h-4 w-4 text-amber-500" />
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Keep your streak alive — complete a task today!
            </p>
          </div>
        )}
      </CardBody>
    </Card>
  )
}

export default ActivityTimeline
