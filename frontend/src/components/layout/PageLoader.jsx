import { motion } from 'framer-motion'
import { HiSparkles } from 'react-icons/hi2'

export const PageLoader = () => (
  <motion.div
    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950"
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.4 }}
  >
    <motion.div
      animate={{ scale: [1, 1.08, 1], rotate: [0, 5, -5, 0] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-xl shadow-brand-500/30"
    >
      <HiSparkles className="h-8 w-8 text-white" />
    </motion.div>
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="text-sm font-medium text-zinc-500 dark:text-zinc-400"
    >
      Loading your workspace...
    </motion.p>
    <motion.div className="mt-4 h-1 w-32 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
      <motion.div
        className="h-full rounded-full bg-brand-500"
        initial={{ width: '0%' }}
        animate={{ width: '100%' }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />
    </motion.div>
  </motion.div>
)

export default PageLoader
