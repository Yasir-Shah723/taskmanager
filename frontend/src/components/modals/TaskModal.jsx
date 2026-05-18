import { useState, useEffect } from 'react'
import Modal from '../ui/Modal'
import { Input, Textarea, Select } from '../ui/Input'
import Button from '../ui/Button'
import useStore from '../../store/useStore'
import { PRIORITIES } from '../../utils/constants'

export const TaskModal = () => {
  const isOpen = useStore((s) => s.taskModalOpen)
  const editingTask = useStore((s) => s.editingTask)
  const closeTaskModal = useStore((s) => s.closeTaskModal)
  const addTask = useStore((s) => s.addTask)
  const updateTask = useStore((s) => s.updateTask)
  const categories = useStore((s) => s.categories)

  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    category: 'work',
    tags: '',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description || '',
        priority: editingTask.priority,
        dueDate: editingTask.dueDate || '',
        category: editingTask.category,
        tags: editingTask.tags?.join(', ') || '',
      })
    } else {
      setForm({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: '',
        category: 'work',
        tags: '',
      })
    }
    setErrors({})
  }, [editingTask, isOpen])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) {
      setErrors({ title: 'Title is required' })
      return
    }
    const data = {
      ...form,
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    }
    if (editingTask) {
      updateTask(editingTask.id, data)
    } else {
      addTask(data)
    }
    closeTaskModal()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeTaskModal}
      title={editingTask ? 'Edit Task' : 'Create New Task'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4 p-6">
        <Input
          label="Title"
          placeholder="What needs to be done?"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          error={errors.title}
          autoFocus
        />
        <Textarea
          label="Description"
          placeholder="Add more details..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Priority"
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
            options={PRIORITIES.map((p) => ({
              value: p,
              label: p.charAt(0).toUpperCase() + p.slice(1),
            }))}
          />
          <Select
            label="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            options={categories.map((c) => ({ value: c.id, label: c.label }))}
          />
          <Input
            label="Due Date"
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          />
          <Input
            label="Tags"
            placeholder="design, urgent (comma separated)"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
          />
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={closeTaskModal}>
            Cancel
          </Button>
          <Button type="submit">{editingTask ? 'Save Changes' : 'Create Task'}</Button>
        </div>
      </form>
    </Modal>
  )
}

export default TaskModal
