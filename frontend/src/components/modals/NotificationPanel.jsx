import { motion, AnimatePresence } from 'framer-motion'
import { formatDistanceToNow } from 'date-fns'
import { HiOutlineBell, HiOutlineCheck } from 'react-icons/hi'
import useStore from '../../store/useStore'
import { slideInRight } from '../../animations/variants'

export const NotificationPanel = () => {
  const isOpen = useStore((s) => s.notificationPanelOpen)
  const setOpen = useStore((s) => s.setNotificationPanelOpen)
  const notifications = useStore((s) => s.notifications)
  const markRead = useStore((s) => s.markNotificationRead)
  const markAllRead = useStore((s) => s.markAllNotificationsRead)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-zinc-900/30 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.aside
            variants={slideInRight}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <HiOutlineBell className="h-5 w-5 text-brand-600" />
                <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Notifications</h2>
              </div>
              <button
                onClick={markAllRead}
                className="text-xs font-medium text-brand-600 hover:text-brand-700"
              >
                Mark all read
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {notifications.length === 0 ? (
                <p className="py-12 text-center text-sm text-zinc-400">No notifications</p>
              ) : (
                notifications.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => markRead(n.id)}
                    className={`w-full rounded-xl p-4 text-left transition-colors ${
                      n.read
                        ? 'bg-zinc-50 dark:bg-zinc-800/50'
                        : 'bg-brand-50/50 dark:bg-brand-950/30'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{n.title}</p>
                        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{n.message}</p>
                        <p className="mt-2 text-[10px] text-zinc-400">
                          {formatDistanceToNow(new Date(n.time), { addSuffix: true })}
                        </p>
                      </div>
                      {!n.read && <span className="h-2 w-2 shrink-0 rounded-full bg-brand-500" />}
                    </div>
                  </button>
                ))
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

export default NotificationPanel
