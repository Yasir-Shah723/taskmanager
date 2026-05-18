import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineSearch, HiOutlinePlus, HiOutlineMoon, HiOutlineSun } from 'react-icons/hi'
import useStore from '../../store/useStore'
import { modalBackdrop, modalContent } from '../../animations/variants'

const COMMANDS = [
  { id: 'dashboard', label: 'Go to Dashboard', path: '/', group: 'Navigation' },
  { id: 'tasks', label: 'Go to My Tasks', path: '/tasks', group: 'Navigation' },
  { id: 'analytics', label: 'Go to Analytics', path: '/analytics', group: 'Navigation' },
  { id: 'productivity', label: 'Go to Productivity', path: '/productivity', group: 'Navigation' },
  { id: 'settings', label: 'Go to Settings', path: '/settings', group: 'Navigation' },
  { id: 'new-task', label: 'Create new task', action: 'newTask', group: 'Actions' },
  { id: 'theme', label: 'Toggle theme', action: 'theme', group: 'Actions' },
  { id: 'shortcuts', label: 'Keyboard shortcuts', action: 'shortcuts', group: 'Actions' },
]

export const CommandPalette = () => {
  const isOpen = useStore((s) => s.commandPaletteOpen)
  const setOpen = useStore((s) => s.setCommandPaletteOpen)
  const openTaskModal = useStore((s) => s.openTaskModal)
  const toggleTheme = useStore((s) => s.toggleTheme)
  const setShortcutsModalOpen = useStore((s) => s.setShortcutsModalOpen)
  const tasks = useStore((s) => s.tasks)
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)

  const results = useMemo(() => {
    const q = query.toLowerCase()
    const cmds = COMMANDS.filter((c) => c.label.toLowerCase().includes(q))
    const taskResults = tasks
      .filter((t) => t.title.toLowerCase().includes(q))
      .slice(0, 5)
      .map((t) => ({ id: t.id, label: t.title, path: '/tasks', group: 'Tasks', task: true }))
    return [...cmds, ...taskResults]
  }, [query, tasks])

  useEffect(() => {
    if (!isOpen) {
      setQuery('')
      setSelected(0)
    }
  }, [isOpen])

  useEffect(() => {
    setSelected(0)
  }, [query])

  const execute = (item) => {
    setOpen(false)
    if (item.action === 'newTask') openTaskModal()
    else if (item.action === 'theme') toggleTheme()
    else if (item.action === 'shortcuts') setShortcutsModalOpen(true)
    else if (item.path) navigate(item.path)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelected((s) => Math.min(s + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelected((s) => Math.max(s - 1, 0))
    } else if (e.key === 'Enter' && results[selected]) {
      execute(results[selected])
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="fixed inset-0 z-[60] flex items-start justify-center pt-[15vh] px-4">
          <motion.div
            className="absolute inset-0 bg-zinc-900/50 backdrop-blur-sm"
            variants={modalBackdrop}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={() => setOpen(false)}
          />
          <motion.div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-700 dark:bg-zinc-900"
            variants={modalContent}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div className="flex items-center gap-3 border-b border-zinc-100 px-4 dark:border-zinc-800">
              <HiOutlineSearch className="h-5 w-5 text-zinc-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search commands and tasks..."
                className="flex-1 bg-transparent py-4 text-sm outline-none dark:text-zinc-100"
              />
              <kbd className="rounded border border-zinc-200 px-1.5 py-0.5 text-[10px] text-zinc-400 dark:border-zinc-600">ESC</kbd>
            </div>
            <div className="max-h-72 overflow-y-auto p-2">
              {results.length === 0 ? (
                <p className="py-8 text-center text-sm text-zinc-400">No results found</p>
              ) : (
                results.map((item, i) => (
                  <button
                    key={item.id}
                    onClick={() => execute(item)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                      i === selected
                        ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/50 dark:text-brand-300'
                        : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {item.action === 'newTask' && <HiOutlinePlus className="h-4 w-4" />}
                    {item.action === 'theme' && <HiOutlineMoon className="h-4 w-4" />}
                    <span className="flex-1">{item.label}</span>
                    <span className="text-[10px] text-zinc-400">{item.group}</span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default CommandPalette
