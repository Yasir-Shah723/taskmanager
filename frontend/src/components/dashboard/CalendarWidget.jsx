import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
  addMonths,
  subMonths,
  getDay,
} from 'date-fns'
import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi'
import Card, { CardHeader, CardBody } from '../ui/Card'
import useStore from '../../store/useStore'

export const CalendarWidget = () => {
  const [current, setCurrent] = useState(new Date())
  const tasks = useStore((s) => s.tasks)

  const monthStart = startOfMonth(current)
  const monthEnd = endOfMonth(current)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })
  const startPadding = getDay(monthStart)

  const hasTaskOnDay = (day) =>
    tasks.some((t) => t.dueDate && isSameDay(new Date(t.dueDate), day))

  return (
    <Card>
      <CardHeader
        title="Calendar"
        subtitle={format(current, 'MMMM yyyy')}
        action={
          <div className="flex gap-1">
            <button
              onClick={() => setCurrent(subMonths(current, 1))}
              className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <HiOutlineChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setCurrent(addMonths(current, 1))}
              className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <HiOutlineChevronRight className="h-4 w-4" />
            </button>
          </div>
        }
      />
      <CardBody className="pt-3">
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-medium text-zinc-400 mb-2">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: startPadding }).map((_, i) => (
            <div key={`pad-${i}`} />
          ))}
          {days.map((day) => {
            const hasTask = hasTaskOnDay(day)
            const today = isToday(day)
            return (
              <motion.button
                key={day.toISOString()}
                whileHover={{ scale: 1.1 }}
                className={`relative flex h-8 w-full items-center justify-center rounded-lg text-xs transition-colors ${
                  today
                    ? 'bg-brand-600 font-semibold text-white'
                    : hasTask
                      ? 'bg-brand-50 font-medium text-brand-700 dark:bg-brand-950/50 dark:text-brand-300'
                      : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                }`}
              >
                {format(day, 'd')}
                {hasTask && !today && (
                  <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-brand-500" />
                )}
              </motion.button>
            )
          })}
        </div>
      </CardBody>
    </Card>
  )
}

export default CalendarWidget
