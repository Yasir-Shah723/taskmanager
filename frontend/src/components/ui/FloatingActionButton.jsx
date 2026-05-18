import { motion } from 'framer-motion'
import { HiOutlinePlus } from 'react-icons/hi'
import useStore from '../../store/useStore'

export const FloatingActionButton = () => {
  const openTaskModal = useStore((s) => s.openTaskModal)

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => openTaskModal()}
      className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/30 sm:hidden"
      aria-label="Add task"
    >
      <HiOutlinePlus className="h-6 w-6" />
    </motion.button>
  )
}

export default FloatingActionButton
