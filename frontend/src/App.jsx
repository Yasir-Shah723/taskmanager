import { useEffect, Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import DashboardLayout from './layouts/DashboardLayout'
import PageLoader from './components/layout/PageLoader'
import useStore from './store/useStore'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'

const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const TasksPage = lazy(() => import('./pages/TasksPage'))
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'))
const ProductivityPage = lazy(() => import('./pages/ProductivityPage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))

function App() {
  const isLoading = useStore((s) => s.isLoading)
  const initialize = useStore((s) => s.initialize)
  const theme = useStore((s) => s.theme)

  useKeyboardShortcuts()

  useEffect(() => {
    initialize()
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [initialize, theme])

  if (isLoading) {
    return (
      <AnimatePresence>
        <PageLoader />
      </AnimatePresence>
    )
  }

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="productivity" element={<ProductivityPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
