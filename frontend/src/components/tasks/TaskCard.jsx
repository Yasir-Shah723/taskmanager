import { motion } from 'framer-motion'
import { HiOutlineCalendar, HiOutlineDotsVertical, HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useState } from 'react'
import useStore from '../../store/useStore'
import { PriorityBadge } from '../ui/Badge'
import { formatDueDate, isOverdue, getCategoryById, cn } from '../../utils/helpers'
import { staggerItem } from '../../animations/variants'

export const TaskCard = ({ task, dragHandle }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleComplete = useStore((s) => s.toggleTaskComplete)
  const openTaskModal = useStore((s) => s.openTaskModal)
  const deleteTask = useStore((s) => s.deleteTask)
  const categories = useStore((s) => s.categories)
  const category = getCategoryById(task.category, categories)
  const overdue = isOverdue(task.dueDate, task.completed)

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      variants={staggerItem}
      className={cn(
        'group relative flex items-start gap-3 rounded-2xl border bg-white p-4 card-shadow transition-shadow dark:bg-zinc-900/90',
        task.completed ? 'border-zinc-100 opacity-70 dark:border-zinc-800' : 'border-zinc-200/80 dark:border-zinc-800',
        isDragging && 'z-10 shadow-xl',
      )}
    >
      <button
        onClick={() => toggleComplete(task.id)}
        className={cn(
          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all',
          task.completed
            ? 'border-brand-500 bg-brand-500 text-white'
            : 'border-zinc-300 hover:border-brand-500 dark:border-zinc-600',
        )}
        aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {task.completed && (
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1" {...attributes} {...listeners}>
        <motion.div className="flex items-start justify-between gap-2">
          <h4
            className={cn(
              'text-sm font-medium text-zinc-900 dark:text-zinc-100',
              task.completed && 'line-through text-zinc-400',
            )}
          >
            {task.title}
          </h4>
          <div className="relative shrink-0">
            <button
              onClick={(e) => {
                e.stopPropagation()
                setMenuOpen(!menuOpen)
              }}
              className="rounded-lg p-1 text-zinc-400 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <HiOutlineDotsVertical className="h-4 w-4" />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 top-6 z-20 w-36 rounded-xl border border-zinc-200 bg-white py-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
                  <button
                    onClick={() => {
                      openTaskModal(task)
                      setMenuOpen(false)
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-xs text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-700"
                  >
                    <HiOutlinePencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => {
                      deleteTask(task.id)
                      setMenuOpen(false)
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                  >
                    <HiOutlineTrash className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </motion.div>

        {task.description && (
          <p className="mt-1 line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">{task.description}</p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <PriorityBadge priority={task.priority} />
          <span
            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
            style={{ backgroundColor: `${category.color}15`, color: category.color }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: category.color }} />
            {category.label}
          </span>
          {task.dueDate && (
            <span
              className={cn(
                'inline-flex items-center gap-1 text-[10px] font-medium',
                overdue ? 'text-rose-500' : 'text-zinc-400',
              )}
            >
              <HiOutlineCalendar className="h-3 w-3" />
              {formatDueDate(task.dueDate)}
            </span>
          )}
          {task.tags?.slice(0, 2).map((tag) => (
            <span key={tag} className="text-[10px] text-zinc-400">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default TaskCard
