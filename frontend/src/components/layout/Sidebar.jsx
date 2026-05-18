import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HiOutlineHome,
  HiOutlineClipboardList,
  HiOutlineChartBar,
  HiOutlineLightningBolt,
  HiOutlineCog,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineX,
} from 'react-icons/hi'
import { HiSparkles } from 'react-icons/hi2'
import useStore from '../../store/useStore'
import { cn } from '../../utils/helpers'

const ICONS = {
  HiOutlineHome,
  HiOutlineClipboardList,
  HiOutlineChartBar,
  HiOutlineLightningBolt,
  HiOutlineCog,
}

const NAV = [
  { path: '/', label: 'Dashboard', icon: 'HiOutlineHome' },
  { path: '/tasks', label: 'My Tasks', icon: 'HiOutlineClipboardList' },
  { path: '/analytics', label: 'Analytics', icon: 'HiOutlineChartBar' },
  { path: '/productivity', label: 'Productivity', icon: 'HiOutlineLightningBolt' },
  { path: '/settings', label: 'Settings', icon: 'HiOutlineCog' },
]

const SidebarContent = ({ collapsed, onNavigate }) => {
  const location = useLocation()

  return (
  <>
    <div className={cn('flex items-center gap-3 px-4 py-5', collapsed && 'justify-center px-2')}>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-500/25">
        <HiSparkles className="h-5 w-5 text-white" />
      </div>
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            className="overflow-hidden whitespace-nowrap"
          >
            <span className="text-base font-bold text-zinc-900 dark:text-white">FlowTask</span>
            <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">Pro</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>

    <nav className="flex-1 space-y-1 px-3">
      {NAV.map((item) => {
        const Icon = ICONS[item.icon]
        const active = location.pathname === item.path
        return (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onNavigate}
            title={collapsed ? item.label : undefined}
            className={cn(
              'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
              collapsed && 'justify-center px-2',
              active
                ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/50 dark:text-brand-300'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100',
            )}
          >
            {active && (
              <motion.div
                layoutId="sidebar-active"
                className="absolute inset-0 rounded-xl bg-brand-50 dark:bg-brand-950/50"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <Icon className={cn('relative z-10 h-5 w-5 shrink-0', active && 'text-brand-600 dark:text-brand-400')} />
            {!collapsed && <span className="relative z-10">{item.label}</span>}
          </NavLink>
        )
      })}
    </nav>

    {!collapsed && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mx-3 mb-4 rounded-2xl bg-gradient-to-br from-brand-500/10 via-teal-500/5 to-transparent p-4 dark:from-brand-500/20"
      >
        <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Upgrade to Pro</p>
        <p className="mt-1 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
          Unlock AI insights, team collaboration, and unlimited projects.
        </p>
        <button className="mt-3 w-full rounded-lg bg-brand-600 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-700">
          Learn more
        </button>
      </motion.div>
    )}
  </>
  )
}

export const Sidebar = () => {
  const collapsed = useStore((s) => s.sidebarCollapsed)
  const mobileOpen = useStore((s) => s.mobileSidebarOpen)
  const toggleSidebar = useStore((s) => s.toggleSidebar)
  const setMobileSidebarOpen = useStore((s) => s.setMobileSidebarOpen)

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 border-r border-zinc-200/80 bg-white/80 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/80"
      >
        <SidebarContent collapsed={collapsed} />
        <button
          onClick={toggleSidebar}
          className="absolute -right-3 top-20 flex h-6 w-6 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-500 shadow-sm transition-colors hover:text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:text-zinc-200"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <HiOutlineChevronRight className="h-3.5 w-3.5" /> : <HiOutlineChevronLeft className="h-3.5 w-3.5" />}
        </button>
      </motion.aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-zinc-900/50 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 lg:hidden"
            >
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="absolute right-3 top-5 rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <HiOutlineX className="h-5 w-5" />
              </button>
              <SidebarContent collapsed={false} onNavigate={() => setMobileSidebarOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Sidebar
