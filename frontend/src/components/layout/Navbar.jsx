import { motion } from 'framer-motion'
import {
  HiOutlineMenu,
  HiOutlineSearch,
  HiOutlineBell,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlinePlus,
} from 'react-icons/hi'
import { HiOutlineCommandLine } from 'react-icons/hi2'
import useStore from '../../store/useStore'
import { getGreeting } from '../../utils/helpers'

export const Navbar = () => {
  const theme = useStore((s) => s.theme)
  const toggleTheme = useStore((s) => s.toggleTheme)
  const setMobileSidebarOpen = useStore((s) => s.setMobileSidebarOpen)
  const setCommandPaletteOpen = useStore((s) => s.setCommandPaletteOpen)
  const setNotificationPanelOpen = useStore((s) => s.setNotificationPanelOpen)
  const openTaskModal = useStore((s) => s.openTaskModal)
  const setFilters = useStore((s) => s.setFilters)
  const unreadCount = useStore((s) => s.getUnreadCount())
  const profile = useStore((s) => s.settings.profile)
  return (
    <header className="sticky top-0 z-20 glass border-b border-zinc-200/60 dark:border-zinc-800/60">
      <div className="flex h-16 items-center justify-between gap-4 px-4 lg:px-6">
        <motion.div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="rounded-xl p-2 text-zinc-500 hover:bg-zinc-100 lg:hidden dark:hover:bg-zinc-800"
            aria-label="Open menu"
          >
            <HiOutlineMenu className="h-5 w-5" />
          </button>
          <div className="hidden sm:block min-w-0">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{getGreeting()}</p>
            <h1 className="truncate text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Welcome back, {profile.name.split(' ')[0]}
            </h1>
          </div>
        </motion.div>

        <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3 max-w-2xl">
          <div className="relative hidden md:flex flex-1 max-w-md">
            <HiOutlineSearch className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              placeholder="Search tasks..."
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 py-2 pl-9 pr-16 text-sm transition-colors focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-zinc-700 dark:bg-zinc-800/50 dark:focus:bg-zinc-900"
              onChange={(e) => setFilters({ search: e.target.value })}
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:inline-flex items-center gap-0.5 rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-zinc-400 dark:border-zinc-600 dark:bg-zinc-800">
              ⌘K
            </kbd>
          </div>

          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="hidden sm:flex rounded-xl p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            title="Command palette"
          >
            <HiOutlineCommandLine className="h-5 w-5" />
          </button>

          <button
            onClick={toggleTheme}
            className="rounded-xl p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <HiOutlineSun className="h-5 w-5" /> : <HiOutlineMoon className="h-5 w-5" />}
          </button>

          <button
            onClick={() => setNotificationPanelOpen(true)}
            className="relative rounded-xl p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            aria-label="Notifications"
          >
            <HiOutlineBell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={() => openTaskModal()}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-brand-600/20 transition-colors hover:bg-brand-700"
          >
            <HiOutlinePlus className="h-4 w-4" />
            New Task
          </button>

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-teal-500 text-sm font-bold text-white">
            {profile.name.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
