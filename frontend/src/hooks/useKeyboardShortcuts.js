import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useStore from '../store/useStore'

export const useKeyboardShortcuts = () => {
  const navigate = useNavigate()
  const setCommandPaletteOpen = useStore((s) => s.setCommandPaletteOpen)
  const setShortcutsModalOpen = useStore((s) => s.setShortcutsModalOpen)
  const openTaskModal = useStore((s) => s.openTaskModal)
  const toggleTheme = useStore((s) => s.toggleTheme)

  useEffect(() => {
    const handler = (e) => {
      const meta = e.metaKey || e.ctrlKey

      if (meta && e.key === 'k') {
        e.preventDefault()
        setCommandPaletteOpen(true)
      }
      if (meta && e.key === '/') {
        e.preventDefault()
        setShortcutsModalOpen(true)
      }
      if (meta && e.key === 'n') {
        e.preventDefault()
        openTaskModal()
      }
      if (meta && e.shiftKey && e.key === 'D') {
        e.preventDefault()
        toggleTheme()
      }
      if (meta && e.key === '1') {
        e.preventDefault()
        navigate('/')
      }
      if (meta && e.key === '2') {
        e.preventDefault()
        navigate('/tasks')
      }
      if (meta && e.key === '3') {
        e.preventDefault()
        navigate('/analytics')
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [navigate, setCommandPaletteOpen, setShortcutsModalOpen, openTaskModal, toggleTheme])
}

export default useKeyboardShortcuts
