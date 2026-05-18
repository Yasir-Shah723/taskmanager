import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from '../components/layout/Sidebar'
import Navbar from '../components/layout/Navbar'
import CommandPalette from '../components/modals/CommandPalette'
import TaskModal from '../components/modals/TaskModal'
import ShortcutsModal from '../components/modals/ShortcutsModal'
import NotificationPanel from '../components/modals/NotificationPanel'
import FloatingActionButton from '../components/ui/FloatingActionButton'
import useStore from '../store/useStore'
import { pageTransition } from '../animations/variants'
import { cn } from '../utils/helpers'

export const DashboardLayout = () => {
  const collapsed = useStore((s) => s.sidebarCollapsed)
  const location = useLocation()

  return (
    <div className="min-h-screen bg-zinc-50 gradient-mesh dark:bg-zinc-950">
      <Sidebar />
      <div
        className={cn(
          'flex min-h-screen flex-col transition-[margin-left] duration-300 ease-out',
          collapsed ? 'lg:ml-[72px]' : 'lg:ml-[260px]',
        )}
      >
        <Navbar />
        <main className="flex-1 p-4 lg:p-6">
          <AnimatePresence mode="wait">
            <motion.div key={location.pathname} {...pageTransition}>
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <CommandPalette />
      <TaskModal />
      <ShortcutsModal />
      <NotificationPanel />
      <FloatingActionButton />
    </div>
  )
}

export default DashboardLayout
