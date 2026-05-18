import { motion } from 'framer-motion'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import useStore from '../../store/useStore'
import TaskCard from './TaskCard'
import EmptyState from '../ui/EmptyState'
import { TaskSkeleton } from '../ui/Skeleton'
import { staggerContainer } from '../../animations/variants'

export const TaskList = ({ tasks, loading }) => {
  const reorderTasks = useStore((s) => s.reorderTasks)
  const openTaskModal = useStore((s) => s.openTaskModal)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = tasks.findIndex((t) => t.id === active.id)
    const newIndex = tasks.findIndex((t) => t.id === over.id)
    const reordered = [...tasks]
    const [removed] = reordered.splice(oldIndex, 1)
    reordered.splice(newIndex, 0, removed)
    reorderTasks(reordered.map((t) => t.id))
  }

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <TaskSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (!tasks.length) {
    return <EmptyState onAction={() => openTaskModal()} />
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-3">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </motion.div>
      </SortableContext>
    </DndContext>
  )
}

export default TaskList
