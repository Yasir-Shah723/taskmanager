import Modal from '../ui/Modal'
import useStore from '../../store/useStore'

const SHORTCUTS = [
  { keys: ['⌘', 'K'], description: 'Open command palette' },
  { keys: ['⌘', 'N'], description: 'Create new task' },
  { keys: ['⌘', '/'], description: 'Show keyboard shortcuts' },
  { keys: ['⌘', '⇧', 'D'], description: 'Toggle dark mode' },
  { keys: ['⌘', '1'], description: 'Go to Dashboard' },
  { keys: ['⌘', '2'], description: 'Go to My Tasks' },
  { keys: ['⌘', '3'], description: 'Go to Analytics' },
  { keys: ['ESC'], description: 'Close modal / panel' },
]

export const ShortcutsModal = () => {
  const isOpen = useStore((s) => s.shortcutsModalOpen)
  const setOpen = useStore((s) => s.setShortcutsModalOpen)

  return (
    <Modal isOpen={isOpen} onClose={() => setOpen(false)} title="Keyboard Shortcuts" size="md">
      <div className="divide-y divide-zinc-100 p-2 dark:divide-zinc-800">
        {SHORTCUTS.map((s) => (
          <div key={s.description} className="flex items-center justify-between px-4 py-3">
            <span className="text-sm text-zinc-600 dark:text-zinc-400">{s.description}</span>
            <div className="flex gap-1">
              {s.keys.map((k) => (
                <kbd
                  key={k}
                  className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {k}
                </kbd>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  )
}

export default ShortcutsModal
